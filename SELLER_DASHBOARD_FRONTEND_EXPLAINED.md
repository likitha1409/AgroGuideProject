# Seller Dashboard Frontend - Complete Guide

## 📋 Table of Contents
1. [Overview](#overview)
2. [Components Architecture](#components-architecture)
3. [MyProducts Component](#myproducts-component)
4. [PendingProducts Component](#pendingproducts-component)
5. [Orders Component](#orders-component)
6. [SellerDashboard Component](#sellerdashboard-component)
7. [API Integration](#api-integration)
8. [Features & Functionality](#features--functionality)
9. [UI/UX Design Patterns](#uiux-design-patterns)

---

## 🎯 Overview

The Seller Dashboard frontend provides a comprehensive interface for sellers to manage their Seeds & Pesticides marketplace operations. Built with React, Framer Motion, and TailwindCSS, it offers a modern, animated, and user-friendly experience.

### Key Features
- ✅ **Product Management** - Add, edit, delete, and view products
- ✅ **Status Tracking** - Real-time status badges (pending/approved/rejected)
- ✅ **Order Management** - Track and update order fulfillment
- ✅ **Approval Workflow** - Monitor products pending admin approval
- ✅ **Responsive Design** - Mobile-first responsive layouts
- ✅ **Animations** - Smooth transitions with Framer Motion
- ✅ **Error Handling** - Comprehensive error/success feedback

### Technology Stack
- **React 19.2.0** - UI framework
- **Framer Motion 12.0.2** - Animation library
- **Lucide React 0.468.0** - Icon library
- **TailwindCSS 3.4.1** - Utility-first CSS
- **Axios** - HTTP client

---

## 🏗️ Components Architecture

```
SellerDashboard.js (Main Container)
├── MyProducts.js (Product Management)
├── PendingProducts.js (Approval Monitoring)
└── Orders.js (Order Management)
```

### File Structure
```
src/components/features/seller/
├── SellerDashboard.js      # Main navigation hub
├── MyProducts.js            # Product CRUD operations
├── PendingProducts.js       # Pending products view
└── Orders.js                # Order management
```

---

## 📦 MyProducts Component

**Location:** `src/components/features/seller/MyProducts.js`

### Purpose
Complete product inventory management with full CRUD operations.

### State Management
```javascript
const [products, setProducts] = useState([]);           // All products
const [loading, setLoading] = useState(true);           // Loading state
const [error, setError] = useState('');                 // Error messages
const [success, setSuccess] = useState('');             // Success messages
const [showAddForm, setShowAddForm] = useState(false);  // Add modal visibility
const [showEditForm, setShowEditForm] = useState(false);// Edit modal visibility
const [showDetailsModal, setShowDetailsModal] = useState(false); // Details modal
const [showDeleteConfirm, setShowDeleteConfirm] = useState(false); // Delete confirm
const [selectedProduct, setSelectedProduct] = useState(null); // Current product
const [formData, setFormData] = useState({...});        // Form data
```

### Key Features

#### 1. **Product Grid Display**
- Responsive grid layout (1-3 columns)
- Product cards with gradient status indicators
- Category badges (Seeds/Pesticides)
- Status badges (Pending/Approved/Rejected)
- Action buttons (View/Edit/Delete)

#### 2. **Add Product Modal**
```javascript
// Form fields:
- name: Product name
- description: Product description
- price: Price per unit (₹)
- quantity: Available stock
- category: seeds/pesticide
- contact_mobile: Contact number
```

**Validation:**
- All fields required
- Price and quantity must be positive numbers
- Contact mobile format validation

**Note:** New products default to "pending" status awaiting admin approval.

#### 3. **Edit Product Modal**
- Pre-populated form with existing product data
- Same validation as Add form
- Updates product via PATCH request
- Real-time status badge updates

#### 4. **Product Details Modal**
- Read-only view of all product information
- Formatted display with icons
- Status indicator
- Created/Updated timestamps

#### 5. **Delete Confirmation Dialog**
- Two-step confirmation process
- Prevents accidental deletions
- Shows product name for verification
- Smooth exit animations

### API Endpoints Used
```javascript
GET    /api/my-products/          // Fetch all seller products
POST   /api/my-products/          // Create new product
PUT    /api/my-products/{id}/     // Update product
DELETE /api/my-products/{id}/     // Delete product
```

### Status Badge System
```javascript
const getStatusBadge = (status) => {
  pending:  Yellow border, clock icon
  approved: Green border, check icon
  rejected: Red border, X icon
}
```

### Example Usage Flow
1. Seller clicks "Add Product"
2. Fills form (name, description, price, quantity, category, contact)
3. Submits → Product created with "pending" status
4. Admin reviews and approves/rejects
5. Status updates appear in real-time
6. Seller can edit approved products or delete rejected ones

---

## ⏳ PendingProducts Component

**Location:** `src/components/features/seller/PendingProducts.js`

### Purpose
Monitor products awaiting admin approval with detailed status information.

### State Management
```javascript
const [products, setProducts] = useState([]);     // Pending products
const [loading, setLoading] = useState(true);     // Loading state
const [error, setError] = useState('');           // Error messages
const [success, setSuccess] = useState('');       // Success messages
```

### Key Features

#### 1. **Pending Products List**
- Card-based layout for each pending product
- Yellow border highlighting pending status
- Comprehensive product information display
- Automatic refresh capability

#### 2. **Information Display**
Each product card shows:
- **Product Name** with category badge
- **Description** - Full product description
- **Price** - ₹ with currency icon
- **Quantity** - Available units
- **Contact Mobile** - Seller contact
- **Submission Date** - When product was submitted

#### 3. **Status Notification**
Yellow alert box with message:
> "Awaiting Review: Your product is pending admin approval. You'll be notified once it's reviewed."

#### 4. **Empty State**
When no pending products:
- Clock icon (16x16)
- "No pending products" message
- "All your products have been reviewed" subtitle

### API Endpoint Used
```javascript
GET /api/pending-products/  // Fetch products with status='pending'
```

### UI Elements
- **Header:** "Pending Products" with clock icon
- **Refresh Button:** Manual refresh with spinning icon animation
- **Product Cards:** White background, yellow border, shadow effects
- **Grid Layout:** 4 columns for product details (Price, Quantity, Contact, Date)

### Example Usage Flow
1. Seller adds new product via MyProducts
2. Product appears in PendingProducts with "pending" status
3. Seller monitors approval progress
4. Once admin approves/rejects, product disappears from this list
5. Seller receives notification (future enhancement)

---

## 🛒 Orders Component

**Location:** `src/components/features/seller/Orders.js`

### Purpose
Manage incoming orders from farmers with order fulfillment tracking.

### State Management
```javascript
const [orders, setOrders] = useState([]);              // All orders
const [loading, setLoading] = useState(true);          // Loading state
const [error, setError] = useState('');                // Error messages
const [success, setSuccess] = useState('');            // Success messages
const [updatingOrder, setUpdatingOrder] = useState(null); // Order being updated
```

### Key Features

#### 1. **Statistics Dashboard**
Three animated stat cards showing:

**Total Orders Card** (Purple gradient)
- Total number of orders received
- Shopping cart icon

**Total Revenue Card** (Green gradient)
- Sum of all non-cancelled orders
- Trending up icon
- Currency formatted (₹)

**Pending Orders Card** (Yellow gradient)
- Count of orders awaiting shipment
- Clock icon

#### 2. **Order Cards**
Each order displays:
- **Order Number** - Unique order ID
- **Status Badge** - Current fulfillment status
- **Date Placed** - Full date with month name
- **Product Name** - Item ordered
- **Customer Name** - Farmer's username
- **Quantity** - Units ordered
- **Total Amount** - ₹ calculated total

#### 3. **Order Status Workflow**

```
pending → shipped → delivered
   ↓         ↓
cancelled  (end state)
```

**Status Transitions:**

**Pending Orders:**
- "Mark as Shipped" button (blue) → Updates to 'shipped'
- "Cancel Order" button (red) → Updates to 'cancelled'

**Shipped Orders:**
- "Mark as Delivered" button (green) → Updates to 'delivered'

**Delivered/Cancelled Orders:**
- Display completion message (read-only)
- No action buttons

#### 4. **Status Badge Variants**
```javascript
pending:   Yellow badge with clock icon
shipped:   Blue badge with truck icon
delivered: Green badge with checkmark icon
cancelled: Red badge with X icon
```

### API Endpoints Used
```javascript
GET   /api/my-sales/                    // Fetch seller's orders
PATCH /api/orders/{id}/update-status/   // Update order status
```

### Update Status Request
```javascript
{
  "status": "shipped" | "delivered" | "cancelled"
}
```

### Example Usage Flow
1. Farmer places order for approved product
2. Order appears in seller's Orders list with "pending" status
3. Seller reviews order details
4. Clicks "Mark as Shipped" → Status updates to 'shipped'
5. After delivery, clicks "Mark as Delivered" → Status updates to 'delivered'
6. Order completed ✅

**Alternative Flow:**
- If unable to fulfill: Click "Cancel Order" → Status updates to 'cancelled'

---

## 🎛️ SellerDashboard Component

**Location:** `src/components/features/seller/SellerDashboard.js`

### Purpose
Main navigation hub for all seller operations.

### Menu Structure
```javascript
const menuItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'crop-marketplace', label: 'Crop Marketplace', icon: Sprout },
  { id: 'my-products', label: 'My Products', icon: Package },
  { id: 'pending-products', label: 'Pending Products', icon: Clock },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'add-product', label: 'Add Product', icon: Plus }
];
```

### Features

#### 1. **Tab Navigation**
- Vertical menu on left (desktop)
- Horizontal scroll menu (mobile)
- Active tab highlighting
- Smooth transitions

#### 2. **Content Rendering**
```javascript
{activeTab === 'my-products' && <MyProducts />}
{activeTab === 'pending-products' && <PendingProducts />}
{activeTab === 'orders' && <Orders />}
{activeTab === 'overview' && <OverviewSection />}
{activeTab === 'add-product' && <MyProducts showAddFormProp={true} />}
```

#### 3. **Overview Section (Placeholder)**
Currently displays welcome message with stats cards:
- Total Products
- Active Orders
- Total Revenue
- Pending Approvals

*Note: Connect to real API endpoints for live stats*

---

## 🔌 API Integration

### Base Configuration
**File:** `src/services/api.js`

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor adds auth token to all requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export default api;
```

### Endpoints Summary

| Method | Endpoint | Component | Purpose |
|--------|----------|-----------|---------|
| GET | `/api/my-products/` | MyProducts | Fetch seller's products |
| POST | `/api/my-products/` | MyProducts | Create new product |
| PUT | `/api/my-products/{id}/` | MyProducts | Update product |
| DELETE | `/api/my-products/{id}/` | MyProducts | Delete product |
| GET | `/api/pending-products/` | PendingProducts | Fetch pending products |
| GET | `/api/my-sales/` | Orders | Fetch seller's orders |
| PATCH | `/api/orders/{id}/update-status/` | Orders | Update order status |

### Request/Response Examples

**Create Product (POST /api/my-products/)**
```json
Request:
{
  "name": "Organic Wheat Seeds",
  "description": "High-quality wheat seeds suitable for all soil types",
  "price": "500.00",
  "quantity": 100,
  "category": "seeds",
  "contact_mobile": "+919876543210"
}

Response:
{
  "id": 15,
  "name": "Organic Wheat Seeds",
  "description": "High-quality wheat seeds suitable for all soil types",
  "price": "500.00",
  "quantity": 100,
  "category": "seeds",
  "status": "pending",
  "contact_mobile": "+919876543210",
  "seller": 5,
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
```

**Update Order Status (PATCH /api/orders/{id}/update-status/)**
```json
Request:
{
  "status": "shipped"
}

Response:
{
  "id": 23,
  "product": 15,
  "farmer": 8,
  "quantity": 10,
  "total_price": "5000.00",
  "status": "shipped",
  "created_at": "2024-01-15T12:00:00Z",
  "updated_at": "2024-01-15T14:30:00Z"
}
```

---

## ✨ Features & Functionality

### 1. **Full CRUD Operations**
- ✅ **Create** - Add new products with comprehensive forms
- ✅ **Read** - View product lists and detailed information
- ✅ **Update** - Edit product details with pre-populated forms
- ✅ **Delete** - Remove products with confirmation dialogs

### 2. **Status Management**
- **Product Status:** pending → approved/rejected (admin-controlled)
- **Order Status:** pending → shipped → delivered (seller-controlled)
- Real-time badge updates
- Color-coded visual indicators

### 3. **Modal System**
All modals use consistent patterns:
- Backdrop blur effect
- Slide-in animations (AnimatePresence)
- Click-outside to close
- Escape key support
- Form validation

### 4. **Error Handling**
```javascript
try {
  // API call
} catch (err) {
  setError(err.response?.data?.detail || 'Operation failed');
}
```
- User-friendly error messages
- Automatic error dismissal
- Network error handling
- Validation error display

### 5. **Loading States**
- Spinner animations during data fetching
- Disabled buttons during submissions
- Loading text indicators
- Skeleton screens (future enhancement)

### 6. **Responsive Design**
- **Mobile:** Single column layouts, stacked cards
- **Tablet:** 2-column grids, horizontal scrolling
- **Desktop:** 3-4 column grids, full navigation

### 7. **Animations**
All using Framer Motion:
- **Page Transitions:** Fade in with slide up
- **Modal Entry/Exit:** Scale and opacity animations
- **Button Hover:** Scale 1.05
- **Button Tap:** Scale 0.95
- **Alert Animations:** Slide down from top

---

## 🎨 UI/UX Design Patterns

### Color Scheme

**Status Colors:**
```css
Pending:  Yellow (#EAB308) - bg-yellow-100, text-yellow-800, border-yellow-300
Approved: Green (#16A34A)  - bg-green-100, text-green-800, border-green-300
Rejected: Red (#DC2626)    - bg-red-100, text-red-800, border-red-300
Shipped:  Blue (#2563EB)   - bg-blue-100, text-blue-800, border-blue-300
```

**Primary Colors:**
```css
Purple:  #9333EA - Main accent (Orders)
Green:   #16A34A - Success, Revenue
Yellow:  #EAB308 - Pending, Warnings
Red:     #DC2626 - Errors, Delete
```

### Icon Usage
All icons from **Lucide React**:
- `Package` - Products
- `ShoppingCart` - Orders
- `Clock` - Pending status
- `CheckCircle` - Approved/Success
- `XCircle` - Rejected/Cancelled
- `Truck` - Shipped
- `DollarSign` - Price/Revenue
- `User` - Customer
- `Tag` - Category
- `RefreshCw` - Reload

### Typography
```css
Headings:     text-3xl font-bold (48px)
Subheadings:  text-xl font-bold (24px)
Body:         text-base (16px)
Small Text:   text-sm (14px)
Tiny Text:    text-xs (12px)
```

### Spacing
```css
Component Gap: space-y-6 (1.5rem)
Card Padding:  p-6 (1.5rem)
Grid Gap:      gap-4 (1rem)
Button Gap:    gap-2 (0.5rem)
```

### Shadows & Borders
```css
Card Shadow:    shadow-lg
Card Border:    border border-gray-200
Modal Shadow:   shadow-2xl
Status Border:  border-2 (for emphasis)
```

### Animation Variants

**Card Entry:**
```javascript
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
```

**Modal Entry:**
```javascript
initial={{ opacity: 0, scale: 0.9 }}
animate={{ opacity: 1, scale: 1 }}
exit={{ opacity: 0, scale: 0.9 }}
```

**Button Interaction:**
```javascript
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

---

## 🚀 Getting Started

### Prerequisites
```bash
# Ensure backend is running
cd AgroGuideProject
python manage.py runserver

# Navigate to frontend
cd agroguide-frontend
```

### Install Dependencies
```bash
npm install
# or
yarn install
```

### Run Development Server
```bash
npm start
# or
yarn start
```

### Access Seller Dashboard
1. Login as seller account
2. Navigate to `/seller-dashboard`
3. Components render based on `activeTab` state

---

## 🔄 Future Enhancements

### Planned Features
1. **Real-time Notifications**
   - WebSocket integration for instant updates
   - Browser notifications for new orders
   - Toast notifications for status changes

2. **Analytics Dashboard**
   - Sales charts (daily/weekly/monthly)
   - Product performance metrics
   - Revenue trends
   - Customer insights

3. **Bulk Operations**
   - Bulk product upload (CSV)
   - Bulk status updates
   - Batch delete

4. **Advanced Filters**
   - Filter by category
   - Filter by status
   - Date range filters
   - Price range filters

5. **Export Functionality**
   - Export orders to CSV/PDF
   - Download sales reports
   - Invoice generation

6. **Image Upload**
   - Product image upload
   - Multiple images per product
   - Image preview and cropping

7. **Search & Sort**
   - Search products by name
   - Sort by price/date/quantity
   - Advanced search filters

---

## 📝 Component Usage Examples

### Using MyProducts Component
```javascript
import MyProducts from './components/features/seller/MyProducts';

function SellerDashboard() {
  return (
    <div>
      <MyProducts />
    </div>
  );
}
```

### Using Orders Component with Props
```javascript
import Orders from './components/features/seller/Orders';

function SellerDashboard() {
  return (
    <div>
      <Orders />
    </div>
  );
}
```

---

## 🐛 Troubleshooting

### Common Issues

**1. Products not loading**
- Check backend server is running
- Verify authentication token in localStorage
- Check network tab for API errors
- Ensure user has 'seller' role

**2. Status not updating**
- Verify admin has approved product
- Check API endpoint permissions
- Refresh page to reload data
- Check console for errors

**3. Modal not closing**
- Ensure AnimatePresence wraps modal
- Check state management
- Verify exit animations

**4. Images not displaying** (Future feature)
- Currently no image support
- Will be added in future updates

---

## 📚 Related Documentation
- [SELLER_DASHBOARD_BACKEND_EXPLAINED.md](./SELLER_DASHBOARD_BACKEND_EXPLAINED.md) - Backend API details
- [MY_CROPS_FRONTEND_EXPLAINED.md](./MY_CROPS_FRONTEND_EXPLAINED.md) - Similar component patterns
- [API_INTEGRATION_GUIDE.md](./agroguide-frontend/API_INTEGRATION_GUIDE.md) - API integration guide

---

## 🎯 Summary

The Seller Dashboard frontend provides a complete, production-ready interface for managing Seeds & Pesticides marketplace operations. With comprehensive CRUD operations, real-time status tracking, order management, and modern animations, it delivers an exceptional user experience for sellers while maintaining code quality and maintainability.

**Key Achievements:**
✅ Full CRUD product management  
✅ Real-time order tracking  
✅ Admin approval workflow monitoring  
✅ Responsive design across all devices  
✅ Smooth animations and transitions  
✅ Comprehensive error handling  
✅ Clean, maintainable code structure  

The implementation follows React best practices, uses modern hooks, and provides a solid foundation for future enhancements.
