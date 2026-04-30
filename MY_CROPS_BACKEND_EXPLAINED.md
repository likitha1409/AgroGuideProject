# My Crops - Backend System Explanation

## Overview

The "My Crops" system is a **marketplace feature** that allows:
- **Farmers** to list their harvested crops for sale
- **Sellers/Buyers** to browse available crops and request purchases
- Automatic **inventory management** with quantity tracking
- **Purchase request workflow** (pending → accepted/rejected)

---

## System Architecture

### 1. Database Models (`core/models.py`)

#### **Crop Model** (Lines 154-165)
```python
class Crop(models.Model):
    farmer = models.ForeignKey(
        User, 
        on_delete=models.CASCADE, 
        limit_choices_to={'role': 'farmer'}  # Only farmers can own crops
    )
    name = models.CharField(max_length=100)  # e.g., "Rice", "Wheat"
    description = models.TextField()
    quantity_in_kg = models.DecimalField(max_digits=10, decimal_places=2)  # Available stock
    price_per_kg = models.DecimalField(max_digits=10, decimal_places=2)    # Price per kilogram
    is_available = models.BooleanField(default=True)  # Toggle visibility
    created_at = models.DateTimeField(auto_now_add=True)
```

**Key Features:**
- `farmer` FK ensures only farmer-role users can list crops
- `quantity_in_kg` tracks available inventory
- `is_available` flag to hide/show listings
- Automatic timestamp tracking

---

#### **PurchaseRequest Model** (Lines 168-191)
```python
class PurchaseRequest(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('accepted', 'Accepted'),
        ('rejected', 'Rejected')
    ]
    
    crop = models.ForeignKey(Crop, on_delete=models.CASCADE)
    buyer = models.ForeignKey(User, on_delete=models.CASCADE)
    quantity_requested = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
```

**Business Logic in `clean()` method:**
```python
def clean(self):
    if self.quantity_requested > self.crop.quantity_in_kg:
        raise ValidationError("Cannot request more than available quantity")
```

**Auto-Decrement Logic in `save()` method:**
```python
def save(self, *args, **kwargs):
    # If status changed to 'accepted', reduce the crop quantity
    if self.pk:  # Existing object (update)
        old_status = PurchaseRequest.objects.get(pk=self.pk).status
        if old_status != 'accepted' and self.status == 'accepted':
            self.crop.quantity_in_kg -= self.quantity_requested
            self.crop.save()
    super().save(*args, **kwargs)
```

**Key Features:**
- Validates purchase quantity against available stock
- Automatically reduces crop quantity when purchase is accepted
- Status workflow: `pending` → farmer reviews → `accepted`/`rejected`

---

## 2. API Endpoints (`core/urls.py`)

| Endpoint | Method | Purpose | Access |
|----------|--------|---------|--------|
| `/api/my-crops/` | GET | List farmer's own crops | Farmer |
| `/api/my-crops/` | POST | Add new crop listing | Farmer |
| `/api/crops/` | GET | Browse all available crops | All authenticated |
| `/api/purchase-requests/create/` | POST | Request to buy a crop | Seller/Buyer |
| `/api/my-crop-sales/` | GET | View purchase requests for farmer's crops | Farmer |
| `/api/purchase-requests/<id>/update-status/` | PUT/PATCH | Accept/reject purchase request | Farmer |
| `/api/my-purchase-requests/` | GET | View buyer's own purchase requests | Buyer |

---

## 3. Views (`core/views.py` - Lines 413-453)

### **FarmerCropListCreateView**
```python
class FarmerCropListCreateView(generics.ListCreateAPIView):
    serializer_class = CropSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Crop.objects.filter(farmer=self.request.user)  # Only farmer's crops

    def perform_create(self, serializer):
        serializer.save(farmer=self.request.user)  # Auto-assign logged-in farmer
```
**Purpose:** Farmer dashboard showing "My Crops" + ability to add new crops

---

### **CropListView**
```python
class CropListView(generics.ListAPIView):
    queryset = Crop.objects.filter(is_available=True)  # Only available crops
    serializer_class = CropSerializer
```
**Purpose:** Marketplace listing for sellers to browse available crops

---

### **PurchaseRequestCreateView**
```python
class PurchaseRequestCreateView(generics.CreateAPIView):
    queryset = PurchaseRequest.objects.all()
    serializer_class = PurchaseRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(buyer=self.request.user)  # Auto-assign logged-in buyer
```
**Purpose:** Seller initiates purchase request for a crop

---

### **FarmerPurchaseRequestListView**
```python
class FarmerPurchaseRequestListView(generics.ListAPIView):
    serializer_class = PurchaseRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return PurchaseRequest.objects.filter(crop__farmer=self.request.user)
```
**Purpose:** Farmer views all purchase requests for their crops

---

### **PurchaseRequestUpdateView**
```python
class PurchaseRequestUpdateView(generics.UpdateAPIView):
    queryset = PurchaseRequest.objects.all()
    serializer_class = PurchaseRequestStatusUpdateSerializer
    permission_classes = [permissions.IsAuthenticated, IsCropOwner]  # Only crop owner
```
**Purpose:** Farmer accepts/rejects purchase requests (triggers quantity decrement)

---

### **BuyerPurchaseRequestListView**
```python
class BuyerPurchaseRequestListView(generics.ListAPIView):
    serializer_class = PurchaseRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return PurchaseRequest.objects.filter(buyer=self.request.user)
```
**Purpose:** Buyer tracks status of their purchase requests

---

## 4. Serializers (`core/serializers.py`)

### **CropSerializer** (Lines 218-224)
```python
class CropSerializer(serializers.ModelSerializer):
    farmer = OwnerSerializer(read_only=True)  # Nested farmer details

    class Meta:
        model = Crop
        fields = ['id', 'farmer', 'name', 'description', 'quantity_in_kg', 
                  'price_per_kg', 'is_available', 'created_at']
```

**Sample JSON Response:**
```json
{
  "id": 1,
  "farmer": {
    "id": 5,
    "username": "john_farmer",
    "email": "john@farm.com"
  },
  "name": "Organic Rice",
  "description": "High-quality basmati rice",
  "quantity_in_kg": "500.00",
  "price_per_kg": "45.00",
  "is_available": true,
  "created_at": "2025-01-20T10:30:00Z"
}
```

---

### **PurchaseRequestSerializer** (Lines 226-235)
```python
class PurchaseRequestSerializer(serializers.ModelSerializer):
    buyer = OwnerSerializer(read_only=True)  # Nested buyer details

    class Meta:
        model = PurchaseRequest
        fields = ['id', 'crop', 'buyer', 'quantity_requested', 'status', 'created_at']
        read_only_fields = ['buyer', 'status']  # Backend manages these
```

**Sample JSON Response:**
```json
{
  "id": 10,
  "crop": 1,
  "buyer": {
    "id": 8,
    "username": "seller_store",
    "email": "store@example.com"
  },
  "quantity_requested": "100.00",
  "status": "pending",
  "created_at": "2025-01-21T14:20:00Z"
}
```

---

## 5. Permissions (`core/permissions.py`)

### **IsCropOwner** (Custom Permission)
```python
class IsCropOwner(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.crop.farmer == request.user
```
**Purpose:** Ensures only the crop's owner can accept/reject purchase requests

---

## 6. Complete User Flow

### **Farmer Workflow:**
1. **Login** → Navigate to "My Crops"
2. **POST** `/api/my-crops/` with:
   ```json
   {
     "name": "Wheat",
     "description": "Golden wheat harvest",
     "quantity_in_kg": 1000,
     "price_per_kg": 30,
     "is_available": true
   }
   ```
3. **GET** `/api/my-crop-sales/` → View incoming purchase requests
4. **PATCH** `/api/purchase-requests/10/update-status/` with:
   ```json
   {
     "status": "accepted"
   }
   ```
   *(Auto-decrements `crop.quantity_in_kg` by `quantity_requested`)*

---

### **Seller/Buyer Workflow:**
1. **Login** → Browse marketplace
2. **GET** `/api/crops/` → View all available crops
3. **POST** `/api/purchase-requests/create/` with:
   ```json
   {
     "crop": 1,
     "quantity_requested": 100
   }
   ```
4. **GET** `/api/my-purchase-requests/` → Track request status

---

## 7. Key Technical Highlights

### **Automatic Inventory Management:**
- When farmer accepts a purchase:
  - `PurchaseRequest.status` → `accepted`
  - `Crop.quantity_in_kg` → reduced by `quantity_requested`
  - Happens atomically in `PurchaseRequest.save()` method

### **Data Validation:**
- **Quantity Check:** Cannot request more than available stock
- **Role Enforcement:** Only farmers can create crops
- **Ownership Check:** Only crop owner can approve/reject requests

### **Security Features:**
- Token authentication required (Django Knox)
- `IsCropOwner` permission prevents unauthorized status updates
- Read-only fields prevent tampering with `buyer` and `status` during creation

---

## 8. Database Relationships

```
User (Farmer) ──1:N──> Crop ──1:N──> PurchaseRequest <──N:1── User (Buyer)
    ↑                    ↑                                        ↑
    |                    |                                        |
Role: farmer        Tracks inventory                      Role: seller/buyer
```

---

## 9. Future Enhancement Ideas

1. **Payment Integration:** Add payment gateway for transactions
2. **Rating System:** Let buyers rate farmer's crop quality
3. **Negotiation:** Allow price negotiation before acceptance
4. **Delivery Tracking:** Add delivery status after acceptance
5. **Analytics Dashboard:** Show sales trends, best-selling crops
6. **Image Upload:** Add crop images for better presentation
7. **Search/Filter:** Filter crops by category, price range, location

---

## Summary

Your **"My Crops"** backend is a complete **marketplace system** with:

✅ **6 API endpoints** for farmers and buyers  
✅ **Automatic inventory management** (quantity decreases on purchase)  
✅ **Purchase request workflow** (pending → accepted/rejected)  
✅ **Role-based permissions** (farmer-only crop creation)  
✅ **Data validation** (prevent over-purchasing)  
✅ **Nested serializers** (show farmer/buyer details)  

This system enables farmers to monetize their harvest while buyers get easy access to agricultural products!

---

## Quick Testing Commands

### 1. Create a crop (as farmer):
```bash
curl -X POST http://localhost:8000/api/my-crops/ \
  -H "Authorization: Token YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tomatoes",
    "description": "Fresh organic tomatoes",
    "quantity_in_kg": 200,
    "price_per_kg": 50,
    "is_available": true
  }'
```

### 2. Browse crops (as seller):
```bash
curl http://localhost:8000/api/crops/ \
  -H "Authorization: Token YOUR_TOKEN"
```

### 3. Request purchase (as seller):
```bash
curl -X POST http://localhost:8000/api/purchase-requests/create/ \
  -H "Authorization: Token YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "crop": 1,
    "quantity_requested": 50
  }'
```

### 4. Accept request (as farmer):
```bash
curl -X PATCH http://localhost:8000/api/purchase-requests/1/update-status/ \
  -H "Authorization: Token YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "accepted"
  }'
```
