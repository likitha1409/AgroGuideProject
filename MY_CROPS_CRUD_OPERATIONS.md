# My Crops - Complete CRUD Operations Guide

## 🎯 Overview

Enhanced the **My Crops** system with full CRUD (Create, Read, Update, Delete) functionality for farmers to completely manage their crop listings.

---

## 🆕 New Features Added

### 1. **Edit Crop** ✏️
- Click "Edit" button on any crop card
- Modal opens with pre-filled form
- Update name, description, quantity, price, or availability
- Real-time validation
- Success/Error feedback

### 2. **Delete Crop** 🗑️
- Click "Delete" button (red trash icon)
- Confirmation modal appears
- Shows crop name to prevent accidents
- Permanent deletion (cannot be undone)
- Success notification

### 3. **View Crop Details** 📋
- Click "Details" button (blue info icon)
- Beautiful modal with complete crop information
- Shows total value calculation
- Formatted date display
- Quick access to Edit/Delete from details view

---

## 🔧 Backend Changes

### New View Added

**File:** `core/views.py`

```python
class FarmerCropDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = CropSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Crop.objects.filter(farmer=self.request.user)
```

**Features:**
- ✅ **Retrieve** - GET single crop details
- ✅ **Update** - PUT/PATCH to modify crop
- ✅ **Destroy** - DELETE to remove crop
- ✅ **Security** - Only crop owner can access

### New URL Endpoint

**File:** `core/urls.py`

```python
path('my-crops/<int:pk>/', FarmerCropDetailView.as_view(), name='my-crop-detail'),
```

**API Methods:**
- `GET /api/my-crops/1/` - Get crop details
- `PUT /api/my-crops/1/` - Update entire crop
- `PATCH /api/my-crops/1/` - Partial update
- `DELETE /api/my-crops/1/` - Delete crop

---

## 🎨 Frontend Changes

### New State Variables

```javascript
const [showEditForm, setShowEditForm] = useState(false);
const [showDetailsModal, setShowDetailsModal] = useState(false);
const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
const [selectedCrop, setSelectedCrop] = useState(null);
```

### New Handler Functions

#### 1. Edit Handler
```javascript
const handleEdit = (crop) => {
  setSelectedCrop(crop);
  setFormData({
    name: crop.name,
    description: crop.description,
    quantity_in_kg: crop.quantity_in_kg,
    price_per_kg: crop.price_per_kg,
    is_available: crop.is_available
  });
  setShowEditForm(true);
};
```

#### 2. Update Handler
```javascript
const handleUpdate = async (e) => {
  e.preventDefault();
  try {
    await api.put(`/my-crops/${selectedCrop.id}/`, formData);
    setSuccess('Crop updated successfully!');
    setShowEditForm(false);
    fetchCrops();
  } catch (err) {
    setError(err.response?.data?.detail || 'Failed to update crop');
  }
};
```

#### 3. Delete Handler
```javascript
const handleDelete = async () => {
  try {
    await api.delete(`/my-crops/${selectedCrop.id}/`);
    setSuccess('Crop deleted successfully!');
    setShowDeleteConfirm(false);
    fetchCrops();
  } catch (err) {
    setError(err.response?.data?.detail || 'Failed to delete crop');
  }
};
```

### Updated Crop Cards

Each crop card now has **4 action buttons**:

```javascript
<div className="flex gap-2">
  {/* Details Button - Blue */}
  <button onClick={() => handleViewDetails(crop)} className="bg-blue-600">
    <Info /> Details
  </button>
  
  {/* Edit Button - Amber */}
  <button onClick={() => handleEdit(crop)} className="bg-amber-600">
    <Edit2 /> Edit
  </button>
  
  {/* Delete Button - Red */}
  <button onClick={() => handleDeleteConfirm(crop)} className="bg-red-600">
    <Trash2 />
  </button>
</div>
```

---

## 📱 UI Components

### 1. Edit Crop Modal

**Features:**
- Same form fields as "Add Crop"
- Pre-populated with current values
- Title: "Edit Crop"
- Button: "Update Crop" (green)
- Cancel button to close without saving

**Visual:**
```
┌─────────────────────────────────────┐
│  Edit Crop                    [X]   │
├─────────────────────────────────────┤
│  Crop Name: [Organic Rice___]      │
│  Description: [Premium basmati...] │
│  Quantity (kg): [500]               │
│  Price/kg (₹): [45]                 │
│  ☑ Make available for purchase     │
├─────────────────────────────────────┤
│  [Update Crop]    [Cancel]         │
└─────────────────────────────────────┘
```

### 2. Delete Confirmation Modal

**Features:**
- Warning icon (red)
- Shows crop name being deleted
- Clear warning message
- Two-button choice

**Visual:**
```
┌─────────────────────────────────────┐
│         🗑️ (Red Icon)               │
│      Delete Crop                    │
│                                     │
│  Are you sure you want to delete    │
│  "Organic Rice"?                    │
│  This action cannot be undone.      │
│                                     │
│  [Yes, Delete]    [Cancel]         │
└─────────────────────────────────────┘
```

### 3. Crop Details Modal

**Features:**
- Large title with close button
- Status badge (Available/Not Available)
- Full description text
- Key metrics in colored cards
- Formatted date
- Quick action buttons

**Visual:**
```
┌─────────────────────────────────────┐
│  Organic Rice              [X]      │
├─────────────────────────────────────┤
│  ✓ Available for Purchase           │
│                                     │
│  DESCRIPTION                        │
│  Premium quality basmati rice...    │
│                                     │
│  ┌─────────────┐ ┌───────────────┐ │
│  │ 📦 Quantity │ │ 💰 Price/kg   │ │
│  │ 500 kg      │ │ ₹45           │ │
│  └─────────────┘ └───────────────┘ │
│  ┌─────────────────────────────────┐│
│  │ 💰 Total Value                  ││
│  │ ₹22,500                         ││
│  └─────────────────────────────────┘│
│                                     │
│  📅 Listed on: January 20, 2025    │
├─────────────────────────────────────┤
│  [✏️ Edit Crop]  [🗑️ Delete Crop]  │
└─────────────────────────────────────┘
```

---

## 🔄 User Flow Examples

### Scenario 1: Edit Crop Quantity

1. **Farmer views "My Crops"** → Sees crop card for "Organic Rice"
2. **Clicks "Edit" button** → Edit modal opens
3. **Changes quantity:** 500 → 600 kg
4. **Clicks "Update Crop"** → API call: `PUT /api/my-crops/1/`
5. **Success message:** "Crop updated successfully!"
6. **Modal closes** → Crop card refreshes showing 600 kg

### Scenario 2: Delete Old Crop

1. **Farmer decides to remove crop** → Views "My Crops"
2. **Clicks trash icon** → Confirmation modal appears
3. **Reads warning:** "Delete Organic Rice? Cannot be undone"
4. **Clicks "Yes, Delete"** → API call: `DELETE /api/my-crops/1/`
5. **Success message:** "Crop deleted successfully!"
6. **Card disappears** → Crop list refreshes

### Scenario 3: View Full Details

1. **Farmer clicks "Details"** → Details modal opens
2. **Sees complete info:**
   - Status badge
   - Full description
   - Quantity: 500 kg
   - Price: ₹45/kg
   - **Total Value: ₹22,500** (auto-calculated)
   - Listed date: January 20, 2025
3. **Can quickly edit or delete** from this modal
4. **Clicks [X] to close** → Returns to crop list

---

## 🎨 Color Coding

| Button | Color | Purpose |
|--------|-------|---------|
| **Details** | Blue (`bg-blue-600`) | Information viewing |
| **Edit** | Amber (`bg-amber-600`) | Modify existing data |
| **Delete** | Red (`bg-red-600`) | Permanent removal |
| **Add Crop** | Green (`bg-green-600`) | Create new entry |

---

## 🔒 Security Features

### Backend Protection

1. **Authentication Required:**
   ```python
   permission_classes = [permissions.IsAuthenticated]
   ```

2. **Ownership Check:**
   ```python
   def get_queryset(self):
       return Crop.objects.filter(farmer=self.request.user)
   ```
   - User can only see/edit/delete their own crops
   - Prevents unauthorized access

### Frontend Validation

1. **Required Fields:**
   - All form inputs marked `required`
   - Browser prevents empty submissions

2. **Number Validation:**
   ```javascript
   step="0.01"  // Allows decimal values
   min="0"      // Prevents negative numbers
   ```

3. **Confirmation for Delete:**
   - Extra modal prevents accidental deletions
   - Shows crop name for verification

---

## 📊 API Request Examples

### 1. Get Single Crop Details
```bash
GET http://localhost:8000/api/my-crops/1/
Authorization: Token YOUR_TOKEN

Response:
{
  "id": 1,
  "farmer": {
    "id": 5,
    "username": "john_farmer",
    "email": "john@farm.com"
  },
  "name": "Organic Rice",
  "description": "Premium basmati rice",
  "quantity_in_kg": "500.00",
  "price_per_kg": "45.00",
  "is_available": true,
  "created_at": "2025-01-20T10:30:00Z"
}
```

### 2. Update Crop (Full)
```bash
PUT http://localhost:8000/api/my-crops/1/
Authorization: Token YOUR_TOKEN
Content-Type: application/json

{
  "name": "Premium Organic Rice",
  "description": "Best quality basmati rice",
  "quantity_in_kg": 600,
  "price_per_kg": 50,
  "is_available": true
}

Response: 200 OK (updated crop object)
```

### 3. Update Crop (Partial)
```bash
PATCH http://localhost:8000/api/my-crops/1/
Authorization: Token YOUR_TOKEN
Content-Type: application/json

{
  "quantity_in_kg": 400
}

Response: 200 OK (updated crop with new quantity)
```

### 4. Delete Crop
```bash
DELETE http://localhost:8000/api/my-crops/1/
Authorization: Token YOUR_TOKEN

Response: 204 No Content
```

---

## 🧪 Testing Checklist

### Edit Functionality
- [ ] Click "Edit" → Modal opens with correct data
- [ ] Modify crop name → Saves successfully
- [ ] Change quantity → Updates immediately
- [ ] Update price → Recalculates total value
- [ ] Toggle availability → Reflects on card
- [ ] Click "Cancel" → No changes saved
- [ ] Submit empty form → Validation prevents

### Delete Functionality
- [ ] Click delete icon → Confirmation appears
- [ ] Shows correct crop name in warning
- [ ] Click "Cancel" → No deletion occurs
- [ ] Click "Yes, Delete" → Crop removed
- [ ] Success message displays
- [ ] Card disappears from grid
- [ ] Cannot delete other farmer's crops

### Details View
- [ ] Click "Details" → Modal opens
- [ ] All information displays correctly
- [ ] Total value calculated properly
- [ ] Date formatted nicely
- [ ] Can edit from details modal
- [ ] Can delete from details modal
- [ ] Close button works

### Edge Cases
- [ ] Delete crop with pending purchase requests
- [ ] Edit crop that's being purchased
- [ ] Update quantity to zero
- [ ] Very long crop descriptions
- [ ] Special characters in names
- [ ] Decimal quantities (e.g., 123.45 kg)

---

## 🚨 Error Handling

### Backend Errors

**404 Not Found:**
```json
{
  "detail": "Not found."
}
```
**Cause:** Crop doesn't exist or not owned by user

**403 Forbidden:**
```json
{
  "detail": "You do not have permission..."
}
```
**Cause:** Trying to edit/delete another farmer's crop

### Frontend Error Display

```javascript
<motion.div className="bg-red-50 border border-red-200 text-red-700">
  <AlertCircle className="w-5 h-5" />
  {error}
</motion.div>
```

**Example Messages:**
- ❌ "Failed to update crop"
- ❌ "Failed to delete crop"
- ❌ "Not found"

---

## 🎯 Benefits of Full CRUD

### For Farmers:
✅ **Complete Control** - Manage all aspects of listings  
✅ **Fix Mistakes** - Edit typos or wrong prices  
✅ **Remove Sold Crops** - Delete completed listings  
✅ **Update Stock** - Adjust quantities as crops are harvested  
✅ **Change Prices** - Respond to market conditions  

### For System:
✅ **Data Accuracy** - Farmers keep info up-to-date  
✅ **Clean Database** - Remove obsolete listings  
✅ **Better UX** - No need to contact support for changes  
✅ **Flexibility** - Adapt to changing circumstances  

---

## 📈 Future Enhancements

1. **Bulk Operations:**
   - Select multiple crops
   - Delete all selected
   - Toggle availability for multiple

2. **History Tracking:**
   - Log all edits with timestamps
   - Show "Last updated" field
   - Audit trail for changes

3. **Soft Delete:**
   - Mark as deleted instead of permanent removal
   - Allow restoration within 30 days
   - "Archived" status

4. **Edit Restrictions:**
   - Prevent editing if pending purchases exist
   - Warning if reducing quantity below requested amount
   - Lock fields after first purchase

5. **Duplicate Crop:**
   - "Copy" button to create similar listing
   - Pre-fill form with existing data
   - Quick way to list similar crops

---

## 🔗 Related Files

### Backend:
- `core/views.py` - FarmerCropDetailView
- `core/urls.py` - /my-crops/<pk>/ endpoint
- `core/serializers.py` - CropSerializer

### Frontend:
- `src/components/features/MyCrops.js` - Complete component
- `src/services/api.js` - Axios instance

### Documentation:
- `MY_CROPS_BACKEND_EXPLAINED.md` - Backend architecture
- `MY_CROPS_FRONTEND_EXPLAINED.md` - Frontend details
- `MY_CROPS_QUICK_START.md` - Testing guide
- **THIS FILE** - CRUD operations guide

---

## ✅ Summary

Your My Crops system now supports **complete CRUD operations**:

| Operation | Method | Endpoint | Frontend |
|-----------|--------|----------|----------|
| **Create** | POST | `/api/my-crops/` | "Add New Crop" button |
| **Read** | GET | `/api/my-crops/` | Crop cards grid |
| **Read One** | GET | `/api/my-crops/<id>/` | "Details" button |
| **Update** | PUT/PATCH | `/api/my-crops/<id>/` | "Edit" button |
| **Delete** | DELETE | `/api/my-crops/<id>/` | "Delete" button |

**Complete Feature Set:**
- ✅ Beautiful modals for all operations
- ✅ Confirmation dialogs for destructive actions
- ✅ Real-time validation and feedback
- ✅ Secure ownership checks
- ✅ Smooth animations and transitions
- ✅ Comprehensive error handling

**Farmers can now fully manage their crop inventory! 🌾**
