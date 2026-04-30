# AgroGuide Project - Complete Technical Presentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [System Architecture](#system-architecture)
4. [Backend Analysis](#backend-analysis)
5. [Frontend Analysis](#frontend-analysis)
6. [Key Features](#key-features)
7. [Database Schema](#database-schema)
8. [API Endpoints](#api-endpoints)
9. [Security & Authentication](#security-authentication)
10. [Deployment Considerations](#deployment-considerations)

---

## 🎯 Project Overview

**AgroGuide** is a comprehensive agricultural management platform that connects farmers, landowners, machine owners, and sellers in a unified ecosystem. The platform provides intelligent farming solutions including AI-powered disease diagnosis, crop guides, marketplace for agricultural products, and rental systems for land and machinery.

### Problem Statement
- Farmers lack access to modern agricultural technology
- Difficulty in finding rental land and machinery
- No centralized marketplace for agricultural products
- Limited access to crop disease diagnosis
- Fragmented information about crop cultivation

### Solution
A full-stack web application that provides:
- **AI-powered disease diagnosis** using Google Gemini AI
- **Intelligent crop recommendations** based on soil parameters
- **Marketplace** for seeds, pesticides, and products
- **Rental systems** for land and machinery
- **Multi-role dashboards** for different user types
- **Multi-language support** (English, Hindi, Telugu, Tamil)

---

## 🛠️ Technology Stack

### Backend Technologies
```
Framework: Django 5.2.5
Language: Python 3.x
Database: PostgreSQL
Authentication: Django REST Knox (Token-based)
AI/ML: 
  - TensorFlow 2.19.0 (Disease detection)
  - Google Generative AI (Gemini 2.0) (Crop guides, diagnosis)
  - Keras 3.11.2
API: Django REST Framework 3.16.1
PDF Generation: ReportLab 4.4.3
Image Processing: Pillow 11.3.0
```

### Frontend Technologies
```
Framework: React 19.2.0
Routing: React Router DOM 7.9.4
UI Library: Tailwind CSS 3.4.1
Animations: Framer Motion 12.23.24
HTTP Client: Axios 1.12.2
Icons: 
  - Lucide React 0.546.0
  - Hero Icons 2.2.0
Internationalization: i18next 25.6.0
PDF Generation: jsPDF 3.0.3
State Management: Context API (AuthContext)
```

### Development Tools
```
Build Tool: React Scripts 5.0.1
CSS Processing: PostCSS 8.5.6, Autoprefixer 10.4.21
Environment: Node.js
Package Manager: npm
```

---

## 🏗️ System Architecture

### Architecture Pattern: MVC (Model-View-Controller)

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                      │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Components Layer                                 │  │
│  │  - Pages (Homepage, Login, Register)             │  │
│  │  - Dashboards (Farmer, Seller, LandOwner, etc)  │  │
│  │  - Features (Marketplace, Crops, Disease)        │  │
│  └──────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  State Management                                 │  │
│  │  - AuthContext (User authentication)             │  │
│  │  - Local State (Component-level)                 │  │
│  └──────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Services Layer                                   │  │
│  │  - API Service (Axios HTTP Client)               │  │
│  │  - Utility Functions                             │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                    HTTP/REST API
                           │
┌─────────────────────────────────────────────────────────┐
│                  BACKEND (Django)                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Views Layer (API Endpoints)                     │  │
│  │  - Authentication Views                          │  │
│  │  - Land Rental Views                             │  │
│  │  - Machine Rental Views                          │  │
│  │  - Marketplace Views                             │  │
│  │  - Crop Management Views                         │  │
│  │  - AI Tool Views                                 │  │
│  └──────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Serializers (Data Validation & Transformation)  │  │
│  └──────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Models (Database Schema)                        │  │
│  │  - User, Land, Machine, Product, Crop, etc       │  │
│  └──────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  AI Services                                      │  │
│  │  - Gemini AI Integration                         │  │
│  │  - TensorFlow Model Loading                      │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                      PostgreSQL
                           │
                 ┌─────────────────┐
                 │    Database     │
                 └─────────────────┘
```

---

## 🔧 Backend Analysis (Django)

### 1. Project Structure
```
AgroGuideProject/
├── agroguide/              # Main project settings
│   ├── settings.py         # Configuration
│   ├── urls.py             # URL routing
│   ├── views.py            # Root views
│   └── ai/                 # AI models and scripts
│       ├── app/            # AI application
│       ├── data/           # Training data
│       ├── models/         # ML models
│       └── scripts/        # Utility scripts
├── core/                   # Main application
│   ├── models.py           # Database models
│   ├── views.py            # API endpoints
│   ├── serializers.py      # Data serializers
│   ├── permissions.py      # Custom permissions
│   ├── urls.py             # URL patterns
│   └── migrations/         # Database migrations
└── media/                  # Uploaded files
    └── disease_images/     # Disease diagnosis images
```

### 2. Database Models (11 Main Models)

#### a) **User Model** (Custom User - AbstractUser)
```python
Fields:
- username, email, password (inherited)
- role: CharField (farmer, land_owner, machine_owner, seller)
- phone_number: CharField
Purpose: Handles multi-role authentication
```

#### b) **Land Model**
```python
Fields:
- owner: ForeignKey(User)
- location: CharField
- area_in_acres: DecimalField
- price_per_acre: DecimalField
- soil_type, water_source, electricity, road_access
- contact_number: CharField
- is_available: BooleanField
- description: TextField
Purpose: Manage landowner properties for rental
```

#### c) **LandRentalRequest Model**
```python
Fields:
- land: ForeignKey(Land)
- farmer: ForeignKey(User)
- area_requested: DecimalField
- status: CharField (pending, approved, rejected)
- rejection_reason: TextField
Purpose: Handle farmer requests to rent land
Business Logic: Validates available area before approval
```

#### d) **Machine Model**
```python
Fields:
- owner: ForeignKey(User)
- name, description: CharField/TextField
- price_per_day: DecimalField
- quantity: PositiveIntegerField
Purpose: Manage machine inventory for rental
```

#### e) **MachineRequest Model**
```python
Fields:
- machine: ForeignKey(Machine)
- farmer: ForeignKey(User)
- days_requested: PositiveIntegerField
- status: CharField (pending, approved, rejected)
Purpose: Handle machine rental requests
Business Logic: Decrements machine quantity on approval
```

#### f) **Product Model** (Seeds & Pesticides)
```python
Fields:
- seller: ForeignKey(User)
- name, description: CharField/TextField
- price: DecimalField
- quantity: PositiveIntegerField
- category: CharField (seeds, pesticide)
- status: CharField (pending, approved, rejected)
- contact_mobile: CharField
Purpose: Marketplace product listings with admin approval
```

#### g) **Order Model**
```python
Fields:
- product: ForeignKey(Product)
- farmer: ForeignKey(User)
- quantity: PositiveIntegerField
- total_price: DecimalField (auto-calculated)
- status: CharField (pending, shipped, delivered, cancelled)
- approval_status: CharField (pending, approved, rejected)
Purpose: Handle product orders with dual approval system
```

#### h) **Crop Model**
```python
Fields:
- farmer: ForeignKey(User)
- name, description: CharField/TextField
- quantity_in_kg: DecimalField
- price_per_kg: DecimalField
- is_available: BooleanField
Purpose: Farmers list their crops for sale
```

#### i) **PurchaseRequest Model**
```python
Fields:
- crop: ForeignKey(Crop)
- buyer: ForeignKey(User) [seller role]
- quantity_requested: DecimalField
- purpose: TextField
- status: CharField (pending, accepted, approved, rejected)
Purpose: Sellers purchase crops from farmers
Business Logic: Decrements crop quantity on acceptance
```

#### j) **DiseaseDiagnosis Model**
```python
Fields:
- user: ForeignKey(User)
- image: ImageField (uploaded plant image)
- diagnosis_result: CharField (disease name)
- recommended_solution: TextField (AI-generated)
Purpose: Store AI disease diagnosis results
```

#### k) **CropGuide Model**
```python
Fields:
- crop_name: CharField (unique)
- soil_type: CharField (alluvial, black, red, laterite, desert)
- region: CharField (coastal_andhra, rayalaseema, uttarandhra)
- methodology: TextField
Purpose: Store pre-defined crop cultivation guides
```

### 3. Key Backend Features

#### AI Integration

**1. Disease Diagnosis (Google Gemini AI)**
```python
Technology: Google Generative AI (Gemini 2.0 Flash)
Process:
1. User uploads plant image
2. Image sent to Gemini AI with expert prompt
3. AI analyzes image against disease knowledge base
4. Returns structured diagnosis with:
   - Disease name
   - Key symptoms
   - Cause analysis
   - Treatment recommendations
   - Prevention strategies
   - Severity assessment
5. Stores result in database with image
```

**2. Crop Guide Generation (Gemini AI)**
```python
Input Parameters:
- Soil type (alluvial, black, red, etc.)
- NPK values (Nitrogen, Phosphorus, Potassium)
- pH level
Process:
1. Constructs prompt with soil parameters
2. Gemini AI recommends best crop
3. Generates week-by-week cultivation methodology
4. Creates PDF report using ReportLab
5. Returns downloadable PDF to user
```

### 4. API Architecture

#### Authentication System
- **Technology**: Django REST Knox (Token-based)
- **Features**: 
  - Token expiry management
  - Secure logout (token deletion)
  - Role-based access control

#### Permission Classes
```python
1. IsLandOwner: Ensures only land owner can modify their land
2. IsCropOwner: Crop owner permissions for purchase requests
3. IsMachineRequestOwner: Machine owner permissions
4. IsOrderSeller: Seller can manage their orders
5. IsRequestOwner: Request owner permissions
```

#### CORS Configuration
```python
Allowed Origins: http://localhost:3000, http://127.0.0.1:3000
Credentials: Enabled
Purpose: Allow frontend-backend communication
```

### 5. Business Logic Highlights

**a) Land Rental Availability**
```python
Logic:
- Tracks approved rental requests
- Calculates remaining available area
- Prevents over-booking
- Marks land unavailable when fully booked
```

**b) Machine Quantity Management**
```python
Logic:
- Each approval decrements quantity by 1
- Prevents rentals when quantity = 0
- Validates availability before approval
```

**c) Crop Quantity Tracking**
```python
Logic:
- Deducts purchased quantity from available stock
- Prevents over-selling
- Automatically marks unavailable when quantity = 0
```

**d) Product Approval Workflow**
```python
Process:
1. Seller creates product (status: pending)
2. Admin reviews product
3. Admin approves/rejects with reason
4. Only approved products visible to buyers
```

---

## 🎨 Frontend Analysis (React)

### 1. Project Structure
```
agroguide-frontend/src/
├── components/
│   ├── auth/               # Login component
│   ├── common/             # Reusable components (LoadingSpinner, etc.)
│   ├── dashboard/          # Dashboard utilities
│   ├── dashboards/         # Role-specific dashboards
│   │   ├── FarmerDashboard.js
│   │   ├── LandOwnerDashboard.js
│   │   ├── MachineOwnerDashboard.js
│   │   └── SellerDashboard.js
│   ├── features/           # Feature modules
│   │   ├── farmer/         # Farmer-specific features
│   │   │   ├── BrowseLands.js
│   │   │   ├── BrowseMachines.js
│   │   │   ├── Marketplace.js
│   │   │   ├── MyOrders.js
│   │   │   ├── DiseaseDiagnosis.js
│   │   │   └── CropGuide.js
│   │   ├── landowner/      # Landowner features
│   │   │   ├── MyLands.js
│   │   │   └── LandRequests.js
│   │   ├── seller/         # Seller features
│   │   ├── MyCrops.js      # Farmer crop management
│   │   └── CropMarketplace.js
│   └── pages/              # Public pages
│       ├── Homepage.js
│       ├── About.js
│       ├── Contact.js
│       └── Register.js
├── context/
│   └── AuthContext.js      # Authentication state management
├── services/
│   └── api.js              # API service layer
├── utils/
│   └── api.js              # Utility functions
├── hooks/
│   └── useScrollAnimation.js
├── i18n.js                 # Internationalization setup
├── App.js                  # Main application component
└── index.js                # Entry point
```

### 2. Key Frontend Features

#### A. **Authentication System (AuthContext)**
```javascript
Features:
- Centralized authentication state
- Token management (localStorage)
- User profile caching
- Automatic token refresh
- Protected route handling
- Role-based access control

Functions:
- login(credentials) → Authenticates user
- logout() → Clears session
- register(userData) → Creates new user
- isAuthenticated → Boolean state
- user → Current user object with role
```

#### B. **Routing System**
```javascript
Public Routes:
- / → Homepage
- /about → About page
- /contact → Contact page
- /register → Registration
- /login → Login

Protected Routes (Farmer):
- /farmer/dashboard
- /farmer/browse-lands
- /farmer/browse-machines
- /farmer/marketplace
- /farmer/my-crops
- /farmer/crop-marketplace
- /farmer/my-orders
- /farmer/disease-diagnosis
- /farmer/crop-guide

Protected Routes (Land Owner):
- /land-owner/dashboard
- /land-owner/my-lands
- /land-owner/requests

Protected Routes (Machine Owner):
- /machine-owner/dashboard

Protected Routes (Seller):
- /seller/dashboard
- /seller/crop-marketplace

Route Protection:
- Redirects unauthenticated users to /login
- Validates user role before access
- Shows loading spinner during auth check
```

#### C. **Homepage Features**
```javascript
1. Animated Landing Section
   - Framer Motion animations
   - Gradient backgrounds
   - Floating particles (30 animated elements)
   - Glassmorphism effects

2. Language Switcher
   - English, Hindi, Telugu, Tamil
   - Persistent language selection
   - Real-time UI translation

3. Interactive Chatbot
   - Floating chat button
   - AI-like responses
   - Quick action buttons
   - Smart keyword matching
   - Covers all platform features:
     * Crop guides
     * Disease diagnosis
     * Marketplace
     * Land/machine rental
     * Dashboard features
     * Pricing & registration

4. Feature Cards
   - Smart Farming
   - Community Building
   - Growth Tracking
   - Efficiency Tools
   - Hover animations
   - 3D transformations

5. Registration Modal
   - Smooth animations
   - Role selection
   - Redirects to register/login
```

#### D. **Dashboard Architecture**

**Farmer Dashboard:**
```javascript
Sections:
1. Statistics Cards
   - Total orders
   - Active land requests
   - Machine rentals
   - Crops listed

2. Quick Actions
   - Browse marketplace
   - Disease diagnosis
   - Crop guide
   - List new crop

3. Recent Activity
   - Recent orders
   - Request statuses
```

**Seller Dashboard:**
```javascript
Sections:
1. Sales Statistics
   - Total products
   - Pending products
   - Total revenue
   - Active orders

2. Product Management
   - Add new products
   - View pending approvals
   - Manage inventory

3. Order Management
   - Incoming orders
   - Approve/reject orders
   - Track shipments
```

**Landowner Dashboard:**
```javascript
Sections:
1. Land Statistics
   - Total lands listed
   - Active rentals
   - Pending requests
   - Total earnings

2. Land Management
   - Add new land
   - View all properties
   - Manage requests

3. Request Handling
   - View rental requests
   - Approve/reject with reason
```

**Machine Owner Dashboard:**
```javascript
Sections:
1. Equipment Statistics
   - Total machines
   - Active rentals
   - Revenue

2. Machine Management
   - Add machinery
   - Update availability
   - Set rental prices

3. Rental Requests
   - Incoming requests
   - Approve/reject
```

### 3. UI/UX Highlights

#### Animation System (Framer Motion)
```javascript
Used in:
- Page transitions
- Component entrance animations
- Hover effects
- Click feedback
- Scroll-triggered animations
- Loading states

Types:
- Fade in/out
- Scale transforms
- Rotation
- Slide transitions
- Spring animations
- 3D rotations (rotateX, rotateY)
```

#### Responsive Design
```javascript
Breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

Features:
- Mobile-first approach
- Flexible grid layouts
- Responsive typography
- Touch-optimized controls
```

#### Styling Approach
```javascript
Method: Tailwind CSS + Inline Styles
Benefits:
- Utility-first CSS
- Custom gradients
- Dynamic styling
- Performance optimized
- Consistent design system
```

### 4. State Management

#### Context API (AuthContext)
```javascript
State:
- user: User object
- token: Auth token
- isAuthenticated: Boolean
- loading: Boolean

Actions:
- login()
- logout()
- register()
- updateProfile()
```

#### Local Component State
```javascript
Used for:
- Form inputs
- Loading states
- Modal visibility
- Dropdown menus
- Pagination
- Filters
```

### 5. API Integration (Axios)

```javascript
Base Configuration:
- Base URL: http://localhost:8000
- Headers: Authorization, Content-Type
- Token injection
- Error handling
- Request/response interceptors

API Methods:
- GET: Fetch data
- POST: Create resources
- PUT/PATCH: Update resources
- DELETE: Remove resources

Error Handling:
- Network errors
- Authentication errors (401)
- Authorization errors (403)
- Validation errors (400)
- Server errors (500)
```

---

## 🎯 Key Features (Detailed)

### 1. Multi-Role System

**4 User Roles:**

**A. Farmer**
- Browse and rent land
- Rent agricultural machinery
- Buy seeds and pesticides
- Sell crops to sellers
- Use AI disease diagnosis
- Generate crop guides
- Track all activities

**B. Land Owner**
- List multiple land properties
- Set pricing and availability
- Receive rental requests
- Approve/reject with reasons
- Track rental income
- Manage land details

**C. Machine Owner**
- List agricultural equipment
- Set rental rates (per day)
- Manage quantity/availability
- Handle rental requests
- Track rental revenue

**D. Seller**
- List products (seeds, pesticides)
- Manage inventory
- Receive orders from farmers
- Purchase crops from farmers
- Track sales
- Admin approval workflow

### 2. AI-Powered Features

**A. Disease Diagnosis**
```
Technology: Google Gemini 2.0 Flash
Process:
1. Upload plant/leaf image
2. AI analyzes image
3. Identifies disease from 35+ classes
4. Provides detailed report:
   - Disease name
   - Symptoms
   - Cause
   - Treatment
   - Prevention
   - Severity
5. Saves to history
6. Downloadable report
```

**B. Intelligent Crop Guide**
```
Input: Soil parameters (NPK, pH, soil type)
Output: 
- Best crop recommendation
- Week-by-week cultivation guide
- Planting methodology
- Care instructions
- Downloadable PDF report
```

### 3. Marketplace System

**Product Categories:**
- Seeds (various crops)
- Pesticides
- Fertilizers
- Agricultural tools

**Features:**
- Product search & filters
- Category browsing
- Seller information
- Quantity selection
- Order placement
- Order tracking
- Status updates (pending → shipped → delivered)

**Approval Workflow:**
1. Seller lists product → Pending
2. Admin reviews → Approve/Reject
3. Approved products → Visible to buyers
4. Buyer orders → Seller approval
5. Order fulfillment

### 4. Rental Systems

**A. Land Rental**
```
Features:
- Location-based search
- Filter by:
  - Area (acres)
  - Price range
  - Soil type
  - Amenities (water, electricity, road access)
- Detailed land profiles
- Request submission
- Owner approval system
- Availability tracking
```

**B. Machine Rental**
```
Features:
- Equipment categories
- Daily rate pricing
- Availability calendar
- Quantity management
- Request system
- Duration selection
- Owner approval
```

### 5. Crop Trading System

**Farmer → Seller Flow:**
```
1. Farmer lists crops
   - Crop name
   - Quantity (kg)
   - Price per kg
   - Description

2. Sellers browse crops
3. Submit purchase request
   - Quantity needed
   - Purpose

4. Farmer reviews request
5. Accept/Reject
6. Quantity auto-deducted
7. Transaction recorded
```

---

## 🗄️ Database Schema

### PostgreSQL Database: `agroguide`

**Tables (15 main tables):**

1. **core_user** (Custom user table)
   - id, username, email, password
   - role, phone_number
   - first_name, last_name
   - is_active, is_staff, is_superuser

2. **core_land**
   - id, owner_id (FK)
   - location, area_in_acres, price_per_acre
   - soil_type, water_source, electricity, road_access
   - contact_number, is_available
   - description, created_at

3. **core_landrentalrequest**
   - id, land_id (FK), farmer_id (FK)
   - area_requested, status, rejection_reason
   - created_at

4. **core_machine**
   - id, owner_id (FK)
   - name, description, price_per_day
   - quantity, created_at

5. **core_machinerequest**
   - id, machine_id (FK), farmer_id (FK)
   - days_requested, status, rejection_reason
   - created_at

6. **core_product**
   - id, seller_id (FK)
   - name, description, price, quantity
   - category, contact_mobile
   - status, rejection_reason, created_at

7. **core_order**
   - id, product_id (FK), farmer_id (FK)
   - quantity, total_price
   - status, approval_status, created_at

8. **core_crop**
   - id, farmer_id (FK)
   - name, description
   - quantity_in_kg, price_per_kg
   - is_available, created_at

9. **core_purchaserequest**
   - id, crop_id (FK), buyer_id (FK)
   - quantity_requested, purpose
   - status, created_at

10. **core_diseasediagnosis**
    - id, user_id (FK)
    - image, diagnosis_result
    - recommended_solution, created_at

11. **core_cropguide**
    - id, crop_name (unique)
    - soil_type, region, methodology

**Relationships:**
- One-to-Many: User → Land, User → Machine, User → Product, etc.
- Foreign Key constraints ensure data integrity
- Cascade deletes for user-owned resources

---

## 🔌 API Endpoints (RESTful)

### Authentication Endpoints
```
POST   /api/register/              # User registration
POST   /api/login/                 # User login (returns token)
POST   /api/logout/                # Logout (invalidate token)
GET    /api/profile/               # Get user profile
PUT    /api/profile/               # Update user profile
```

### Land Rental Endpoints
```
GET    /api/lands/                 # List all lands
GET    /api/lands/<id>/            # Get land details
GET    /api/landowner/lands/       # Get owner's lands
POST   /api/landowner/lands/       # Create new land
GET    /api/landowner/lands/<id>/  # Get specific land
PUT    /api/landowner/lands/<id>/  # Update land
DELETE /api/landowner/lands/<id>/  # Delete land

POST   /api/rental-request/        # Create rental request
GET    /api/landowner/requests/    # Get land rental requests
PUT    /api/rental-request/<id>/   # Update request status
GET    /api/farmer/land-requests/  # Get farmer's requests
```

### Machine Rental Endpoints
```
GET    /api/machines/              # List all machines
GET    /api/machineowner/machines/ # Get owner's machines
POST   /api/machineowner/machines/ # Create machine
GET    /api/machineowner/machines/<id>/
PUT    /api/machineowner/machines/<id>/
DELETE /api/machineowner/machines/<id>/

POST   /api/machine-request/       # Create machine request
GET    /api/machineowner/requests/ # Get machine requests
PUT    /api/machine-request/<id>/  # Update request status
GET    /api/farmer/machine-requests/
```

### Marketplace Endpoints
```
GET    /api/products/              # List approved products
GET    /api/seller/products/       # Get seller's products
POST   /api/seller/products/       # Create product
GET    /api/seller/products/<id>/
PUT    /api/seller/products/<id>/
DELETE /api/seller/products/<id>/

GET    /api/products/pending/      # List pending products (admin)
PUT    /api/products/<id>/status/  # Update product status (admin)

POST   /api/orders/                # Create order
GET    /api/seller/orders/         # Get seller's orders
PUT    /api/orders/<id>/           # Update order status
GET    /api/farmer/orders/         # Get farmer's orders
```

### Crop Trading Endpoints
```
GET    /api/farmer/crops/          # Get farmer's crops
POST   /api/farmer/crops/          # Create crop listing
GET    /api/farmer/crops/<id>/
PUT    /api/farmer/crops/<id>/
DELETE /api/farmer/crops/<id>/

GET    /api/crops/                 # List available crops
POST   /api/purchase-request/      # Create purchase request
GET    /api/farmer/purchase-requests/  # Get crop purchase requests
PUT    /api/purchase-request/<id>/ # Update request status
GET    /api/buyer/purchase-requests/   # Get buyer's requests
```

### AI Tool Endpoints
```
POST   /api/disease-diagnosis/     # Upload image for diagnosis
POST   /api/crop-guide/            # Generate crop guide (PDF)
```

---

## 🔐 Security & Authentication

### Authentication Method: Token-based (Knox)
```
Flow:
1. User logs in → Server generates token
2. Token stored in localStorage (frontend)
3. Token sent in Authorization header for all requests
4. Server validates token on each request
5. Logout → Token invalidated on server
```

### Security Features
```
1. Password hashing (Django default PBKDF2)
2. Token expiry (Knox configuration)
3. CORS restrictions (whitelist localhost:3000)
4. CSRF protection
5. SQL injection prevention (Django ORM)
6. XSS protection (React escaping)
7. Role-based access control
8. Custom permissions for resources
```

### Permission System
```python
Example:
- Only land owner can edit their land
- Only crop owner can accept purchase requests
- Only seller can manage their products
- Only admin can approve products
- Farmers can only see their own orders
```

---

## 📊 Key Metrics & Statistics

### Database Statistics (Based on Models)
- **11 Main Models** managing relationships
- **15+ Database Tables** including auth tables
- **Multiple Foreign Key** relationships
- **Automated Business Logic** in model save methods

### API Statistics
- **50+ API Endpoints** across all modules
- **RESTful Architecture** following best practices
- **Token-based Authentication** for security
- **Role-based Access Control** for authorization

### Frontend Statistics
- **20+ React Components** organized by feature
- **4 Role-specific Dashboards** with unique features
- **Multi-language Support** (4 languages)
- **Responsive Design** for all devices
- **Advanced Animations** using Framer Motion

---

## 🚀 Deployment Considerations

### Backend Deployment
```
Recommended: 
- Platform: AWS EC2, DigitalOcean, Heroku
- Database: PostgreSQL (RDS for production)
- File Storage: AWS S3 for media files
- Server: Gunicorn + Nginx

Configuration Changes:
1. DEBUG = False
2. ALLOWED_HOSTS = ['yourdomain.com']
3. Database: Production PostgreSQL
4. Static files: Collectstatic + S3
5. HTTPS: SSL certificate (Let's Encrypt)
6. Environment variables: .env file
```

### Frontend Deployment
```
Recommended:
- Platform: Vercel, Netlify, AWS S3 + CloudFront

Build Process:
1. npm run build
2. Upload build/ to hosting
3. Configure routing (SPA)
4. Update API base URL

Environment Variables:
- REACT_APP_API_URL=https://api.yourdomain.com
```

### Environment Variables
```
Backend (.env):
- SECRET_KEY=your-secret-key
- DATABASE_URL=postgresql://...
- GEMINI_API_KEY=your-gemini-key
- ALLOWED_HOSTS=domain.com
- DEBUG=False

Frontend (.env):
- REACT_APP_API_URL=https://api.domain.com
```

---

## 📈 Future Enhancements

### Potential Features
1. **Real-time Chat** between users (Socket.io)
2. **Payment Gateway** integration (Razorpay/Stripe)
3. **GPS-based Land** location mapping
4. **Weather API** integration for crop recommendations
5. **Mobile App** (React Native)
6. **Email Notifications** for status updates
7. **SMS Alerts** for critical updates
8. **Analytics Dashboard** for insights
9. **Rating & Review** system
10. **Multi-tenant** architecture for different regions

---

## 💡 Technical Challenges Solved

### 1. Complex State Management
**Challenge**: Managing user authentication across multiple components
**Solution**: Context API with AuthContext for global state

### 2. Role-based Access Control
**Challenge**: Different features for different user types
**Solution**: Protected routes with role validation

### 3. AI Integration
**Challenge**: Integrating multiple AI models
**Solution**: Gemini AI for diagnosis and crop guides, TensorFlow for disease detection

### 4. Image Upload & Processing
**Challenge**: Handling large image uploads
**Solution**: Pillow for image processing, optimized storage

### 5. Dynamic Quantity Management
**Challenge**: Preventing over-booking/over-selling
**Solution**: Database-level constraints and validation in model save methods

### 6. Internationalization
**Challenge**: Supporting multiple languages
**Solution**: i18next library with translation files

### 7. Performance Optimization
**Challenge**: Smooth animations without lag
**Solution**: Framer Motion with optimized re-renders

---

## 📚 Learning Outcomes

### Technical Skills Demonstrated
1. **Full-stack Development** (Django + React)
2. **RESTful API Design** and implementation
3. **Database Design** and relationships
4. **Authentication & Authorization**
5. **AI/ML Integration** (Gemini AI, TensorFlow)
6. **State Management** (Context API)
7. **Responsive UI/UX** design
8. **Animation** libraries (Framer Motion)
9. **Internationalization** (i18next)
10. **Version Control** (Git)

### Software Engineering Practices
1. **MVC Architecture** pattern
2. **DRY Principle** (Don't Repeat Yourself)
3. **Separation of Concerns**
4. **Code Modularity** and reusability
5. **Error Handling** and validation
6. **Security Best Practices**
7. **API Documentation**
8. **Database Normalization**

---

## 🎓 Conclusion

**AgroGuide** is a comprehensive full-stack web application that demonstrates:
- Modern web development practices
- Integration of AI/ML technologies
- Complex business logic implementation
- User-centric design thinking
- Scalable architecture
- Multi-role system design

The project successfully addresses real-world agricultural challenges by providing a unified platform for farmers, landowners, machine owners, and sellers to connect, transact, and access intelligent farming tools.

---

## 📞 Project Contacts

**Developer**: [Your Name]
**Email**: [Your Email]
**GitHub**: [Your GitHub]
**Demo**: [Live Demo URL if available]

---

**Document Version**: 1.0
**Last Updated**: October 21, 2025
**Total Lines of Code**: ~15,000+ (Backend + Frontend)
**Development Time**: [Your timeframe]

---

## 📝 Quick Reference

### Start Backend:
```bash
cd AgroGuideProject
python manage.py runserver
```

### Start Frontend:
```bash
cd agroguide-frontend
npm start
```

### Access Points:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- Admin Panel: http://localhost:8000/admin

### Default Admin:
- Username: admin
- Password: [your admin password]

---

**End of Presentation Document**
