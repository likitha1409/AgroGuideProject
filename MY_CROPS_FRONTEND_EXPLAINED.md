# My Crops Marketplace - Frontend Documentation

## Overview

This document explains the frontend implementation for the **My Crops Marketplace** system, which includes two main components:

1. **MyCrops.js** - Farmer interface for managing crop listings and purchase requests
2. **CropMarketplace.js** - Seller/Buyer interface for browsing and purchasing crops

---

## Components Created

### 1. MyCrops Component (`/components/features/MyCrops.js`)

#### Purpose
Allows farmers to:
- Add new crop listings with details (name, description, quantity, price)
- View all their listed crops
- Toggle crop availability (show/hide from marketplace)
- Manage incoming purchase requests (accept/reject)
- Track real-time inventory updates

#### Key Features

**Dual Tab Interface:**
- **My Crops Tab** - Shows all farmer's crop listings
- **Purchase Requests Tab** - Shows pending/accepted/rejected purchase requests

**Add Crop Form:**
- Crop name input
- Description textarea
- Quantity in kg (decimal support)
- Price per kg (decimal support)
- Availability checkbox

**Real-time Updates:**
- Crop quantity automatically decreases when purchase is accepted
- Status badges with color coding (pending=yellow, accepted=green, rejected=red)
- Live calculation of total value (quantity × price)

**Actions:**
- Toggle availability with eye/eye-off icon
- Accept/Reject purchase requests with confirmation
- Success/Error alerts for all operations

#### API Integration
```javascript
// Fetch farmer's crops
GET /api/my-crops/

// Add new crop
POST /api/my-crops/
Body: { name, description, quantity_in_kg, price_per_kg, is_available }

// Toggle availability
PATCH /api/my-crops/{id}/
Body: { is_available }

// Fetch purchase requests for farmer's crops
GET /api/my-crop-sales/

// Update purchase request status
PATCH /api/purchase-requests/{id}/update-status/
Body: { status: 'accepted' | 'rejected' }
```

#### State Management
```javascript
const [crops, setCrops] = useState([]);
const [purchaseRequests, setPurchaseRequests] = useState([]);
const [showAddForm, setShowAddForm] = useState(false);
const [activeTab, setActiveTab] = useState('crops');
const [formData, setFormData] = useState({...});
```

#### UI Components
- **Crop Cards**: Display crop details with gradient color indicators
- **Status Badges**: Color-coded purchase request status
- **Modal Form**: Beautiful centered modal for adding crops
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React for consistent iconography

---

### 2. CropMarketplace Component (`/components/features/CropMarketplace.js`)

#### Purpose
Allows sellers/buyers to:
- Browse all available crops from farmers
- Search crops by name or description
- View detailed crop information (farmer, quantity, price)
- Request to purchase crops with custom quantities
- Track their own purchase requests and status

#### Key Features

**Dual Tab Interface:**
- **Browse Crops Tab** - Marketplace with all available crops
- **My Requests Tab** - Buyer's own purchase requests

**Search Functionality:**
```javascript
const filteredCrops = crops.filter(crop =>
  crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  crop.description.toLowerCase().includes(searchTerm.toLowerCase())
);
```

**Purchase Flow:**
1. Click on a crop card
2. Modal opens with crop details
3. Enter desired quantity (validated against stock)
4. See real-time total cost calculation
5. Submit purchase request
6. Request appears in "My Requests" tab with pending status

**Quantity Validation:**
```javascript
if (parseFloat(purchaseQuantity) > parseFloat(selectedCrop.quantity_in_kg)) {
  setError('Requested quantity exceeds available stock!');
  return;
}
```

#### API Integration
```javascript
// Fetch all available crops
GET /api/crops/

// Create purchase request
POST /api/purchase-requests/create/
Body: { crop: cropId, quantity_requested }

// Fetch buyer's own purchase requests
GET /api/my-purchase-requests/
```

#### State Management
```javascript
const [crops, setCrops] = useState([]);
const [myRequests, setMyRequests] = useState([]);
const [searchTerm, setSearchTerm] = useState('');
const [selectedCrop, setSelectedCrop] = useState(null);
const [purchaseQuantity, setPurchaseQuantity] = useState('');
const [activeTab, setActiveTab] = useState('marketplace');
```

#### UI Components
- **Crop Grid**: 3-column responsive grid layout
- **Search Bar**: Real-time filtering with search icon
- **Purchase Modal**: Detailed crop info with quantity input
- **Request Cards**: Horizontal layout showing all request details
- **Total Cost Calculator**: Live updates as user types quantity

---

## Routing Configuration

### Added Routes in `App.js`

```javascript
// Farmer Routes
<Route path="/farmer/my-crops" element={<ProtectedRoute><MyCrops /></ProtectedRoute>} />
<Route path="/farmer/crop-marketplace" element={<ProtectedRoute><CropMarketplace /></ProtectedRoute>} />

// Seller Routes
<Route path="/seller/crop-marketplace" element={<ProtectedRoute><CropMarketplace /></ProtectedRoute>} />
```

### Dashboard Integration

#### FarmerDashboard.js
Added three new Quick Action buttons:
```javascript
// My Crops Marketplace - Manage listings
<button onClick={() => navigate('/farmer/my-crops')} className="bg-gradient-to-r from-amber-500 to-orange-500">
  <Wheat size={24} /> My Crops Marketplace
</button>

// Browse Crops - Purchase from other farmers
<button onClick={() => navigate('/farmer/crop-marketplace')} className="bg-gradient-to-r from-indigo-500 to-purple-500">
  <ShoppingCart size={24} /> Browse Crops
</button>
```

#### SellerDashboard.js
Added menu item:
```javascript
{ id: 'crop-marketplace', label: 'Crop Marketplace', icon: ShoppingCart }
```

---

## Styling & Animations

### Color Scheme

**MyCrops (Farmer):**
- Primary: Green gradients (`from-green-50 to-blue-50`)
- Accent: Green-600 buttons
- Status: Yellow (pending), Green (accepted), Red (rejected)

**CropMarketplace (Seller):**
- Primary: Blue-Green gradients (`from-blue-50 to-green-50`)
- Accent: Green-600 buttons
- Cards: Gradient top border (`from-green-400 to-blue-500`)

### Framer Motion Animations

**Initial Load:**
```javascript
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
```

**Hover Effects:**
```javascript
whileHover={{ y: -5 }}  // Cards lift on hover
whileHover={{ scale: 1.05 }}  // Buttons grow
```

**Modal Transitions:**
```javascript
<AnimatePresence>
  {showModal && (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
    >
      {/* Modal content */}
    </motion.div>
  )}
</AnimatePresence>
```

---

## Data Flow Examples

### Farmer Lists a Crop

1. **Farmer clicks "Add New Crop"** → Modal opens
2. **Farmer fills form:**
   ```javascript
   {
     name: "Organic Rice",
     description: "Premium basmati rice",
     quantity_in_kg: 500,
     price_per_kg: 45,
     is_available: true
   }
   ```
3. **POST /api/my-crops/** → Server creates crop
4. **`fetchCrops()`** → Refresh crop list
5. **Crop appears in "My Crops" tab**

---

### Seller Requests Purchase

1. **Seller searches "rice"** → Filter applies
2. **Seller clicks crop card** → Modal opens with details
3. **Seller enters quantity: 100 kg**
4. **Live calculation:** 100 × ₹45 = ₹4,500
5. **POST /api/purchase-requests/create/**
   ```javascript
   { crop: 1, quantity_requested: 100 }
   ```
6. **Request appears in seller's "My Requests" tab** with status: "pending"

---

### Farmer Accepts Request

1. **GET /api/my-crop-sales/** → Shows pending request
2. **Farmer clicks "Accept"** → Confirmation
3. **PATCH /api/purchase-requests/10/update-status/**
   ```javascript
   { status: 'accepted' }
   ```
4. **Backend logic triggers:**
   - `crop.quantity_in_kg -= 100` (500 → 400)
   - `request.status = 'accepted'`
5. **Frontend refreshes:**
   - Crop quantity updates to 400 kg
   - Request badge turns green

---

## Responsive Design

### Mobile (< 768px)
```javascript
className="grid grid-cols-1 gap-6"  // Single column
```

### Tablet (768px - 1024px)
```javascript
className="grid grid-cols-2 gap-6"  // Two columns
```

### Desktop (> 1024px)
```javascript
className="grid grid-cols-3 gap-6"  // Three columns
```

---

## Error Handling

### API Errors
```javascript
try {
  await api.post('/my-crops/', formData);
  setSuccess('Crop added successfully!');
} catch (err) {
  setError(err.response?.data?.detail || 'Failed to add crop');
}
```

### Validation Errors
```javascript
// Frontend validation
if (parseFloat(quantity) > parseFloat(availableStock)) {
  setError('Requested quantity exceeds available stock!');
  return;
}
```

### Network Errors
```javascript
// Graceful fallback
.catch(err => {
  setError('Network error. Please check your connection.');
  console.error(err);
});
```

---

## Loading States

```javascript
{loading ? (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
  </div>
) : (
  // Main content
)}
```

---

## Alert System

### Success Alerts
```javascript
<motion.div className="bg-green-50 border border-green-200 text-green-700">
  <CheckCircle className="w-5 h-5" />
  {success}
</motion.div>
```

### Error Alerts
```javascript
<motion.div className="bg-red-50 border border-red-200 text-red-700">
  <AlertCircle className="w-5 h-5" />
  {error}
</motion.div>
```

---

## Icon Legend

| Icon | Purpose |
|------|---------|
| `<Wheat>` | Crop/Agriculture theme |
| `<ShoppingCart>` | Marketplace/Purchase |
| `<Package>` | Quantity/Inventory |
| `<DollarSign>` | Price/Cost |
| `<User>` | Farmer/Buyer info |
| `<Calendar>` | Date/Time |
| `<CheckCircle>` | Accept/Success |
| `<XCircle>` | Reject/Error |
| `<Clock>` | Pending status |
| `<Eye>` / `<EyeOff>` | Availability toggle |
| `<Plus>` | Add new |
| `<Search>` | Search functionality |

---

## Component File Structure

```
src/
├── components/
│   ├── features/
│   │   ├── MyCrops.js           # Farmer crop management
│   │   └── CropMarketplace.js   # Seller crop browsing
│   └── dashboards/
│       ├── FarmerDashboard.js   # Updated with new buttons
│       └── SellerDashboard.js   # Updated with marketplace link
├── services/
│   └── api.js                    # Axios instance for API calls
└── App.js                        # Routes configuration
```

---

## Future Enhancements

1. **Image Upload**: Add crop photos
2. **Filters**: Sort by price, quantity, farmer rating
3. **Favorites**: Bookmark favorite crops/farmers
4. **Chat System**: Direct messaging between farmer and buyer
5. **Payment Integration**: Online payment gateway
6. **Order History**: View past transactions
7. **Analytics**: Sales charts and trends
8. **Ratings**: Rate farmers and crops
9. **Delivery Tracking**: Track order status
10. **Notifications**: Real-time alerts for new requests

---

## Testing Checklist

### Farmer Flow
- [ ] Add new crop with all fields
- [ ] Toggle crop availability
- [ ] View purchase requests
- [ ] Accept purchase request → verify quantity decreases
- [ ] Reject purchase request → verify status updates
- [ ] Search functionality works
- [ ] Responsive on mobile devices

### Seller Flow
- [ ] Browse all available crops
- [ ] Search crops by name
- [ ] Click crop → modal opens
- [ ] Enter quantity → total cost calculates
- [ ] Submit purchase request
- [ ] View request in "My Requests" tab
- [ ] Check status updates from farmer

### Edge Cases
- [ ] Empty crop list shows placeholder
- [ ] Request quantity > available stock → error
- [ ] Network error → graceful fallback
- [ ] Long crop names → text wrapping
- [ ] Decimal quantities work correctly

---

## Performance Optimizations

1. **Lazy Loading**: Components load on demand
2. **React.memo**: Prevent unnecessary re-renders
3. **Debounced Search**: Wait for user to stop typing
4. **Optimistic Updates**: Update UI before API response
5. **Error Boundaries**: Catch component errors gracefully

---

## Accessibility Features

- Semantic HTML (`<button>`, `<form>`, `<input>`)
- ARIA labels for icons
- Keyboard navigation support
- Focus visible styles
- Color contrast ratios meet WCAG standards
- Screen reader friendly error messages

---

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Dependencies

```json
{
  "react": "^19.2.0",
  "react-router-dom": "^7.1.3",
  "framer-motion": "^12.0.2",
  "lucide-react": "^0.468.0",
  "axios": "^1.7.9"
}
```

---

## Summary

The My Crops Marketplace frontend provides a complete **dual-interface system**:

✅ **Farmer Interface (MyCrops.js)**  
- Manage crop listings  
- Handle purchase requests  
- Real-time inventory tracking  

✅ **Seller Interface (CropMarketplace.js)**  
- Browse available crops  
- Request purchases  
- Track request status  

✅ **Modern UX**  
- Framer Motion animations  
- Responsive design  
- Real-time calculations  
- Status indicators  

✅ **Robust Error Handling**  
- API error messages  
- Validation checks  
- Loading states  

The system seamlessly connects farmers and buyers in a beautiful, user-friendly marketplace! 🌾
