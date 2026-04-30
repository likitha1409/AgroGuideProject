# 🚀 Frontend-Backend API Integration Guide

## ✅ COMPLETED - API Service Layer Connected to Django Backend

### 📦 What Was Created:

#### 1. **API Service (`src/services/api.js`)**
   - Complete service layer matching your Django backend
   - Axios instance with automatic token authentication
   - All CRUD operations for every feature

#### 2. **Updated Auth Context (`src/context/AuthContext.js`)**
   - Connected to Django Knox authentication
   - Token management (localStorage)
   - User state management

---

## 🔗 Backend API Endpoints (Django)

### Authentication
- `POST /api/login/` - Login with username/password
- `POST /api/logout/` - Logout current session
- `POST /api/logoutall/` - Logout all sessions

### Land Rentals
- `GET /api/lands/` - Get all available lands
- `GET /api/lands/{id}/` - Get specific land details
- `POST /api/requests/create/` - Create rental request (Farmer)
- `GET /api/my-land-requests/` - Get requests for my lands (Land Owner)
- `PATCH /api/requests/{id}/update-status/` - Update request status (Land Owner)
- `GET /api/my-sent-land-requests/` - Get my sent requests (Farmer)

### Machine Rentals
- `GET /api/machines/` - Get all available machines
- `POST /api/machine-requests/create/` - Create machine request (Farmer)
- `GET /api/my-machine-requests/` - Get requests for my machines (Machine Owner)
- `PATCH /api/machine-requests/{id}/update-status/` - Update status (Machine Owner)
- `GET /api/my-sent-machine-requests/` - Get my sent requests (Farmer)

### Marketplace (Seeds & Pesticides)
- `GET /api/products/` - Get all products
- `GET /api/my-products/` - Get my products (Seller)
- `POST /api/my-products/` - Create new product (Seller)
- `POST /api/orders/create/` - Create order (Farmer)
- `GET /api/my-sales/` - Get my sales (Seller)
- `PATCH /api/orders/{id}/update-status/` - Update order status (Seller)
- `GET /api/my-orders/` - Get my orders (Farmer)

### Crop Selling
- `GET /api/crops/` - Get all available crops
- `GET /api/my-crops/` - Get my crops (Farmer)
- `POST /api/my-crops/` - Create crop listing (Farmer)
- `POST /api/purchase-requests/create/` - Create purchase request (Buyer/Seller)
- `GET /api/my-crop-sales/` - Get purchase requests for my crops (Farmer)
- `PATCH /api/purchase-requests/{id}/update-status/` - Update status (Farmer)
- `GET /api/my-purchase-requests/` - Get my purchase requests (Buyer)

### AI Tools
- `POST /api/diagnose/` - Upload image for disease diagnosis
- `POST /api/crop-guide/` - Get crop recommendations (returns PDF)

---

## 💻 Frontend Service Usage Examples

### Authentication
```javascript
import { authService } from '../services/api';

// Login
const result = await authService.login('username', 'password');
if (result.token) {
  console.log('Logged in:', result.user);
}

// Logout
await authService.logout();

// Check if authenticated
if (authService.isAuthenticated()) {
  const user = authService.getCurrentUser();
}
```

### Land Rentals
```javascript
import { landService } from '../services/api';

// Get all lands
const lands = await landService.getAllLands();

// Create rental request
await landService.createRentalRequest({
  land: landId,
  area_requested: 5.5
});

// Update request status (Land Owner)
await landService.updateRequestStatus(requestId, 'approved');
```

### Machine Rentals
```javascript
import { machineService } from '../services/api';

// Get machines
const machines = await machineService.getAllMachines();

// Create machine request
await machineService.createMachineRequest({
  machine: machineId,
  days_requested: 3
});
```

### Marketplace
```javascript
import { marketplaceService } from '../services/api';

// Get all products
const products = await marketplaceService.getAllProducts();

// Create product (Seller)
await marketplaceService.createProduct({
  name: 'Tomato Seeds',
  description: 'Hybrid variety',
  price: 500,
  category: 'seeds'
});

// Create order (Farmer)
await marketplaceService.createOrder({
  product: productId,
  quantity: 10
});
```

### Crop Selling
```javascript
import { cropService } from '../services/api';

// Create crop listing
await cropService.createCrop({
  name: 'Rice',
  quantity_in_kg: 1000,
  price_per_kg: 25,
  description: 'Organic basmati rice'
});

// Create purchase request
await cropService.createPurchaseRequest({
  crop: cropId,
  quantity_requested: 100
});
```

### AI Tools
```javascript
import { aiService } from '../services/api';

// Disease diagnosis
const formData = new FormData();
formData.append('image', imageFile);
const result = await aiService.diagnosePlantDisease(imageFile);

// Crop guide (downloads PDF)
await aiService.getCropGuide({
  soil_type: 'black',
  nitrogen: 50,
  phosphorus: 30,
  potassium: 40,
  ph: 6.5
});
```

---

## 🎯 User Roles & Permissions

### Farmer
- Browse and request lands
- Request machines
- Order seeds/pesticides
- Sell crops
- Use AI tools (disease diagnosis, crop guide)

### Land Owner
- View land rental requests
- Approve/reject requests

### Machine Owner
- View machine rental requests
- Approve/reject requests

### Seller
- List products (seeds/pesticides)
- Manage orders
- Purchase crops from farmers

---

## ⚙️ Next Steps

### Install axios:
```bash
npm install axios --legacy-peer-deps
```

### Start Django Backend:
```bash
cd C:\m2234\AgroGuideProject\AgroGuideProject
python manage.py runserver
```

### Start React Frontend:
```bash
cd C:\m2234\AgroGuideProject\agroguide-frontend
npm start
```

---

## 🔐 Authentication Flow

1. User enters credentials on Login page
2. Frontend calls `authService.login(username, password)`
3. Django backend validates with Knox
4. Token + user data returned
5. Token stored in localStorage
6. All subsequent requests include token in headers
7. Backend validates token for protected routes

---

## ✅ What You Have Now

1. ✅ Complete API service layer
2. ✅ Authentication context connected
3. ✅ All CRUD operations for:
   - Land rentals
   - Machine rentals
   - Marketplace
   - Crop selling
   - AI tools
4. ✅ Ready for dashboard implementation

---

## 🚀 Ready to Build Dashboards!

You can now start building:
- Farmer Dashboard
- Land Owner Dashboard
- Machine Owner Dashboard
- Seller Dashboard

All API calls are ready to use!
