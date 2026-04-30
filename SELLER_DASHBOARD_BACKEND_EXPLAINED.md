# Seller Dashboard - Backend System Explanation

## 🎯 Overview

The **Seller Dashboard Backend** manages a **Seeds & Pesticides Marketplace** where:
- **Sellers** list agricultural products (seeds, pesticides)
- **Farmers** browse and order products
- **Admin approval workflow** ensures quality control
- **Order management system** tracks purchases and deliveries

---

## 📦 System Architecture

### 1. Database Models (`core/models.py`)

#### **Product Model** (Lines 115-133)

```python
class Product(models.Model):
    CATEGORY_CHOICES = (('seeds', 'Seeds'), ('pesticide', 'Pesticide'))
    
    seller = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'role': 'seller'})
    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    quantity = models.PositiveIntegerField(default=1)  # Available units
    category = models.CharField(max_length=10, choices=CATEGORY_CHOICES)
    contact_mobile = models.CharField(max_length=15, default='N/A', blank=True)
    
    # Admin Approval Workflow
    STATUS_CHOICES = (('pending', 'Pending'), ('approved', 'Approved'), ('rejected', 'Rejected'))
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    rejection_reason = models.TextField(blank=True, null=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
```

**Key Features:**
- `seller` FK - Only seller-role users can create products
- `category` - Seeds or Pesticides (dropdown)
- `quantity` - Inventory tracking
- `status` - Approval workflow (pending → approved/rejected)
- `rejection_reason` - Admin can explain why product was rejected
- `contact_mobile` - Seller's phone number for buyers

**Purpose:**
This model represents agricultural products that sellers want to sell to farmers.

---

#### **Order Model** (Lines 134-148)

```python
class Order(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('shipped', 'Shipped'),
        ('delivered', 'Delivered'),
        ('cancelled', 'Cancelled')
    )
    
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    farmer = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'role': 'farmer'})
    quantity = models.PositiveIntegerField(default=1)
    total_price = models.DecimalField(max_digits=10, decimal_places=2, blank=True)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    
    def save(self, *args, **kwargs):
        # Auto-calculate total price
        self.total_price = self.product.price * self.quantity
        super().save(*args, **kwargs)
```

**Key Features:**
- Links `product` (from seller) to `farmer` (buyer)
- Auto-calculates `total_price` in save method
- Status tracking: pending → shipped → delivered
- Cancellation support

**Purpose:**
Tracks farmer purchases of seller products with delivery status.

---

## 🔗 API Endpoints (`core/urls.py`)

| Endpoint | Method | View | Purpose |
|----------|--------|------|---------|
| `/api/products/` | GET | ProductListView | Browse all approved products (farmers) |
| `/api/my-products/` | GET | SellerProductListCreateView | List seller's own products |
| `/api/my-products/` | POST | SellerProductListCreateView | Add new product (seller) |
| `/api/my-products/<id>/` | GET | SellerProductDetailView | Get single product details |
| `/api/my-products/<id>/` | PUT/PATCH | SellerProductDetailView | Update product |
| `/api/my-products/<id>/` | DELETE | SellerProductDetailView | Delete product |
| `/api/pending-products/` | GET | PendingProductListView | View pending products (admin/seller) |
| `/api/products/<id>/update-status/` | PATCH | ProductStatusUpdateView | Approve/reject product (admin) |
| `/api/orders/create/` | POST | OrderCreateView | Create order (farmer) |
| `/api/my-sales/` | GET | SellerOrderListView | View incoming orders (seller) |
| `/api/orders/<id>/update-status/` | PATCH | OrderUpdateView | Update order status (seller) |
| `/api/my-orders/` | GET | FarmerOrderListView | View own orders (farmer) |

---

## 🎓 Views Explained (`core/views.py`)

### 1. **ProductListView** (Line 309)
```python
class ProductListView(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
```

**Purpose:** Public marketplace - shows all products  
**Access:** Any authenticated user  
**Use Case:** Farmers browse available seeds/pesticides

---

### 2. **SellerProductListCreateView** (Lines 313-321)
```python
class SellerProductListCreateView(generics.ListCreateAPIView):
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Product.objects.filter(seller=self.request.user)

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)
```

**Purpose:** Seller's product management dashboard  
**GET:** Returns only logged-in seller's products  
**POST:** Creates new product with auto-assigned seller  
**Access:** Authenticated sellers only  

**Example POST:**
```json
{
  "name": "Premium Tomato Seeds",
  "description": "Hybrid variety with high yield",
  "price": 150,
  "quantity": 100,
  "category": "seeds",
  "contact_mobile": "9876543210"
}
```

**Response:**
```json
{
  "id": 1,
  "seller": {
    "id": 5,
    "username": "seller_store",
    "email": "seller@example.com"
  },
  "name": "Premium Tomato Seeds",
  "price": "150.00",
  "quantity": 100,
  "category": "seeds",
  "status": "pending",  // Awaiting admin approval
  "created_at": "2025-01-20T10:30:00Z"
}
```

---

### 3. **PendingProductListView** (Lines 324-336)
```python
class PendingProductListView(generics.ListAPIView):
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        # Admin sees all pending products
        if getattr(user, 'is_staff', False):
            return Product.objects.filter(status='pending')
        # Sellers only see their own pending products
        return Product.objects.filter(seller=user, status='pending')
```

**Purpose:** Show products awaiting approval  
**For Admins:** All pending products across all sellers  
**For Sellers:** Only their own pending products  
**Use Case:** Seller checks approval status of new listings

---

### 4. **ProductStatusUpdateView** (Lines 339-350)
```python
class ProductStatusUpdateView(generics.UpdateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductStatusUpdateSerializer
    permission_classes = [permissions.IsAuthenticated, permissions.IsAdminUser]

    def perform_update(self, serializer):
        instance = serializer.save()
        # Future: Send notification to seller
```

**Purpose:** Admin approves or rejects products  
**Access:** Admin/Staff only  
**Fields:** `status`, `rejection_reason`

**Example PATCH:**
```json
{
  "status": "approved"
}
```
or
```json
{
  "status": "rejected",
  "rejection_reason": "Insufficient product details"
}
```

---

### 5. **SellerProductDetailView** (Lines 353-359)
```python
class SellerProductDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Product.objects.filter(seller=self.request.user)
```

**Purpose:** Seller's individual product CRUD operations  
**GET:** Retrieve single product  
**PUT/PATCH:** Update product details  
**DELETE:** Remove product  
**Security:** Only product owner can access

---

### 6. **OrderCreateView** (Lines 361-376)
```python
class OrderCreateView(generics.CreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        product_id = self.request.data.get('product')
        product = Product.objects.get(id=product_id)
        serializer.save(farmer=self.request.user, product=product)
```

**Purpose:** Farmer places order for a product  
**Access:** Authenticated farmers  
**Auto-assigns:** Farmer from logged-in user  
**Auto-calculates:** Total price (product.price × quantity)

**Example POST:**
```json
{
  "product": 1,
  "quantity": 5
}
```

**Response:**
```json
{
  "id": 10,
  "product": 1,
  "farmer": {
    "id": 8,
    "username": "farmer_john"
  },
  "quantity": 5,
  "total_price": "750.00",  // Auto-calculated: 150 × 5
  "status": "pending",
  "created_at": "2025-01-21T14:00:00Z"
}
```

---

### 7. **SellerOrderListView** (Lines 378-383)
```python
class SellerOrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(product__seller=self.request.user)
```

**Purpose:** Seller views all orders for their products  
**Filter:** Orders where `product.seller` = logged-in user  
**Use Case:** Seller checks incoming orders to fulfill

**Example Response:**
```json
[
  {
    "id": 10,
    "product": {
      "id": 1,
      "name": "Premium Tomato Seeds"
    },
    "farmer": {
      "id": 8,
      "username": "farmer_john",
      "email": "john@farm.com"
    },
    "quantity": 5,
    "total_price": "750.00",
    "status": "pending",
    "created_at": "2025-01-21T14:00:00Z"
  }
]
```

---

### 8. **OrderUpdateView** (Lines 385-390)
```python
class OrderUpdateView(generics.UpdateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderStatusUpdateSerializer
    permission_classes = [permissions.IsAuthenticated, IsOrderSeller]
```

**Purpose:** Seller updates order delivery status  
**Access:** Only seller who owns the product  
**Fields:** `status` (pending → shipped → delivered)

**Example PATCH:**
```json
{
  "status": "shipped"
}
```

---

## 🔐 Permissions (`core/permissions.py`)

### **IsOrderSeller** (Lines 22-29)
```python
class IsOrderSeller(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        # Only product seller can update order
        return obj.product.seller == request.user
```

**Purpose:** Prevents sellers from modifying other sellers' orders  
**Used in:** OrderUpdateView

---

## 📊 Serializers (`core/serializers.py`)

### **ProductSerializer** (Lines 189-194)
```python
class ProductSerializer(serializers.ModelSerializer):
    seller = OwnerSerializer(read_only=True)

    class Meta:
        model = Product
        fields = ['id', 'seller', 'name', 'description', 'price', 
                  'quantity', 'category', 'contact_mobile', 
                  'status', 'rejection_reason', 'created_at']
```

**Features:**
- Nested `seller` details with OwnerSerializer
- All fields exposed for complete product info
- `seller` read-only (auto-assigned in view)

---

### **ProductStatusUpdateSerializer** (Lines 196-199)
```python
class ProductStatusUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ['status', 'rejection_reason']
```

**Purpose:** Admin-only status changes  
**Fields:** Only status and rejection reason

---

### **OrderSerializer** (Lines 201-210)
```python
class OrderSerializer(serializers.ModelSerializer):
    farmer = OwnerSerializer(read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'product', 'farmer', 'quantity', 
                  'total_price', 'status', 'created_at']
        read_only_fields = ['farmer', 'total_price']
```

**Features:**
- Nested farmer details
- `total_price` read-only (auto-calculated)
- `farmer` read-only (auto-assigned)

---

## 🔄 Complete User Flows

### **Flow 1: Seller Lists a Product**

1. **Seller logs in** → Dashboard
2. **POST `/api/my-products/`:**
   ```json
   {
     "name": "Pesticide XYZ",
     "description": "Effective against pests",
     "price": 200,
     "quantity": 50,
     "category": "pesticide",
     "contact_mobile": "9876543210"
   }
   ```
3. **Backend:**
   - Creates product with `status='pending'`
   - Auto-assigns `seller=request.user`
4. **Response:** Product object with status "pending"
5. **Admin reviews** → Approves or rejects
6. **If approved:** Product appears in public marketplace

---

### **Flow 2: Admin Approves Product**

1. **Admin logs in** → Views pending products
2. **GET `/api/pending-products/`** → Lists all pending
3. **Selects product to approve**
4. **PATCH `/api/products/1/update-status/`:**
   ```json
   {
     "status": "approved"
   }
   ```
5. **Backend:** Updates product status
6. **Product now visible** in public marketplace

---

### **Flow 3: Farmer Orders Product**

1. **Farmer browses** → GET `/api/products/`
2. **Sees approved products** (status='approved')
3. **Selects "Premium Tomato Seeds" (₹150, Qty: 100)**
4. **POST `/api/orders/create/`:**
   ```json
   {
     "product": 1,
     "quantity": 5
   }
   ```
5. **Backend:**
   - Creates order with `farmer=request.user`
   - Calculates `total_price = 150 × 5 = ₹750`
   - Sets `status='pending'`
6. **Order appears in:**
   - Farmer's orders: GET `/api/my-orders/`
   - Seller's sales: GET `/api/my-sales/`

---

### **Flow 4: Seller Ships Order**

1. **Seller checks orders** → GET `/api/my-sales/`
2. **Sees farmer's order** (status: pending)
3. **Prepares shipment**
4. **PATCH `/api/orders/10/update-status/`:**
   ```json
   {
     "status": "shipped"
   }
   ```
5. **Backend:** Updates order status
6. **Farmer sees update** in their orders list

---

## 🎯 Key Features Summary

### **For Sellers:**
✅ Add products (seeds/pesticides)  
✅ View own product listings  
✅ Edit product details  
✅ Delete products  
✅ Check approval status  
✅ View incoming orders  
✅ Update order delivery status  
✅ Track sales

### **For Farmers:**
✅ Browse approved products  
✅ Place orders  
✅ Track order status  
✅ Contact sellers (via mobile number)

### **For Admins:**
✅ Review pending products  
✅ Approve/reject products  
✅ Provide rejection reasons  
✅ Moderate marketplace quality

---

## 🔍 Database Relationships

```
User (Seller) ──1:N──> Product ──1:N──> Order <──N:1── User (Farmer)
    ↑                      ↑                              ↑
    |                      |                              |
Role: seller          Status: pending/             Role: farmer
                      approved/rejected
```

**Explanation:**
- One seller can have many products
- One product can have many orders
- One farmer can place many orders
- Orders link sellers (via product) to farmers

---

## 🚨 Security Features

### 1. **Role-Based Access**
```python
limit_choices_to={'role': 'seller'}  # Only sellers create products
limit_choices_to={'role': 'farmer'}  # Only farmers create orders
```

### 2. **Ownership Checks**
```python
Product.objects.filter(seller=self.request.user)  # Only see own products
Order.objects.filter(product__seller=self.request.user)  # Only see own sales
```

### 3. **Admin-Only Actions**
```python
permission_classes = [permissions.IsAuthenticated, permissions.IsAdminUser]
```

### 4. **Custom Permissions**
```python
class IsOrderSeller(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.product.seller == request.user
```

---

## 📈 Status Workflows

### **Product Status:**
```
Seller creates product
         ↓
   status='pending'
         ↓
   Admin reviews
    ↙         ↘
approved    rejected
    ↓            ↓
Visible    Not visible
in market   (with reason)
```

### **Order Status:**
```
Farmer places order
         ↓
   status='pending'
         ↓
  Seller ships
         ↓
   status='shipped'
         ↓
  Farmer receives
         ↓
  status='delivered'

(Can be cancelled at any stage)
```

---

## 🧪 Testing Examples

### Test 1: Create Product
```bash
curl -X POST http://localhost:8000/api/my-products/ \
  -H "Authorization: Token YOUR_SELLER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Wheat Seeds",
    "description": "High quality",
    "price": 100,
    "quantity": 200,
    "category": "seeds",
    "contact_mobile": "9876543210"
  }'
```

### Test 2: View Pending Products (Seller)
```bash
curl http://localhost:8000/api/pending-products/ \
  -H "Authorization: Token YOUR_SELLER_TOKEN"
```

### Test 3: Approve Product (Admin)
```bash
curl -X PATCH http://localhost:8000/api/products/1/update-status/ \
  -H "Authorization: Token YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status": "approved"}'
```

### Test 4: Farmer Places Order
```bash
curl -X POST http://localhost:8000/api/orders/create/ \
  -H "Authorization: Token YOUR_FARMER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "product": 1,
    "quantity": 5
  }'
```

### Test 5: Seller Views Orders
```bash
curl http://localhost:8000/api/my-sales/ \
  -H "Authorization: Token YOUR_SELLER_TOKEN"
```

### Test 6: Seller Updates Order Status
```bash
curl -X PATCH http://localhost:8000/api/orders/1/update-status/ \
  -H "Authorization: Token YOUR_SELLER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status": "shipped"}'
```

---

## 📝 Summary

Your **Seller Dashboard Backend** is a complete **Seeds & Pesticides Marketplace** with:

✅ **Product Management** (CRUD with approval workflow)  
✅ **Order System** (Farmers buy from sellers)  
✅ **Admin Moderation** (Quality control)  
✅ **Status Tracking** (Products: pending/approved/rejected, Orders: pending/shipped/delivered)  
✅ **Security** (Role-based access, ownership checks)  
✅ **Auto-calculations** (Total price in orders)  

**The system connects sellers of agricultural products with farmers who need them! 🌾🛒**
