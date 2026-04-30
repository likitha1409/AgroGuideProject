# core/models.py

from django.contrib.auth.models import AbstractUser
from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Sum

# ---------------------------------------------------------------------------
# USER MANAGEMENT
# ---------------------------------------------------------------------------

class User(AbstractUser):
    ROLE_CHOICES = (
        ("farmer", "Farmer"),
        ("land_owner", "Land Owner"),
        ("machine_owner", "Machine Owner"),
        ("seller", "Seller"),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, null=True, blank=True)
    phone_number = models.CharField(max_length=15, blank=True, null=True)

# ---------------------------------------------------------------------------
# LAND RENTAL SYSTEM
# ---------------------------------------------------------------------------

class Land(models.Model):
    owner = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'role': 'land_owner'})
    location = models.CharField(max_length=255)
    area_in_acres = models.DecimalField(max_digits=10, decimal_places=2)
    price_per_acre = models.DecimalField(max_digits=10, decimal_places=2)
    soil_type = models.CharField(max_length=50, blank=True, null=True)
    water_source = models.CharField(max_length=50, blank=True, null=True)
    # Added to ensure DB inserts don't fail when column exists in DB but model was missing it
    electricity = models.BooleanField(default=False)
    # Road access flag (some DBs already have this column); default to False
    road_access = models.BooleanField(default=False)
    contact_number = models.CharField(max_length=15, blank=True, null=True)
    is_available = models.BooleanField(default=True)
    description = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Land at {self.location} ({self.area_in_acres} acres)"

class LandRentalRequest(models.Model):
    STATUS_CHOICES = (('pending', 'Pending'), ('approved', 'Approved'), ('rejected', 'Rejected'))
    
    land = models.ForeignKey(Land, on_delete=models.CASCADE, related_name='rental_requests')
    farmer = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'role': 'farmer'})
    area_requested = models.DecimalField(max_digits=10, decimal_places=2)
    rejection_reason = models.TextField(blank=True, null=True)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.area_requested} acres of {self.land.location} requested by {self.farmer.username}"

    def clean(self):
        approved_area_sum = LandRentalRequest.objects.filter(
            land=self.land, status='approved'
        ).exclude(pk=self.pk).aggregate(total=Sum('area_requested'))['total'] or 0
        available_area = self.land.area_in_acres - approved_area_sum
        if self.area_requested > available_area:
            raise ValidationError(f"Cannot request {self.area_requested} acres. Only {available_area} acres are available.")

    def save(self, *args, **kwargs):
        if self.status == 'approved':
            self.clean()
        super().save(*args, **kwargs)
# ---------------------------------------------------------------------------
# MACHINE RENTAL SYSTEM
# ---------------------------------------------------------------------------

class Machine(models.Model):
    owner = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'role': 'machine_owner'})
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
    price_per_day = models.DecimalField(max_digits=10, decimal_places=2)
    quantity = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class MachineRequest(models.Model):
    STATUS_CHOICES = (('pending', 'Pending'), ('approved', 'Approved'), ('rejected', 'Rejected'))
    machine = models.ForeignKey(Machine, on_delete=models.CASCADE)
    farmer = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'role': 'farmer'})
    days_requested = models.PositiveIntegerField(default=1)
    rejection_reason = models.TextField(blank=True, null=True)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Request for {self.machine.name} by {self.farmer.username}"

    def save(self, *args, **kwargs):
        if self.pk is not None:
            orig = MachineRequest.objects.get(pk=self.pk)
            if orig.status != 'approved' and self.status == 'approved':
                print(f"Machine quantity before update: {self.machine.quantity}")
                if self.machine.quantity > 0:
                    self.machine.quantity -= 1
                    self.machine.save()
                    print(f"Machine quantity after update: {self.machine.quantity}")
                else:
                    print("Machine is not available for rent")
                    raise ValidationError("This machine is not available for rent.")
        super().save(*args, **kwargs)

# ---------------------------------------------------------------------------
# SEEDS & PESTICIDES MARKETPLACE
# ---------------------------------------------------------------------------

class Product(models.Model):
    CATEGORY_CHOICES = (('seeds', 'Seeds'), ('pesticide', 'Pesticide'))
    seller = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'role': 'seller'})
    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    # track how many units the seller has available for this product
    quantity = models.PositiveIntegerField(default=1)
    category = models.CharField(max_length=10, choices=CATEGORY_CHOICES)
    contact_mobile = models.CharField(max_length=15, default='N/A', blank=True)
    # approval workflow: products must be approved by an admin/owner before being public
    STATUS_CHOICES = (('pending', 'Pending'), ('approved', 'Approved'), ('rejected', 'Rejected'))
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    rejection_reason = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.category})"

class Order(models.Model):
    STATUS_CHOICES = (('pending', 'Pending'), ('shipped', 'Shipped'), ('delivered', 'Delivered'), ('cancelled', 'Cancelled'))
    APPROVAL_CHOICES = (('pending', 'Pending'), ('approved', 'Approved'), ('rejected', 'Rejected'))
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    farmer = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'role': 'farmer'})
    quantity = models.PositiveIntegerField(default=1)
    total_price = models.DecimalField(max_digits=10, decimal_places=2, blank=True)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    approval_status = models.CharField(max_length=20, choices=APPROVAL_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        self.total_price = self.product.price * self.quantity
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Order for {self.quantity} x {self.product.name}"

# ---------------------------------------------------------------------------
# CROP SELLING SYSTEM
# ---------------------------------------------------------------------------

class Crop(models.Model):
    farmer = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'role': 'farmer'})
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
    quantity_in_kg = models.DecimalField(max_digits=10, decimal_places=2)
    price_per_kg = models.DecimalField(max_digits=10, decimal_places=2)
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.quantity_in_kg}kg of {self.name}"

class PurchaseRequest(models.Model):
    STATUS_CHOICES = (('pending', 'Pending'), ('accepted', 'Accepted'), ('approved', 'Approved'), ('rejected', 'Rejected'))
    crop = models.ForeignKey(Crop, on_delete=models.CASCADE)
    buyer = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'role': 'seller'})
    quantity_requested = models.DecimalField(max_digits=10, decimal_places=2)
    purpose = models.TextField(blank=True, null=True)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Purchase request for {self.crop.name} by {self.buyer.username}"

    def clean(self):
        if self.quantity_requested > self.crop.quantity_in_kg:
            raise ValidationError(f"Cannot request more than the available quantity of {self.crop.quantity_in_kg}kg.")

    def save(self, *args, **kwargs):
        self.clean()
        if self.pk is not None:
            orig = PurchaseRequest.objects.get(pk=self.pk)
            # Handle both 'accepted' and 'approved' statuses
            if orig.status not in ['accepted', 'approved'] and self.status in ['accepted', 'approved']:
                if self.crop.quantity_in_kg >= self.quantity_requested:
                    self.crop.quantity_in_kg -= self.quantity_requested
                    self.crop.save()
                else:
                    raise ValidationError("Not enough crop quantity to accept this request.")
        super().save(*args, **kwargs)

# ---------------------------------------------------------------------------
# INTELLIGENT TOOLS
# ---------------------------------------------------------------------------

class DiseaseDiagnosis(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    image = models.ImageField(upload_to='disease_images/')
    diagnosis_result = models.CharField(max_length=255, blank=True, null=True)
    recommended_solution = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Diagnosis for {self.user.username} at {self.created_at.strftime('%Y-%m-%d')}"

class CropGuide(models.Model):
    SOIL_TYPE_CHOICES = (('alluvial', 'Alluvial'), ('black', 'Black'), ('red', 'Red'), ('laterite', 'Laterite'), ('desert', 'Desert'))
    REGION_CHOICES = (('coastal_andhra', 'Coastal Andhra'), ('rayalaseema', 'Rayalaseema'), ('uttarandhra', 'Uttarandhra'))
    crop_name = models.CharField(max_length=100, unique=True)
    soil_type = models.CharField(max_length=20, choices=SOIL_TYPE_CHOICES)
    region = models.CharField(max_length=20, choices=REGION_CHOICES)
    methodology = models.TextField()

    def __str__(self):
        return self.crop_name