# 🌾 Crop Purchase Requests Fix

## 📋 Issue Identified
The **Crop Purchase Requests** page (`/farmer/crop-requests`) was showing "No purchase requests yet" even when there might be requests. This was due to several API and data structure mismatches.

---

## 🔧 Root Causes

### 1. **Wrong API Endpoint**
- **Problem**: Frontend was calling `/my-purchase-requests/` which returns requests where the current user is the **buyer**
- **Fix**: Changed to call `/my-crop-sales/` which returns requests for crops owned by the **farmer**

### 2. **Field Name Mismatches**
- **Problem**: Backend model used `quantity_requested` but frontend expected `quantity_in_kg`
- **Fix**: Added `quantity_in_kg` as an alias in the serializer

### 3. **Missing Fields**
- **Problem**: Frontend expected `crop_name`, `buyer_name`, `price_per_kg`, and `purpose` fields
- **Fix**: Enhanced `PurchaseRequestSerializer` to include these fields

### 4. **Status Inconsistency**
- **Problem**: Frontend uses `approved` status but backend only had `accepted` and `rejected`
- **Fix**: Added `approved` to STATUS_CHOICES and updated save logic to handle both

### 5. **Missing Purpose Field**
- **Problem**: Backend model didn't have a `purpose` field for purchase requests
- **Fix**: Added `purpose` TextField to PurchaseRequest model

---

## ✅ Changes Made

### 📄 **Backend Files**

#### `core/models.py` - PurchaseRequest Model
```python
class PurchaseRequest(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pending'), 
        ('accepted', 'Accepted'), 
        ('approved', 'Approved'),  # ✨ ADDED
        ('rejected', 'Rejected')
    )
    crop = models.ForeignKey(Crop, on_delete=models.CASCADE)
    buyer = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'role': 'seller'})
    quantity_requested = models.DecimalField(max_digits=10, decimal_places=2)
    purpose = models.TextField(blank=True, null=True)  # ✨ ADDED
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
```

**Updated `save()` method** to handle both `accepted` and `approved` statuses when deducting crop quantity.

---

#### `core/serializers.py` - PurchaseRequestSerializer
```python
class PurchaseRequestSerializer(serializers.ModelSerializer):
    buyer = OwnerSerializer(read_only=True)
    buyer_name = serializers.CharField(source='buyer.username', read_only=True)  # ✨ ADDED
    crop_name = serializers.CharField(source='crop.name', read_only=True)  # ✨ ADDED
    price_per_kg = serializers.DecimalField(source='crop.price_per_kg', max_digits=10, decimal_places=2, read_only=True)  # ✨ ADDED
    quantity_in_kg = serializers.DecimalField(source='quantity_requested', max_digits=10, decimal_places=2, read_only=True)  # ✨ ADDED
    purpose = serializers.CharField(required=False, allow_blank=True)  # ✨ ADDED

    class Meta:
        model = PurchaseRequest
        fields = ['id', 'crop', 'buyer', 'buyer_name', 'crop_name', 'price_per_kg', 
                  'quantity_requested', 'quantity_in_kg', 'purpose', 'status', 'created_at']
```

---

### 📄 **Frontend Files**

#### `components/features/farmer/CropRequests.js`

**Changed API Call:**
```javascript
// ❌ BEFORE
const data = await cropService.getMyPurchaseRequests();

// ✅ AFTER
const data = await cropService.getMyCropSales();
const requestsArray = Array.isArray(data) ? data : (data.results || []);
```

**Fixed Action Handler:**
```javascript
// ❌ BEFORE
await cropService.approvePurchaseRequest(requestId);

// ✅ AFTER
const status = action === 'approve' ? 'approved' : 'rejected';
await cropService.updatePurchaseRequestStatus(requestId, status);
```

---

## 🗄️ Database Migration Required

**⚠️ IMPORTANT**: You need to run migrations to add the new fields:

```bash
cd C:\m2234\AgroGuideProject\AgroGuideProject
python manage.py makemigrations
python manage.py migrate
```

This will:
- Add `purpose` field to PurchaseRequest table
- Add `approved` to status choices (no schema change, just validation)

---

## 🧪 How to Test

### Step 1: Start Backend Server
```bash
cd C:\m2234\AgroGuideProject\AgroGuideProject
python manage.py runserver
```

### Step 2: Start Frontend
```bash
cd C:\m2234\AgroGuideProject\agroguide-frontend
npm start
```

### Step 3: Create Test Data

#### A. Create Crops (as Farmer)
1. Login as a **Farmer** user
2. Navigate to **My Crops** → **Add Crop**
3. Add a crop with details:
   - Name: "Wheat"
   - Quantity: 100 kg
   - Price: ₹50/kg
   - Status: Available

#### B. Create Purchase Request (as Seller)
1. Logout and login as a **Seller** user
2. Navigate to **Marketplace** → Browse crops
3. Find the "Wheat" crop
4. Click **Send Purchase Request**
5. Fill in:
   - Quantity: 20 kg
   - Purpose: "Need for retail store"
6. Submit request

#### C. View and Approve Request (as Farmer)
1. Logout and login as the **Farmer** again
2. Navigate to **Farmer Dashboard**
3. Click **Crop Purchase Requests** card
4. You should now see the request with:
   - Request #ID
   - Crop: Wheat
   - Buyer: [Seller's name]
   - Quantity: 20 kg
   - Price per kg: ₹50
   - Total: ₹1000
   - Purpose: "Need for retail store"
   - Status: Pending
5. Click **Approve** or **Reject**

---

## 📊 API Endpoints Reference

| Endpoint | Method | User Role | Description |
|----------|--------|-----------|-------------|
| `/my-crop-sales/` | GET | Farmer | Get purchase requests for my crops |
| `/my-purchase-requests/` | GET | Seller | Get purchase requests I sent |
| `/purchase-requests/create/` | POST | Seller | Create new purchase request |
| `/purchase-requests/{id}/update-status/` | PATCH | Farmer | Approve/reject request |

---

## 🎨 Features of the Page

### For Farmers:
- ✅ View all purchase requests for their crops
- ✅ See buyer details and requested quantities
- ✅ Approve or reject requests
- ✅ Real-time status updates (pending/approved/rejected)
- ✅ Color-coded status badges
- ✅ Animated cards and transitions
- ✅ Total amount calculation display
- ✅ Request purpose visibility

### UI/UX Features:
- 🎨 Gradient background (green to yellow)
- ⚡ Smooth animations (Framer Motion)
- 📱 Responsive design (mobile-friendly)
- 🔔 Success/error message alerts
- ⏳ Loading states for actions
- 🎯 Disabled buttons during processing

---

## 🔮 Future Enhancements

1. **Notifications**: Send email/SMS when request is approved/rejected
2. **Counter Offers**: Allow farmers to propose different quantities/prices
3. **Bulk Actions**: Approve/reject multiple requests at once
4. **Filtering**: Filter by status, date, buyer, crop type
5. **Sorting**: Sort by date, amount, crop name
6. **Export**: Download requests as CSV/PDF
7. **Chat**: Direct messaging between farmer and buyer
8. **Payment Integration**: Handle payments within the platform

---

## 🐛 Troubleshooting

### Issue: "No purchase requests yet" still shows
**Solution**: 
1. Check if you're logged in as a **Farmer**
2. Ensure you have crops created
3. Verify a **Seller** has sent a purchase request
4. Check browser console for API errors

### Issue: "Failed to update request" error
**Solution**:
1. Ensure migrations were run: `python manage.py migrate`
2. Check backend server is running
3. Verify user has permission to update the request (must be crop owner)

### Issue: Fields showing "N/A" or undefined
**Solution**:
1. Update serializer as shown above
2. Restart backend server
3. Clear browser cache and reload

---

## 📝 Summary

All issues with the Crop Purchase Requests page have been fixed:
- ✅ Correct API endpoint used
- ✅ All expected fields provided
- ✅ Status handling standardized
- ✅ Purpose field added
- ✅ Array response handling improved
- ✅ Error messages enhanced

The page should now display all purchase requests correctly and allow farmers to approve/reject them seamlessly! 🎉
