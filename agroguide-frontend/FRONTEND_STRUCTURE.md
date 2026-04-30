# AgroGuide Frontend - Complete Structure

## 🎯 Features by Role

### 👨‍🌾 FARMER (12 Features)
1. ✅ Browse Lands - `/farmer/browse-lands`
2. 🔨 My Land Requests - `/farmer/my-land-requests`
3. 🔨 Browse Machines - `/farmer/browse-machines`
4. 🔨 My Machine Requests - `/farmer/my-machine-requests`
5. 🔨 Browse Products (Marketplace) - `/farmer/marketplace`
6. 🔨 My Orders - `/farmer/my-orders`
7. 🔨 My Crops - `/farmer/my-crops`
8. 🔨 Add New Crop - `/farmer/add-crop`
9. 🔨 Crop Purchase Requests - `/farmer/crop-requests`
10. 🔨 AI Disease Diagnosis - `/farmer/disease-diagnosis`
11. 🔨 AI Crop Guide - `/farmer/crop-guide`
12. 🔨 Dashboard - `/farmer/dashboard`

### 🏞️ LAND OWNER (3 Features)
1. 🔨 My Lands - `/land-owner/my-lands`
2. 🔨 Add New Land - `/land-owner/add-land`
3. 🔨 Rental Requests - `/land-owner/requests`

### 🚜 MACHINE OWNER (3 Features)
1. 🔨 My Machines - `/machine-owner/my-machines`
2. 🔨 Add New Machine - `/machine-owner/add-machine`
3. 🔨 Rental Requests - `/machine-owner/requests`

### 🏪 SELLER (5 Features)
1. 🔨 My Products - `/seller/my-products`
2. 🔨 Add New Product - `/seller/add-product`
3. 🔨 My Sales/Orders - `/seller/my-sales`
4. 🔨 Browse Crops - `/seller/browse-crops`
5. 🔨 My Purchase Requests - `/seller/my-purchase-requests`

## 📂 File Structure

```
src/components/
├── features/
│   ├── farmer/
│   │   ├── BrowseLands.js ✅
│   │   ├── MyLandRequests.js
│   │   ├── BrowseMachines.js
│   │   ├── MyMachineRequests.js
│   │   ├── Marketplace.js
│   │   ├── MyOrders.js
│   │   ├── MyCrops.js
│   │   ├── AddCrop.js
│   │   └── CropRequests.js
│   ├── landowner/
│   │   ├── MyLands.js
│   │   ├── AddLand.js
│   │   └── RentalRequests.js
│   ├── machineowner/
│   │   ├── MyMachines.js
│   │   ├── AddMachine.js
│   │   └── MachineRequests.js
│   ├── seller/
│   │   ├── MyProducts.js
│   │   ├── AddProduct.js
│   │   ├── MySales.js
│   │   ├── BrowseCrops.js
│   │   └── MyPurchaseRequests.js
│   └── ai/
│       ├── DiseaseDiagnosis.js
│       └── CropGuide.js
└── dashboards/
    ├── FarmerDashboard.js ✅
    ├── LandOwnerDashboard.js
    ├── MachineOwnerDashboard.js
    └── SellerDashboard.js
```

## 🔌 Backend API Endpoints Used

### Authentication
- POST `/api/register/` ✅
- POST `/api/login/` ✅
- POST `/api/logout/` ✅

### Land Rentals
- GET `/api/lands/` ✅
- POST `/api/requests/create/` ✅
- GET `/api/my-land-requests/` (Land Owner)
- GET `/api/my-sent-land-requests/` (Farmer)
- PATCH `/api/requests/<id>/update-status/` (Land Owner)

### Machine Rentals
- GET `/api/machines/`
- POST `/api/machine-requests/create/`
- GET `/api/my-machine-requests/` (Machine Owner)
- GET `/api/my-sent-machine-requests/` (Farmer)
- PATCH `/api/machine-requests/<id>/update-status/` (Machine Owner)

### Marketplace
- GET `/api/products/`
- POST `/api/my-products/` (Seller - Create)
- GET `/api/my-products/` (Seller - List)
- POST `/api/orders/create/` (Farmer)
- GET `/api/my-orders/` (Farmer)
- GET `/api/my-sales/` (Seller)
- PATCH `/api/orders/<id>/update-status/` (Seller)

### Crop Selling
- POST `/api/my-crops/` (Farmer - Create)
- GET `/api/my-crops/` (Farmer - List)
- GET `/api/crops/` (Seller - Browse)
- POST `/api/purchase-requests/create/` (Seller)
- GET `/api/my-crop-sales/` (Farmer)
- GET `/api/my-purchase-requests/` (Seller)
- PATCH `/api/purchase-requests/<id>/update-status/` (Farmer)

### AI Tools
- POST `/api/diagnose/` (Upload image)
- POST `/api/crop-guide/` (Get PDF guide)

## ✅ Status Legend
- ✅ Completed
- 🔨 To be built
- 🚧 In progress
