# core/serializers.py

from rest_framework import serializers
# Import Sum for database calculations
from django.db.models import Sum
from .models import Land, User, Machine, LandRentalRequest, MachineRequest, DiseaseDiagnosis,Product,Order,Crop,PurchaseRequest
# ... (OwnerSerializer remains the same) ...

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    
    class Meta:
        model = User
        fields = ['username', 'email', 'phone_number', 'password', 'role']
    
    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            phone_number=validated_data.get('phone_number', ''),
            role=validated_data.get('role', 'farmer')
        )
        user.set_password(validated_data['password'])
        user.save()
        return user

class UserLoginSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'role', 'first_name', 'last_name')
class OwnerSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'phone_number']


# Modify the LandSerializer like this
class LandSerializer(serializers.ModelSerializer):
    owner = OwnerSerializer(read_only=True)
    # Add our new custom field
    available_area = serializers.SerializerMethodField()

    class Meta:
        model = Land
        # Add 'available_area' to the fields list
        fields = ['id', 'owner', 'location', 'area_in_acres', 'available_area', 'price_per_acre', 'soil_type', 'water_source', 'contact_number', 'is_available', 'description', 'electricity', 'road_access']

    # This is the method that calculates the value for our custom field
    def get_available_area(self, obj):
        # 'obj' is the Land instance
        total_area = obj.area_in_acres
        
        # Find the sum of area from all 'approved' requests for this land
        approved_requests = LandRentalRequest.objects.filter(land=obj, status='approved')
        approved_area_sum = approved_requests.aggregate(total=Sum('area_requested'))['total'] or 0
        
        # Calculate and return the available area
        return total_area - approved_area_sum


# ... (MachineSerializer and RentalRequestSerializer remain the same) ...
class MachineSerializer(serializers.ModelSerializer):
    owner = OwnerSerializer(read_only=True)

    class Meta:
        model = Machine
        # This is the corrected list of fields
        fields = ['id', 'owner', 'name', 'description', 'price_per_day', 'quantity']

# CORRECTED serializer for your new request form
class RentalRequestSerializer(serializers.ModelSerializer):
    # We can show the farmer's details when reading the data
    farmer = OwnerSerializer(read_only=True) 
    # include nested land details so the frontend can display location and pricing
    land = LandSerializer(read_only=True)
    # Allow frontend to send land_id when creating request
    land_id = serializers.IntegerField(write_only=True, required=False)
    # computed total cost (area_requested * land.price_per_acre) when possible
    total_cost = serializers.SerializerMethodField()
    
    class Meta:
        model = LandRentalRequest
        fields = ['id', 'land', 'land_id', 'farmer', 'area_requested', 'status', 'created_at', 'total_cost', 'rejection_reason']
        # The farmer and status are set by the backend, not the user
        read_only_fields = ['farmer', 'status']

    def validate(self, data):
        # Get land from land_id or from data (in case it was already resolved)
        land_id = data.get('land_id') or self.initial_data.get('land')
        area_requested = data.get('area_requested')

        # If land_id is provided, fetch the land object
        if land_id:
            try:
                land = Land.objects.get(pk=land_id)
                data['land'] = land
            except Land.DoesNotExist:
                raise serializers.ValidationError({'land': 'Invalid land id'})
        else:
            land = data.get('land')
        
        # Check if land exists
        if not land:
            raise serializers.ValidationError({'land': 'Land is required'})

        # Ensure the land is available
        if not land.is_available:
            raise serializers.ValidationError({'land': 'This land is not available for rental.'})

        # Calculate approved area sum to find remaining available area
        approved_area_sum = LandRentalRequest.objects.filter(land=land, status='approved').aggregate(total=Sum('area_requested'))['total'] or 0
        available_area = land.area_in_acres - approved_area_sum

        if area_requested > available_area:
            raise serializers.ValidationError(f'Requested area ({area_requested}) exceeds available area ({available_area}).')

        # Remove land_id from validated data to avoid duplicate field error
        data.pop('land_id', None)
        return data

    def get_total_cost(self, obj):
        try:
            # area_requested and price_per_acre are Decimal instances
            if obj.land and obj.land.price_per_acre is not None and obj.area_requested is not None:
                return float(obj.area_requested * obj.land.price_per_acre)
        except Exception:
            pass
        return None
class RentalRequestStatusUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = LandRentalRequest
        # allow updating status and optionally set a rejection_reason when rejecting
        fields = ['status', 'rejection_reason']

class MachineRequestSerializer(serializers.ModelSerializer):
    # We'll show the farmer's details when reading the data
    farmer = OwnerSerializer(read_only=True)
    # include nested machine details so frontend can show name/price/owner phone
    machine = MachineSerializer(read_only=True)
    # allow clients to POST a machine by id
    machine_id = serializers.IntegerField(write_only=True, required=True)

    class Meta:
        model = MachineRequest
        fields = ['id', 'machine', 'machine_id', 'farmer', 'days_requested', 'status', 'created_at', 'rejection_reason']
        # Farmer and status are set by the server, so they are read-only during creation
        read_only_fields = ['farmer', 'status']

    def validate(self, data):
        # Accept either 'machine_id' (preferred) or 'machine' (legacy clients sending an id)
        machine_id = data.get('machine_id')
        if machine_id is None and 'machine' in data:
            # frontend sometimes sends { machine: <id> }
            machine_id = data.get('machine')

        if machine_id is None:
            raise serializers.ValidationError({'machine_id': 'Machine id is required.'})

        try:
            machine = Machine.objects.get(pk=machine_id)
        except Machine.DoesNotExist:
            raise serializers.ValidationError({'machine_id': 'Invalid machine id'})

        if machine.quantity <= 0:
            raise serializers.ValidationError({'machine_id': 'This machine is not available for rent.'})

        # attach resolved machine instance for create()
        data['machine'] = machine
        # remove raw id fields to avoid duplicate args in create
        data.pop('machine_id', None)
        data.pop('machine', None)  # remove numeric id if present; machine instance is attached separately below
        data['machine'] = machine
        return data

    def create(self, validated_data):
        # If caller passed in a machine instance (from validate), prefer it
        machine = validated_data.pop('machine', None)
        # Some clients may still send machine_id; pop it to avoid duplicate args
        validated_data.pop('machine_id', None)

        # farmer may be passed in via serializer.save(farmer=...)
        return MachineRequest.objects.create(machine=machine, **validated_data)


# Serializer for a Machine Owner to UPDATE the status
class MachineRequestStatusUpdateSerializer(serializers.ModelSerializer):
    # allow owner to optionally provide a rejection_reason when rejecting
    class Meta:
        model = MachineRequest
        fields = ['status', 'rejection_reason']


class DiseaseDiagnosisSerializer(serializers.ModelSerializer):
    # We'll show the user's details when reading the data
    user = OwnerSerializer(read_only=True)

    class Meta:
        model = DiseaseDiagnosis
        fields = ['id', 'user', 'image', 'diagnosis_result', 'recommended_solution', 'created_at']
        # The user, result, and solution are set by the server, not provided by the uploader.
        read_only_fields = ['user', 'diagnosis_result', 'recommended_solution']

class ProductSerializer(serializers.ModelSerializer):
    # Reuse the OwnerSerializer to show the seller's details
    seller = OwnerSerializer(read_only=True)

    class Meta:
        model = Product
        fields = ['id', 'seller', 'name', 'description', 'price', 'quantity', 'category', 'contact_mobile', 'status', 'rejection_reason', 'created_at']


class ProductStatusUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ['status', 'rejection_reason']

class OrderSerializer(serializers.ModelSerializer):
    # We'll show the farmer's details when reading the data
    farmer = OwnerSerializer(read_only=True)
    # Include product details for display
    product = ProductSerializer(read_only=True)
    # Allow sending product_id when creating (but also accept 'product' field name)
    product_id = serializers.IntegerField(write_only=True, required=False, source='product.id')

    class Meta:
        model = Order
        fields = ['id', 'product', 'product_id', 'farmer', 'quantity', 'total_price', 'status', 'approval_status', 'created_at']
        # These fields are set automatically by the backend
        read_only_fields = ['farmer', 'total_price', 'status', 'approval_status']
    
    def create(self, validated_data):
        # Handle both 'product_id' and 'product' field names
        product_data = validated_data.pop('product', None)
        
        if product_data:
            product_id = product_data.get('id')
        else:
            # Fallback: check if product ID was sent directly
            product_id = self.initial_data.get('product') or self.initial_data.get('product_id')
        
        if product_id:
            try:
                product = Product.objects.get(pk=product_id)
                validated_data['product'] = product
            except Product.DoesNotExist:
                raise serializers.ValidationError({'product': 'Invalid product id'})
        else:
            raise serializers.ValidationError({'product': 'Product ID is required'})
        
        return Order.objects.create(**validated_data)

class OrderStatusUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ['status']

    def validate_status(self, value):
        if value not in ['pending', 'shipped', 'delivered', 'cancelled']:
            raise serializers.ValidationError("Invalid status")
        return value

class CropSerializer(serializers.ModelSerializer):
    # Reuse the OwnerSerializer to show the farmer's details
    farmer = OwnerSerializer(read_only=True)

    class Meta:
        model = Crop
        fields = ['id', 'farmer', 'name', 'description', 'quantity_in_kg', 'price_per_kg', 'is_available', 'created_at']

class PurchaseRequestSerializer(serializers.ModelSerializer):
    # We'll show the buyer's details when reading the data
    buyer = OwnerSerializer(read_only=True)
    buyer_name = serializers.CharField(source='buyer.username', read_only=True)
    crop_name = serializers.CharField(source='crop.name', read_only=True)
    price_per_kg = serializers.DecimalField(source='crop.price_per_kg', max_digits=10, decimal_places=2, read_only=True)
    quantity_in_kg = serializers.DecimalField(source='quantity_requested', max_digits=10, decimal_places=2, read_only=True)
    purpose = serializers.CharField(required=False, allow_blank=True)

    class Meta:
        model = PurchaseRequest
        fields = ['id', 'crop', 'buyer', 'buyer_name', 'crop_name', 'price_per_kg', 
                  'quantity_requested', 'quantity_in_kg', 'purpose', 'status', 'created_at']
        # The buyer and status are set by the backend, not the user
        read_only_fields = ['buyer', 'status', 'buyer_name', 'crop_name', 'price_per_kg', 'quantity_in_kg']


class PurchaseRequestStatusUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = PurchaseRequest
        fields = ['status']

class CropGuideSerializer(serializers.Serializer):
    soil_type = serializers.CharField(max_length=100)
    nitrogen = serializers.FloatField()
    phosphorus = serializers.FloatField()
    potassium = serializers.FloatField()
    ph = serializers.FloatField()