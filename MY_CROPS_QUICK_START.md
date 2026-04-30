# My Crops Marketplace - Quick Start Guide

## 🚀 Getting Started

### Backend Setup (Already Done ✅)

Your backend is already configured with:
- `/api/my-crops/` - Farmer crop management
- `/api/crops/` - Browse marketplace
- `/api/purchase-requests/create/` - Create purchase requests
- `/api/my-crop-sales/` - Farmer's incoming requests
- `/api/purchase-requests/<id>/update-status/` - Accept/Reject requests
- `/api/my-purchase-requests/` - Buyer's requests

---

## 🎨 Frontend Setup

### 1. Start the Development Server

```powershell
cd C:\m2234\AgroGuideProject\agroguide-frontend
npm start
```

The app will open at `http://localhost:3000`

---

## 👨‍🌾 Testing as a FARMER

### Step 1: Login as Farmer
1. Go to `http://localhost:3000/login`
2. Login with a farmer account
3. You'll be redirected to `/farmer/dashboard`

### Step 2: Add a Crop
1. Click **"My Crops Marketplace"** button (amber/orange gradient)
2. Click **"Add New Crop"** button
3. Fill in the form:
   - **Crop Name**: "Organic Rice"
   - **Description**: "Premium quality basmati rice"
   - **Quantity**: 500
   - **Price per kg**: 45
   - ✅ Keep "Make available for purchase" checked
4. Click **"Add Crop"**
5. Your crop appears in the grid!

### Step 3: View Purchase Requests
1. In the **"My Crops"** page, click **"Purchase Requests"** tab
2. You'll see incoming purchase requests from sellers
3. Click **"Accept"** to approve (quantity will auto-decrease)
4. Click **"Reject"** to decline

### Step 4: Toggle Availability
1. In "My Crops" tab, click the **eye icon** on any crop
2. The crop becomes hidden from marketplace
3. Click again to make it available

---

## 🛒 Testing as a SELLER

### Step 1: Login as Seller
1. Go to `http://localhost:3000/login`
2. Login with a seller account
3. You'll be redirected to `/seller/dashboard`

### Step 2: Browse Crops
1. Click **"Crop Marketplace"** in the sidebar menu
2. You'll see all available crops from farmers
3. Use the **search bar** to filter crops

### Step 3: Request a Purchase
1. Click on any crop card
2. A modal opens showing crop details
3. Enter quantity (e.g., 100)
4. See the total cost calculate automatically
5. Click **"Send Purchase Request"**
6. Success message appears!

### Step 4: Track Your Requests
1. Click **"My Requests"** tab
2. See all your purchase requests
3. Check status: 🟡 Pending, 🟢 Accepted, 🔴 Rejected
4. Wait for farmer to accept/reject

---

## 🔄 Complete User Flow Demo

### Scenario: Farmer sells rice to a seller

1. **Farmer adds crop:**
   ```
   Name: "Organic Rice"
   Quantity: 500 kg
   Price: ₹45/kg
   Total Value: ₹22,500
   ```

2. **Seller browses marketplace:**
   - Sees farmer's "Organic Rice" listing
   - Clicks on the card

3. **Seller requests purchase:**
   ```
   Quantity: 100 kg
   Total Cost: ₹4,500
   ```

4. **Farmer reviews request:**
   - Goes to "Purchase Requests" tab
   - Sees request from seller for 100 kg
   - Clicks "Accept"

5. **System auto-updates:**
   - Crop quantity: 500 → 400 kg
   - Request status: Pending → Accepted
   - Total value: ₹22,500 → ₹18,000

6. **Seller checks status:**
   - Goes to "My Requests" tab
   - Sees status changed to "Accepted" ✅

---

## 📱 Features to Test

### Farmer Features
- ✅ Add crop with all details
- ✅ Toggle availability (eye icon)
- ✅ View purchase requests
- ✅ Accept requests (quantity decreases)
- ✅ Reject requests
- ✅ See total crop value
- ✅ Status badges (pending/accepted/rejected)

### Seller Features
- ✅ Browse all crops
- ✅ Search by name/description
- ✅ View farmer details
- ✅ Calculate total cost
- ✅ Request purchase
- ✅ Track request status
- ✅ Filter by status

---

## 🎨 UI Features

### Animations
- Cards lift on hover
- Smooth tab transitions
- Modal fade in/out
- Button scale effects

### Color Coding
- 🟡 Yellow = Pending
- 🟢 Green = Accepted/Available
- 🔴 Red = Rejected
- 🔵 Blue = Information

### Icons
- 🌾 Wheat = Crop listings
- 🛒 Cart = Marketplace
- 📦 Package = Quantity
- 💰 Dollar = Price
- 👤 User = Farmer/Buyer
- 📅 Calendar = Date
- ✅ Check = Accept
- ❌ X = Reject
- ⏰ Clock = Pending

---

## 🔍 Navigation Paths

### Farmer Routes
```
/farmer/dashboard                → Main dashboard
/farmer/my-crops                 → Manage crops (MyCrops.js)
/farmer/crop-marketplace         → Browse & buy (CropMarketplace.js)
/farmer/disease-diagnosis        → AI disease detection
/farmer/crop-guide               → AI crop recommendations
```

### Seller Routes
```
/seller/dashboard                → Main dashboard
/seller/crop-marketplace         → Browse & buy (CropMarketplace.js)
```

---

## 🐛 Troubleshooting

### Issue: Crops not showing
**Solution:** Make sure `is_available` is `true` in the database

### Issue: Can't accept request
**Solution:** Check if you're the crop owner (IsCropOwner permission)

### Issue: Quantity validation error
**Solution:** Ensure requested quantity ≤ available quantity

### Issue: API errors
**Solution:** Check Django server is running on port 8000:
```powershell
cd C:\m2234\AgroGuideProject\AgroGuideProject
python manage.py runserver
```

---

## 📊 Sample Data

### Create Test Crops (via Django admin or API)

**Crop 1:**
```json
{
  "name": "Organic Rice",
  "description": "Premium basmati rice from Punjab",
  "quantity_in_kg": 500,
  "price_per_kg": 45,
  "is_available": true
}
```

**Crop 2:**
```json
{
  "name": "Fresh Wheat",
  "description": "Golden wheat harvest 2025",
  "quantity_in_kg": 1000,
  "price_per_kg": 30,
  "is_available": true
}
```

**Crop 3:**
```json
{
  "name": "Organic Tomatoes",
  "description": "Farm-fresh red tomatoes",
  "quantity_in_kg": 200,
  "price_per_kg": 50,
  "is_available": true
}
```

---

## 🔐 User Accounts Needed

### Create Test Users (Django admin or API)

**Farmer Account:**
```python
username: farmer_john
password: your_password
role: farmer
```

**Seller Account:**
```python
username: seller_store
password: your_password
role: seller
```

---

## 📸 Screenshots Guide

### Farmer View - My Crops
- Grid layout with crop cards
- Green availability indicator
- Eye icon for toggle
- Add button in top right

### Farmer View - Purchase Requests
- List of incoming requests
- Accept/Reject buttons
- Status badges
- Buyer information

### Seller View - Marketplace
- Browse all crops
- Search bar at top
- 3-column grid
- Click to open modal

### Seller View - My Requests
- Track purchase status
- Color-coded badges
- Total cost display
- Request date

---

## ⚡ Quick Commands

### Start Backend
```powershell
cd C:\m2234\AgroGuideProject\AgroGuideProject
python manage.py runserver
```

### Start Frontend
```powershell
cd C:\m2234\AgroGuideProject\agroguide-frontend
npm start
```

### Create Superuser (if needed)
```powershell
python manage.py createsuperuser
```

### Access Django Admin
```
http://localhost:8000/admin
```

---

## 🎯 Success Criteria

You'll know everything works when:

1. ✅ Farmer can add crops → They appear in grid
2. ✅ Seller can search crops → Filtering works
3. ✅ Seller can request purchase → Request created
4. ✅ Farmer sees request → Shows in "Purchase Requests"
5. ✅ Farmer accepts → Quantity decreases automatically
6. ✅ Seller sees status → Badge turns green
7. ✅ Animations smooth → No lag or glitches
8. ✅ Responsive design → Works on mobile

---

## 🚀 Next Steps

After testing the basic flow:

1. **Add multiple crops** → Test grid layout
2. **Create multiple requests** → Test pagination
3. **Toggle availability** → Verify marketplace updates
4. **Test edge cases** → Zero quantity, high prices, etc.
5. **Mobile testing** → Check responsive design
6. **Performance** → Test with 50+ crops

---

## 📚 Documentation Files

1. **MY_CROPS_BACKEND_EXPLAINED.md** → Backend architecture
2. **MY_CROPS_FRONTEND_EXPLAINED.md** → Frontend components
3. **MY_CROPS_QUICK_START.md** → This file!

---

## 🎉 Ready to Test!

You now have a complete marketplace system:
- ✅ Beautiful UI with animations
- ✅ Real-time updates
- ✅ Automatic inventory management
- ✅ Status tracking
- ✅ Search functionality
- ✅ Responsive design

**Happy farming! 🌾🚜**
