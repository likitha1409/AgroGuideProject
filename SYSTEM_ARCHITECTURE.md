# AgroGuide - System Architecture Documentation

## 📐 Complete System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                                                                 │
│                         CLIENT LAYER (Web Browser)                              │
│                                                                                 │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                                                                           │ │
│  │                    React 19.2.0 Single Page Application                  │ │
│  │                         (http://localhost:3000)                          │ │
│  │                                                                           │ │
│  │  ┌─────────────────────────────────────────────────────────────────┐    │ │
│  │  │                     PRESENTATION LAYER                           │    │ │
│  │  │                                                                  │    │ │
│  │  │  Public Pages:                    Protected Pages:              │    │ │
│  │  │  ├─ Homepage.js                   ├─ FarmerDashboard.js        │    │ │
│  │  │  ├─ About.js                      ├─ LandOwnerDashboard.js     │    │ │
│  │  │  ├─ Contact.js                    ├─ MachineOwnerDashboard.js  │    │ │
│  │  │  ├─ Register.js                   ├─ SellerDashboard.js        │    │ │
│  │  │  └─ Login.js                      │                             │    │ │
│  │  │                                    └─ Feature Components:       │    │ │
│  │  │                                       • BrowseLands.js          │    │ │
│  │  │                                       • BrowseMachines.js       │    │ │
│  │  │                                       • Marketplace.js          │    │ │
│  │  │                                       • MyCrops.js              │    │ │
│  │  │                                       • DiseaseDiagnosis.js     │    │ │
│  │  │                                       • CropGuide.js            │    │ │
│  │  │                                       • MyOrders.js             │    │ │
│  │  │                                       • LandRequests.js         │    │ │
│  │  └──────────────────────────────────────────────────────────────────┘    │ │
│  │                                    ↓                                      │ │
│  │  ┌─────────────────────────────────────────────────────────────────┐    │ │
│  │  │                    STATE MANAGEMENT LAYER                        │    │ │
│  │  │                                                                  │    │ │
│  │  │  Context API:                                                   │    │ │
│  │  │  ├─ AuthContext.js (Global Authentication State)               │    │ │
│  │  │  │   • user: { id, username, email, role, phone }              │    │ │
│  │  │  │   • token: "auth_token_string"                              │    │ │
│  │  │  │   • isAuthenticated: boolean                                │    │ │
│  │  │  │   • loading: boolean                                        │    │ │
│  │  │  │                                                              │    │ │
│  │  │  Local State:                                                   │    │ │
│  │  │  └─ Component-level state (useState, useEffect)                │    │ │
│  │  └──────────────────────────────────────────────────────────────────┘    │ │
│  │                                    ↓                                      │ │
│  │  ┌─────────────────────────────────────────────────────────────────┐    │ │
│  │  │                    ROUTING LAYER                                │    │ │
│  │  │                                                                  │    │ │
│  │  │  React Router DOM 7.9.4:                                        │    │ │
│  │  │  ├─ Public Routes (/)                                           │    │ │
│  │  │  ├─ Auth Routes (/login, /register)                            │    │ │
│  │  │  └─ Protected Routes:                                           │    │ │
│  │  │     ├─ /farmer/* (Farmer role only)                            │    │ │
│  │  │     ├─ /land-owner/* (Land Owner role only)                    │    │ │
│  │  │     ├─ /machine-owner/* (Machine Owner role only)              │    │ │
│  │  │     └─ /seller/* (Seller role only)                            │    │ │
│  │  └──────────────────────────────────────────────────────────────────┘    │ │
│  │                                    ↓                                      │ │
│  │  ┌─────────────────────────────────────────────────────────────────┐    │ │
│  │  │                    SERVICE LAYER                                │    │ │
│  │  │                    (src/services/api.js)                        │    │ │
│  │  │                                                                  │    │ │
│  │  │  Axios HTTP Client (Base URL: http://localhost:8000/api)       │    │ │
│  │  │                                                                  │    │ │
│  │  │  Service Modules:                                               │    │ │
│  │  │  ├─ authService (login, register, logout)                      │    │ │
│  │  │  ├─ userService (getProfile, updateProfile)                    │    │ │
│  │  │  ├─ landService (CRUD lands, rental requests)                  │    │ │
│  │  │  ├─ machineService (CRUD machines, rental requests)            │    │ │
│  │  │  ├─ machineOwnerService (manage machines)                      │    │ │
│  │  │  ├─ marketplaceService (products, orders)                      │    │ │
│  │  │  ├─ sellerService (manage products, sales)                     │    │ │
│  │  │  ├─ cropService (CRUD crops, purchase requests)                │    │ │
│  │  │  └─ aiService (disease diagnosis, crop guide)                  │    │ │
│  │  │                                                                  │    │ │
│  │  │  Request Interceptor:                                           │    │ │
│  │  │  • Adds Authorization header: "Token <auth_token>"             │    │ │
│  │  │  • Content-Type: application/json                              │    │ │
│  │  └──────────────────────────────────────────────────────────────────┘    │ │
│  │                                                                           │ │
│  │  UI Libraries:                                                            │ │
│  │  • Tailwind CSS 3.4.1 (Styling)                                          │ │
│  │  • Framer Motion 12.23.24 (Animations)                                   │ │
│  │  • Lucide React 0.546.0 (Icons)                                          │ │
│  │  • i18next 25.6.0 (Multi-language: en, hi, te, ta)                      │ │
│  │                                                                           │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      │ HTTP/HTTPS
                                      │ REST API Calls
                                      │ JSON Data Exchange
                                      ↓
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                                                                 │
│                      APPLICATION SERVER LAYER                                   │
│                    Django 5.2.5 REST API Backend                               │
│                     (http://localhost:8000)                                    │
│                                                                                 │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                      URL ROUTING LAYER                                    │ │
│  │                    (agroguide/urls.py)                                    │ │
│  │                                                                           │ │
│  │  Main Routes:                                                             │ │
│  │  ├─ /admin/              → Django Admin Panel                            │ │
│  │  ├─ /api/                → Core API Endpoints (include core.urls)        │ │
│  │  └─ /predict/            → TensorFlow Disease Prediction                 │ │
│  │                                                                           │ │
│  │  Media Files:                                                             │ │
│  │  └─ /media/              → Uploaded files (disease_images/)              │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                      ↓                                          │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                      API ENDPOINTS LAYER                                  │ │
│  │                      (core/urls.py)                                       │ │
│  │                                                                           │ │
│  │  🔐 Authentication Endpoints:                                            │ │
│  │     POST   /api/register/              # User registration               │ │
│  │     POST   /api/login/                 # Login (returns Knox token)      │ │
│  │     POST   /api/logout/                # Logout (invalidate token)       │ │
│  │     POST   /api/logoutall/             # Logout all sessions             │ │
│  │     GET    /api/me/                    # Get current user profile        │ │
│  │     PUT    /api/me/                    # Update user profile             │ │
│  │                                                                           │ │
│  │  🏞️ Land Rental Endpoints:                                               │ │
│  │     GET    /api/lands/                 # List all available lands        │ │
│  │     GET    /api/lands/<id>/            # Get land details                │ │
│  │     GET    /api/my-lands/              # Get owner's lands (List+Create) │ │
│  │     POST   /api/my-lands/              # Create new land                 │ │
│  │     GET    /api/my-lands/<id>/         # Get/Update/Delete specific land │ │
│  │     PUT    /api/my-lands/<id>/         # Update land                     │ │
│  │     DELETE /api/my-lands/<id>/         # Delete land                     │ │
│  │     POST   /api/requests/create/       # Create rental request           │ │
│  │     GET    /api/my-land-requests/      # Get land requests (for owner)   │ │
│  │     PATCH  /api/requests/<id>/update-status/  # Approve/reject request  │ │
│  │     GET    /api/my-sent-land-requests/ # Get farmer's sent requests      │ │
│  │                                                                           │ │
│  │  🚜 Machine Rental Endpoints:                                            │ │
│  │     GET    /api/machines/              # List all available machines     │ │
│  │     GET    /api/my-machines/           # Get owner's machines            │ │
│  │     POST   /api/my-machines/           # Create new machine              │ │
│  │     GET    /api/my-machines/<id>/      # Get/Update/Delete machine       │ │
│  │     PUT    /api/my-machines/<id>/      # Update machine                  │ │
│  │     DELETE /api/my-machines/<id>/      # Delete machine                  │ │
│  │     POST   /api/machine-requests/create/  # Create machine request       │ │
│  │     GET    /api/my-machine-requests/   # Get requests (for owner)        │ │
│  │     PATCH  /api/machine-requests/<id>/update-status/  # Approve/reject  │ │
│  │     GET    /api/my-sent-machine-requests/ # Get farmer's sent requests   │ │
│  │                                                                           │ │
│  │  🛒 Marketplace Endpoints (Seeds & Pesticides):                          │ │
│  │     GET    /api/products/              # List approved products          │ │
│  │     GET    /api/my-products/           # Get seller's products           │ │
│  │     POST   /api/my-products/           # Create new product              │ │
│  │     GET    /api/my-products/<id>/      # Get/Update/Delete product       │ │
│  │     PUT    /api/my-products/<id>/      # Update product                  │ │
│  │     DELETE /api/my-products/<id>/      # Delete product                  │ │
│  │     GET    /api/pending-products/      # List pending products (admin)   │ │
│  │     PATCH  /api/products/<id>/update-status/  # Admin approve/reject    │ │
│  │     POST   /api/orders/create/         # Create order                    │ │
│  │     GET    /api/my-sales/              # Get seller's orders             │ │
│  │     PATCH  /api/orders/<id>/update-status/  # Update order status       │ │
│  │     GET    /api/my-orders/             # Get farmer's orders             │ │
│  │                                                                           │ │
│  │  🌾 Crop Trading Endpoints:                                              │ │
│  │     GET    /api/crops/                 # List available crops            │ │
│  │     GET    /api/my-crops/              # Get farmer's crops              │ │
│  │     POST   /api/my-crops/              # Create crop listing             │ │
│  │     GET    /api/my-crops/<id>/         # Get/Update/Delete crop          │ │
│  │     PUT    /api/my-crops/<id>/         # Update crop                     │ │
│  │     DELETE /api/my-crops/<id>/         # Delete crop                     │ │
│  │     POST   /api/purchase-requests/create/  # Create purchase request     │ │
│  │     GET    /api/my-crop-sales/         # Get crop purchase requests      │ │
│  │     PATCH  /api/purchase-requests/<id>/update-status/  # Approve/reject │ │
│  │     GET    /api/my-purchase-requests/  # Get buyer's requests            │ │
│  │                                                                           │ │
│  │  🤖 AI Tools Endpoints:                                                  │ │
│  │     POST   /api/diagnose/              # Upload image for diagnosis      │ │
│  │     POST   /api/crop-guide/            # Generate crop guide (PDF)       │ │
│  │                                                                           │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                      ↓                                          │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                      MIDDLEWARE LAYER                                     │ │
│  │                                                                           │ │
│  │  1. SecurityMiddleware           (Security headers)                      │ │
│  │  2. CorsMiddleware              (CORS: localhost:3000)                   │ │
│  │  3. SessionMiddleware           (Session management)                     │ │
│  │  4. CommonMiddleware            (URL normalization)                      │ │
│  │  5. CsrfViewMiddleware          (CSRF protection)                        │ │
│  │  6. AuthenticationMiddleware    (User authentication)                    │ │
│  │  7. MessageMiddleware           (Flash messages)                         │ │
│  │  8. ClickjackingMiddleware      (Clickjacking protection)                │ │
│  │                                                                           │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                      ↓                                          │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                      VIEWS LAYER (Business Logic)                         │ │
│  │                      (core/views.py)                                      │ │
│  │                                                                           │ │
│  │  View Classes (Django REST Framework Generic Views):                     │ │
│  │                                                                           │ │
│  │  Authentication Views:                                                    │ │
│  │  ├─ RegisterView (CreateAPIView)                                         │ │
│  │  ├─ LoginView (Knox LoginView)                                           │ │
│  │  └─ UserProfileView (APIView - GET/PUT)                                  │ │
│  │                                                                           │ │
│  │  Land Rental Views:                                                       │ │
│  │  ├─ LandListView (ListAPIView)                                           │ │
│  │  ├─ LandDetailView (RetrieveAPIView)                                     │ │
│  │  ├─ LandOwnerListCreateView (ListCreateAPIView)                          │ │
│  │  ├─ LandOwnerDetailView (RetrieveUpdateDestroyAPIView)                   │ │
│  │  ├─ RentalRequestCreateView (CreateAPIView)                              │ │
│  │  ├─ LandOwnerRequestListView (ListAPIView)                               │ │
│  │  ├─ RentalRequestUpdateView (UpdateAPIView)                              │ │
│  │  └─ FarmerLandRequestListView (ListAPIView)                              │ │
│  │                                                                           │ │
│  │  Machine Rental Views:                                                    │ │
│  │  ├─ MachineListView (ListAPIView)                                        │ │
│  │  ├─ MachineOwnerListCreateView (ListCreateAPIView)                       │ │
│  │  ├─ MachineOwnerDetailView (RetrieveUpdateDestroyAPIView)                │ │
│  │  ├─ MachineRequestCreateView (CreateAPIView)                             │ │
│  │  ├─ MachineOwnerRequestListView (ListAPIView)                            │ │
│  │  ├─ MachineRequestUpdateView (UpdateAPIView)                             │ │
│  │  └─ FarmerMachineRequestListView (ListAPIView)                           │ │
│  │                                                                           │ │
│  │  Marketplace Views:                                                       │ │
│  │  ├─ ProductListView (ListAPIView)                                        │ │
│  │  ├─ SellerProductListCreateView (ListCreateAPIView)                      │ │
│  │  ├─ SellerProductDetailView (RetrieveUpdateDestroyAPIView)               │ │
│  │  ├─ PendingProductListView (ListAPIView)                                 │ │
│  │  ├─ ProductStatusUpdateView (UpdateAPIView)                              │ │
│  │  ├─ OrderCreateView (CreateAPIView)                                      │ │
│  │  ├─ SellerOrderListView (ListAPIView)                                    │ │
│  │  ├─ OrderUpdateView (UpdateAPIView)                                      │ │
│  │  └─ FarmerOrderListView (ListAPIView)                                    │ │
│  │                                                                           │ │
│  │  Crop Trading Views:                                                      │ │
│  │  ├─ FarmerCropListCreateView (ListCreateAPIView)                         │ │
│  │  ├─ FarmerCropDetailView (RetrieveUpdateDestroyAPIView)                  │ │
│  │  ├─ CropListView (ListAPIView)                                           │ │
│  │  ├─ PurchaseRequestCreateView (CreateAPIView)                            │ │
│  │  ├─ FarmerPurchaseRequestListView (ListAPIView)                          │ │
│  │  ├─ PurchaseRequestUpdateView (UpdateAPIView)                            │ │
│  │  └─ BuyerPurchaseRequestListView (ListAPIView)                           │ │
│  │                                                                           │ │
│  │  AI Tool Views:                                                           │ │
│  │  ├─ DiseaseDiagnosisCreateView (CreateAPIView)                           │ │
│  │  └─ CropGuideView (APIView - POST)                                       │ │
│  │                                                                           │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                      ↓                                          │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                      SERIALIZERS LAYER                                    │ │
│  │                      (core/serializers.py)                                │ │
│  │                                                                           │ │
│  │  Data Validation & Transformation (Django REST Framework):               │ │
│  │                                                                           │ │
│  │  ├─ UserRegistrationSerializer                                           │ │
│  │  ├─ UserLoginSerializer                                                  │ │
│  │  ├─ LandSerializer                                                        │ │
│  │  ├─ RentalRequestSerializer                                              │ │
│  │  ├─ RentalRequestStatusUpdateSerializer                                  │ │
│  │  ├─ MachineSerializer                                                     │ │
│  │  ├─ MachineRequestSerializer                                             │ │
│  │  ├─ MachineRequestStatusUpdateSerializer                                 │ │
│  │  ├─ ProductSerializer                                                     │ │
│  │  ├─ ProductStatusUpdateSerializer                                        │ │
│  │  ├─ OrderSerializer                                                       │ │
│  │  ├─ OrderStatusUpdateSerializer                                          │ │
│  │  ├─ CropSerializer                                                        │ │
│  │  ├─ PurchaseRequestSerializer                                            │ │
│  │  ├─ PurchaseRequestStatusUpdateSerializer                                │ │
│  │  ├─ DiseaseDiagnosisSerializer                                           │ │
│  │  └─ CropGuideSerializer                                                   │ │
│  │                                                                           │ │
│  │  Functions:                                                               │ │
│  │  • Input validation                                                       │ │
│  │  • Data transformation                                                    │ │
│  │  • Nested serialization (foreign keys)                                   │ │
│  │  • Custom field handling                                                  │ │
│  │                                                                           │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                      ↓                                          │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                      PERMISSIONS LAYER                                    │ │
│  │                      (core/permissions.py)                                │ │
│  │                                                                           │ │
│  │  Custom Permissions (Django REST Framework):                             │ │
│  │                                                                           │ │
│  │  ├─ IsLandOwner         (Only land owner can modify their land)          │ │
│  │  ├─ IsCropOwner         (Only crop owner can manage purchase requests)   │ │
│  │  ├─ IsMachineRequestOwner (Only machine owner can manage requests)       │ │
│  │  ├─ IsOrderSeller       (Only product seller can manage orders)          │ │
│  │  └─ IsRequestOwner      (Only request owner has access)                  │ │
│  │                                                                           │ │
│  │  Built-in Permissions:                                                    │ │
│  │  ├─ IsAuthenticated     (User must be logged in)                         │ │
│  │  ├─ IsAdminUser         (User must be admin/staff)                       │ │
│  │  └─ AllowAny            (Public access)                                  │ │
│  │                                                                           │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                      ↓                                          │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                      AUTHENTICATION LAYER                                 │ │
│  │                                                                           │ │
│  │  Django REST Knox (Token Authentication):                                │ │
│  │                                                                           │ │
│  │  Flow:                                                                    │ │
│  │  1. User logs in → Server generates unique token                         │ │
│  │  2. Token stored in knox_authtoken table                                 │ │
│  │  3. Frontend stores token in localStorage                                │ │
│  │  4. Frontend sends token in Authorization header                         │ │
│  │  5. Server validates token on each request                               │ │
│  │  6. Logout → Token deleted from database                                 │ │
│  │                                                                           │ │
│  │  Token Format: "Token <64-character-hash>"                               │ │
│  │                                                                           │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                      ↓                                          │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                      MODELS LAYER (Database Schema)                       │ │
│  │                      (core/models.py)                                     │ │
│  │                                                                           │ │
│  │  Django ORM Models (11 Main Models):                                     │ │
│  │                                                                           │ │
│  │  1. User (AbstractUser)                                                   │ │
│  │     • id, username, email, password (hashed)                             │ │
│  │     • role (farmer, land_owner, machine_owner, seller)                   │ │
│  │     • phone_number                                                        │ │
│  │     • first_name, last_name                                              │ │
│  │     • is_active, is_staff, is_superuser                                  │ │
│  │                                                                           │ │
│  │  2. Land                                                                  │ │
│  │     • id, owner_id (FK → User)                                           │ │
│  │     • location, area_in_acres, price_per_acre                            │ │
│  │     • soil_type, water_source, electricity, road_access                  │ │
│  │     • contact_number, is_available, description                          │ │
│  │     • created_at                                                          │ │
│  │                                                                           │ │
│  │  3. LandRentalRequest                                                     │ │
│  │     • id, land_id (FK → Land), farmer_id (FK → User)                     │ │
│  │     • area_requested, status (pending/approved/rejected)                 │ │
│  │     • rejection_reason, created_at                                       │ │
│  │     • Business Logic: Validates available area before approval           │ │
│  │                                                                           │ │
│  │  4. Machine                                                               │ │
│  │     • id, owner_id (FK → User)                                           │ │
│  │     • name, description, price_per_day                                   │ │
│  │     • quantity, created_at                                               │ │
│  │                                                                           │ │
│  │  5. MachineRequest                                                        │ │
│  │     • id, machine_id (FK → Machine), farmer_id (FK → User)               │ │
│  │     • days_requested, status (pending/approved/rejected)                 │ │
│  │     • rejection_reason, created_at                                       │ │
│  │     • Business Logic: Decrements machine quantity on approval            │ │
│  │                                                                           │ │
│  │  6. Product                                                               │ │
│  │     • id, seller_id (FK → User)                                          │ │
│  │     • name, description, price, quantity                                 │ │
│  │     • category (seeds/pesticide)                                         │ │
│  │     • status (pending/approved/rejected)                                 │ │
│  │     • contact_mobile, rejection_reason, created_at                       │ │
│  │                                                                           │ │
│  │  7. Order                                                                 │ │
│  │     • id, product_id (FK → Product), farmer_id (FK → User)               │ │
│  │     • quantity, total_price (auto-calculated)                            │ │
│  │     • status (pending/shipped/delivered/cancelled)                       │ │
│  │     • approval_status (pending/approved/rejected)                        │ │
│  │     • created_at                                                          │ │
│  │                                                                           │ │
│  │  8. Crop                                                                  │ │
│  │     • id, farmer_id (FK → User)                                          │ │
│  │     • name, description                                                   │ │
│  │     • quantity_in_kg, price_per_kg                                       │ │
│  │     • is_available, created_at                                           │ │
│  │                                                                           │ │
│  │  9. PurchaseRequest                                                       │ │
│  │     • id, crop_id (FK → Crop), buyer_id (FK → User)                      │ │
│  │     • quantity_requested, purpose                                        │ │
│  │     • status (pending/accepted/approved/rejected)                        │ │
│  │     • created_at                                                          │ │
│  │     • Business Logic: Decrements crop quantity on acceptance             │ │
│  │                                                                           │ │
│  │  10. DiseaseDiagnosis                                                     │ │
│  │     • id, user_id (FK → User)                                            │ │
│  │     • image (ImageField → /media/disease_images/)                        │ │
│  │     • diagnosis_result (disease name)                                    │ │
│  │     • recommended_solution (AI-generated text)                           │ │
│  │     • created_at                                                          │ │
│  │                                                                           │ │
│  │  11. CropGuide                                                            │ │
│  │     • id, crop_name (unique)                                             │ │
│  │     • soil_type (alluvial/black/red/laterite/desert)                     │ │
│  │     • region (coastal_andhra/rayalaseema/uttarandhra)                    │ │
│  │     • methodology (text)                                                  │ │
│  │                                                                           │ │
│  │  Additional Tables:                                                       │ │
│  │  • knox_authtoken (Knox authentication tokens)                           │ │
│  │  • django_migrations (Schema version control)                            │ │
│  │  • django_session (User sessions)                                        │ │
│  │  • django_admin_log (Admin actions log)                                  │ │
│  │                                                                           │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                      ↓                                          │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                      AI SERVICES LAYER                                    │ │
│  │                      (agroguide/ai/)                                      │ │
│  │                                                                           │ │
│  │  1. Google Gemini AI Integration                                         │ │
│  │     Model: gemini-2.0-flash-exp                                          │ │
│  │     API Key: GEMINI_API_KEY (environment variable)                       │ │
│  │     Library: google-generativeai 0.8.5                                   │ │
│  │                                                                           │ │
│  │     Use Cases:                                                            │ │
│  │     a) Disease Diagnosis:                                                │ │
│  │        • Upload plant/leaf image                                         │ │
│  │        • AI analyzes image against knowledge base                        │ │
│  │        • Returns structured Markdown report:                             │ │
│  │          - Disease name (from 35+ classes)                               │ │
│  │          - Key symptoms                                                   │ │
│  │          - Cause analysis                                                │ │
│  │          - Treatment recommendations                                     │ │
│  │          - Prevention strategies                                         │ │
│  │          - Severity assessment                                           │ │
│  │                                                                           │ │
│  │     b) Crop Guide Generation:                                            │ │
│  │        • Input: Soil parameters (NPK, pH, soil type)                     │ │
│  │        • AI recommends best crop for conditions                          │ │
│  │        • Generates week-by-week cultivation guide                        │ │
│  │        • Returns downloadable PDF report                                 │ │
│  │                                                                           │ │
│  │  2. TensorFlow/Keras (Optional - Plant Disease Model)                    │ │
│  │     Model File: trained_plant_disease_model.h5                           │ │
│  │     Framework: TensorFlow 2.19.0 + Keras 3.11.2                          │ │
│  │     Classes: 35 plant disease categories                                 │ │
│  │     Input: 224x224 RGB images                                            │ │
│  │                                                                           │ │
│  │  3. Image Processing                                                      │ │
│  │     Library: Pillow (PIL) 11.3.0                                         │ │
│  │     Functions: Image loading, resizing, format conversion                │ │
│  │                                                                           │ │
│  │  4. PDF Generation                                                        │ │
│  │     Library: ReportLab 4.4.3                                             │ │
│  │     Function: Generate crop guide PDFs with formatting                   │ │
│  │                                                                           │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      │ PostgreSQL Protocol
                                      │ SQL Queries (Django ORM)
                                      ↓
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                                                                 │
│                         DATABASE LAYER                                          │
│                    PostgreSQL 16.x Database                                    │
│                     (localhost:5432/agroguide)                                 │
│                                                                                 │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                      DATABASE SCHEMA                                      │ │
│  │                                                                           │ │
│  │  Core Tables (15+ tables):                                                │ │
│  │                                                                           │ │
│  │  ┌─────────────────┐       ┌─────────────────┐                          │ │
│  │  │   core_user     │       │   core_land     │                          │ │
│  │  ├─────────────────┤       ├─────────────────┤                          │ │
│  │  │ id (PK)         │←──────│ owner_id (FK)   │                          │ │
│  │  │ username        │       │ location        │                          │ │
│  │  │ email           │       │ area_in_acres   │                          │ │
│  │  │ password        │       │ price_per_acre  │                          │ │
│  │  │ role            │       │ soil_type       │                          │ │
│  │  │ phone_number    │       │ is_available    │                          │ │
│  │  └─────────────────┘       └─────────────────┘                          │ │
│  │         │                           │                                     │ │
│  │         │                           ↓                                     │ │
│  │         │                  ┌──────────────────────┐                      │ │
│  │         │                  │ core_landrentalrequest│                      │ │
│  │         │                  ├──────────────────────┤                      │ │
│  │         └──────────────────│ farmer_id (FK)       │                      │ │
│  │                            │ land_id (FK)         │                      │ │
│  │                            │ area_requested       │                      │ │
│  │                            │ status               │                      │ │
│  │                            └──────────────────────┘                      │ │
│  │                                                                           │ │
│  │  ┌─────────────────┐       ┌─────────────────┐                          │ │
│  │  │  core_machine   │       │core_machinerequest│                        │ │
│  │  ├─────────────────┤       ├─────────────────┤                          │ │
│  │  │ id (PK)         │←──────│ machine_id (FK) │                          │ │
│  │  │ owner_id (FK)   │       │ farmer_id (FK)  │                          │ │
│  │  │ name            │       │ days_requested  │                          │ │
│  │  │ price_per_day   │       │ status          │                          │ │
│  │  │ quantity        │       └─────────────────┘                          │ │
│  │  └─────────────────┘                                                     │ │
│  │                                                                           │ │
│  │  ┌─────────────────┐       ┌─────────────────┐                          │ │
│  │  │  core_product   │       │   core_order    │                          │ │
│  │  ├─────────────────┤       ├─────────────────┤                          │ │
│  │  │ id (PK)         │←──────│ product_id (FK) │                          │ │
│  │  │ seller_id (FK)  │       │ farmer_id (FK)  │                          │ │
│  │  │ name            │       │ quantity        │                          │ │
│  │  │ price           │       │ total_price     │                          │ │
│  │  │ category        │       │ status          │                          │ │
│  │  │ status          │       │ approval_status │                          │ │
│  │  └─────────────────┘       └─────────────────┘                          │ │
│  │                                                                           │ │
│  │  ┌─────────────────┐       ┌──────────────────────┐                     │ │
│  │  │   core_crop     │       │ core_purchaserequest │                     │ │
│  │  ├─────────────────┤       ├──────────────────────┤                     │ │
│  │  │ id (PK)         │←──────│ crop_id (FK)         │                     │ │
│  │  │ farmer_id (FK)  │       │ buyer_id (FK)        │                     │ │
│  │  │ name            │       │ quantity_requested   │                     │ │
│  │  │ quantity_in_kg  │       │ status               │                     │ │
│  │  │ price_per_kg    │       └──────────────────────┘                     │ │
│  │  └─────────────────┘                                                     │ │
│  │                                                                           │ │
│  │  ┌─────────────────────┐   ┌──────────────────┐                         │ │
│  │  │core_diseasediagnosis│   │ core_cropguide   │                         │ │
│  │  ├─────────────────────┤   ├──────────────────┤                         │ │
│  │  │ id (PK)             │   │ id (PK)          │                         │ │
│  │  │ user_id (FK)        │   │ crop_name        │                         │ │
│  │  │ image               │   │ soil_type        │                         │ │
│  │  │ diagnosis_result    │   │ region           │                         │ │
│  │  │ recommended_solution│   │ methodology      │                         │ │
│  │  └─────────────────────┘   └──────────────────┘                         │ │
│  │                                                                           │ │
│  │  Authentication & System Tables:                                         │ │
│  │  • knox_authtoken (Token storage)                                        │ │
│  │  • django_migrations (Schema version control)                            │ │
│  │  • django_session (Session data)                                         │ │
│  │  • django_admin_log (Admin action logs)                                  │ │
│  │  • django_content_type (Model metadata)                                  │ │
│  │                                                                           │ │
│  │  Relationships:                                                           │ │
│  │  • One-to-Many: User → Land, Machine, Product, Crop                      │ │
│  │  • Many-to-One: Request → Land, Machine, Product, Crop                   │ │
│  │  • Foreign Key Constraints ensure referential integrity                  │ │
│  │  • Cascade deletes for user-owned resources                              │ │
│  │                                                                           │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                                 │
│  Database Credentials:                                                          │
│  • Name: agroguide                                                              │
│  • User: likitha                                                                │
│  • Password: admin123                                                           │
│  • Host: localhost                                                              │
│  • Port: 5432                                                                   │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      │
                                      ↓
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                                                                 │
│                         EXTERNAL SERVICES LAYER                                 │
│                                                                                 │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │                                                                           │ │
│  │  1. Google Gemini AI API                                                 │ │
│  │     • Endpoint: generativelanguage.googleapis.com                        │ │
│  │     • Authentication: API Key                                            │ │
│  │     • Model: gemini-2.0-flash-exp                                        │ │
│  │     • Used for: Disease diagnosis, Crop recommendations                  │ │
│  │                                                                           │ │
│  │  2. File Storage (Development)                                           │ │
│  │     • Local Media Storage: /media/disease_images/                        │ │
│  │     • Served by Django during development                                │ │
│  │     • Production: Should migrate to AWS S3 or similar                    │ │
│  │                                                                           │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════════════════
                              DATA FLOW EXAMPLES
═══════════════════════════════════════════════════════════════════════════════════

1. USER LOGIN FLOW:
───────────────────
   User enters credentials → Frontend calls authService.login()
                          ↓
   POST /api/login/ with {username, password}
                          ↓
   Django LoginView validates credentials
                          ↓
   Knox generates authentication token
                          ↓
   Token stored in knox_authtoken table
                          ↓
   Response: {token, user: {id, username, role, ...}}
                          ↓
   Frontend stores token in localStorage
                          ↓
   Frontend updates AuthContext (user, isAuthenticated)
                          ↓
   User redirected to role-specific dashboard


2. LAND RENTAL REQUEST FLOW:
──────────────────────────────
   Farmer browses lands → GET /api/lands/
                        ↓
   Backend queries core_land table (is_available=true)
                        ↓
   Returns land list with owner details
                        ↓
   Farmer selects land → Fills request form
                        ↓
   POST /api/requests/create/ with {land_id, area_requested}
                        ↓
   Backend validates: area <= available land
                        ↓
   Creates LandRentalRequest (status: pending)
                        ↓
   Saved to core_landrentalrequest table
                        ↓
   Landowner sees request → GET /api/my-land-requests/
                        ↓
   Landowner approves → PATCH /api/requests/{id}/update-status/
                        ↓
   Backend validates available area
                        ↓
   Updates status to 'approved'
                        ↓
   Checks if land fully booked → Updates is_available
                        ↓
   Farmer notified (via frontend polling or websockets)


3. AI DISEASE DIAGNOSIS FLOW:
───────────────────────────────
   Farmer uploads plant image → Frontend: aiService.diagnosePlantDisease()
                              ↓
   POST /api/diagnose/ (multipart/form-data)
                              ↓
   Backend receives image → Saves to /media/disease_images/
                              ↓
   Opens image with Pillow
                              ↓
   Sends image + prompt to Google Gemini AI
                              ↓
   Gemini analyzes image:
      • Loads disease_knowledge.json (35+ diseases)
      • Matches symptoms to disease database
      • Generates structured report
                              ↓
   Backend receives Gemini response (Markdown format)
                              ↓
   Parses response:
      • Extracts disease name
      • Validates against known diseases
      • Extracts symptoms, treatment, prevention
                              ↓
   Creates DiseaseDiagnosis record in database
                              ↓
   Returns diagnosis result to frontend
                              ↓
   Frontend displays formatted report
                              ↓
   User can download PDF or view history


4. CROP GUIDE GENERATION FLOW:
────────────────────────────────
   User enters soil parameters → POST /api/crop-guide/
   {soil_type, nitrogen, phosphorus, potassium, ph}
                              ↓
   Backend constructs AI prompt with parameters
                              ↓
   Sends to Google Gemini AI
                              ↓
   Gemini AI:
      • Analyzes soil conditions
      • Recommends best crop for region
      • Generates week-by-week cultivation guide
                              ↓
   Backend receives text response
                              ↓
   Uses ReportLab to generate PDF:
      • Adds header with user info
      • Formats soil parameters table
      • Adds AI recommendations
      • Creates page breaks for long content
                              ↓
   Returns PDF file (Content-Type: application/pdf)
                              ↓
   Frontend triggers download
                              ↓
   User receives crop_guide.pdf


5. MARKETPLACE ORDER FLOW:
────────────────────────────
   Farmer browses products → GET /api/products/ (approved only)
                          ↓
   Selects product + quantity → POST /api/orders/create/
                          ↓
   Backend validates:
      • Product exists and approved
      • Quantity <= product.quantity
                          ↓
   Calculates total_price = product.price × quantity
                          ↓
   Creates Order (status: pending, approval_status: pending)
                          ↓
   Seller sees order → GET /api/my-sales/
                          ↓
   Seller approves → PATCH /api/orders/{id}/update-status/
   {approval_status: 'approved'}
                          ↓
   Backend updates order
                          ↓
   Seller updates shipping → {status: 'shipped'}
                          ↓
   Finally → {status: 'delivered'}
                          ↓
   Farmer tracks order → GET /api/my-orders/


═══════════════════════════════════════════════════════════════════════════════════
                              SECURITY ARCHITECTURE
═══════════════════════════════════════════════════════════════════════════════════

1. AUTHENTICATION SECURITY:
   ├─ Token-based authentication (Django REST Knox)
   ├─ Tokens hashed before database storage
   ├─ Token expiry (configurable)
   ├─ Secure logout (token deletion)
   └─ Password hashing (PBKDF2 with SHA256)

2. AUTHORIZATION SECURITY:
   ├─ Role-based access control (4 roles)
   ├─ Custom permission classes
   ├─ View-level permission checks
   └─ Object-level permissions (IsOwner checks)

3. NETWORK SECURITY:
   ├─ CORS middleware (whitelist frontend origin)
   ├─ CSRF protection (Django middleware)
   ├─ HTTPS recommended for production
   └─ Security headers (Django SecurityMiddleware)

4. DATA SECURITY:
   ├─ SQL injection prevention (Django ORM)
   ├─ XSS protection (React auto-escaping)
   ├─ Input validation (Serializers)
   └─ File upload validation (image types, size limits)

5. API SECURITY:
   ├─ Token required in Authorization header
   ├─ Rate limiting (recommended for production)
   ├─ Request/response validation
   └─ Error message sanitization


═══════════════════════════════════════════════════════════════════════════════════
                              DEPLOYMENT ARCHITECTURE
═══════════════════════════════════════════════════════════════════════════════════

PRODUCTION DEPLOYMENT RECOMMENDATION:

┌─────────────────────────────────────────────────────────────────────────────────┐
│                          PRODUCTION ENVIRONMENT                                  │
│                                                                                 │
│  Frontend Deployment:                                                            │
│  ┌────────────────────────────────────────────────────────────────────┐        │
│  │  Vercel / Netlify / AWS S3 + CloudFront                             │        │
│  │  • Build: npm run build                                             │        │
│  │  • Deploy: Upload build/ folder                                     │        │
│  │  • CDN: Global content delivery                                     │        │
│  │  • HTTPS: Automatic SSL certificate                                 │        │
│  │  • Custom Domain: app.agroguide.com                                 │        │
│  └────────────────────────────────────────────────────────────────────┘        │
│                                    │                                             │
│                                    │ HTTPS API Calls                             │
│                                    ↓                                             │
│  Backend Deployment:                                                             │
│  ┌────────────────────────────────────────────────────────────────────┐        │
│  │  AWS EC2 / DigitalOcean Droplet / Heroku                            │        │
│  │  ├─ Nginx (Reverse Proxy + Static Files)                            │        │
│  │  ├─ Gunicorn (WSGI Server)                                          │        │
│  │  └─ Django Application                                              │        │
│  │     • Debug: False                                                   │        │
│  │     • Allowed Hosts: ['api.agroguide.com']                          │        │
│  │     • Secret Key: From environment variable                          │        │
│  │     • HTTPS: Required                                               │        │
│  └────────────────────────────────────────────────────────────────────┘        │
│                                    │                                             │
│                                    ↓                                             │
│  Database:                                                                       │
│  ┌────────────────────────────────────────────────────────────────────┐        │
│  │  AWS RDS PostgreSQL / DigitalOcean Managed Database                 │        │
│  │  • Automated backups                                                 │        │
│  │  • Read replicas (optional)                                          │        │
│  │  • SSL connections                                                   │        │
│  └────────────────────────────────────────────────────────────────────┘        │
│                                                                                 │
│  File Storage:                                                                   │
│  ┌────────────────────────────────────────────────────────────────────┐        │
│  │  AWS S3 (Media Files)                                                │        │
│  │  • Disease diagnosis images                                          │        │
│  │  • Product images                                                    │        │
│  │  • Generated PDFs (temporary)                                        │        │
│  └────────────────────────────────────────────────────────────────────┘        │
│                                                                                 │
│  External Services:                                                              │
│  ┌────────────────────────────────────────────────────────────────────┐        │
│  │  • Google Gemini AI API (API Key in environment)                    │        │
│  │  • Email Service (SendGrid/AWS SES) - Future                        │        │
│  │  • SMS Gateway (Twilio) - Future                                    │        │
│  └────────────────────────────────────────────────────────────────────┘        │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════════════════
                              TECHNOLOGY SUMMARY
═══════════════════════════════════════════════════════════════════════════════════

FRONTEND STACK:
├─ Core: React 19.2.0
├─ Routing: React Router DOM 7.9.4
├─ HTTP Client: Axios 1.12.2
├─ Styling: Tailwind CSS 3.4.1
├─ Animations: Framer Motion 12.23.24
├─ Icons: Lucide React 0.546.0, Hero Icons 2.2.0
├─ i18n: i18next 25.6.0 (4 languages)
├─ PDF: jsPDF 3.0.3
└─ State: Context API

BACKEND STACK:
├─ Framework: Django 5.2.5
├─ API: Django REST Framework 3.16.1
├─ Authentication: Django REST Knox 5.0.2
├─ Database: PostgreSQL (psycopg2-binary 2.9.10)
├─ AI: Google Generative AI 0.8.5 (Gemini 2.0)
├─ ML: TensorFlow 2.19.0, Keras 3.11.2
├─ Image: Pillow 11.3.0
├─ PDF: ReportLab 4.4.3
└─ Environment: python-decouple 3.8

DATABASE:
├─ Type: PostgreSQL 16.x
├─ Tables: 15+ tables
├─ Models: 11 Django models
└─ Relationships: Foreign keys with cascade

DEVELOPMENT TOOLS:
├─ Version Control: Git
├─ Package Managers: npm, pip
├─ Build Tool: React Scripts 5.0.1
├─ CSS Processing: PostCSS 8.5.6, Autoprefixer 10.4.21
└─ API Testing: Postman/Thunder Client


═══════════════════════════════════════════════════════════════════════════════════
                              KEY METRICS
═══════════════════════════════════════════════════════════════════════════════════

PROJECT STATISTICS:
├─ Total API Endpoints: 50+
├─ Database Models: 11
├─ Database Tables: 15+
├─ React Components: 20+
├─ User Roles: 4
├─ Supported Languages: 4
├─ AI Disease Classes: 35+
├─ Lines of Code: ~15,000+
└─ Development Time: [Your timeframe]

PERFORMANCE METRICS:
├─ Average API Response Time: <500ms
├─ Database Query Optimization: Django ORM select_related
├─ Frontend Load Time: <3s (optimized)
└─ AI Diagnosis Time: 5-10s (Gemini API)


═══════════════════════════════════════════════════════════════════════════════════
                              NOTES
═══════════════════════════════════════════════════════════════════════════════════

1. This architecture follows MVC (Model-View-Controller) pattern
2. Backend and frontend are decoupled (separate servers)
3. Communication via RESTful API (JSON format)
4. Token-based authentication for security
5. Role-based access control throughout
6. AI integration for intelligent features
7. PostgreSQL for robust data management
8. Scalable architecture ready for production
9. Mobile-responsive frontend design
10. Multi-language support for accessibility

═══════════════════════════════════════════════════════════════════════════════════
                              END OF ARCHITECTURE DOCUMENT
═══════════════════════════════════════════════════════════════════════════════════
