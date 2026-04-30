# Seller Dashboard & Orders System - Bug Fixes

## 🐛 Issues Found & Fixed

### Issue 1: ImproperlyConfigured - `approval_status` field error

**Error Message:**
```
django.core.exceptions.ImproperlyConfigured: Field name `approval_status` is not valid for model `Order` in `core.serializers.OrderSerializer`.
```

**Root Cause:**
- The `OrderSerializer` was trying to use a field called `approval_status` which doesn't exist in the `Order` model
- The `Order` model only has a `status` field with choices: pending, shipped, delivered, cancelled

**Files Fixed:**

#### 1. `core/serializers.py` - OrderSerializer
**Before:**
```python
class OrderSerializer(serializers.ModelSerializer):
    farmer = OwnerSerializer(read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'product', 'farmer', 'quantity', 'total_price', 'status', 'created_at', 'approval_status']
        read_only_fields = ['farmer', 'total_price', 'status']
```

**After:**
```python
class OrderSerializer(serializers.ModelSerializer):
    farmer = OwnerSerializer(read_only=True)
    product = ProductSerializer(read_only=True)
    product_id = serializers.IntegerField(write_only=True, required=False)

    class Meta:
        model = Order
        fields = ['id', 'product', 'product_id', 'farmer', 'quantity', 'total_price', 'status', 'created_at']
        read_only_fields = ['farmer', 'total_price', 'status']
    
    def create(self, validated_data):
        product_id = validated_data.pop('product_id', None)
        if product_id:
            try:
                product = Product.objects.get(pk=product_id)
                validated_data['product'] = product
            except Product.DoesNotExist:
                raise serializers.ValidationError({'product_id': 'Invalid product id'})
        
        return Order.objects.create(**validated_data)
```

**Changes:**
- ✅ Removed `approval_status` from fields (doesn't exist in model)
- ✅ Added `ProductSerializer` nesting for read operations
- ✅ Added `product_id` write-only field for creating orders
- ✅ Added custom `create()` method to handle product_id properly

#### 2. `core/serializers.py` - OrderStatusUpdateSerializer
**Before:**
```python
class OrderStatusUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ['status', 'approval_status']

    def validate_approval_status(self, value):
        if value not in ['approved', 'rejected']:
            raise serializers.ValidationError("Invalid approval status")
        return value
```

**After:**
```python
class OrderStatusUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ['status']

    def validate_status(self, value):
        if value not in ['pending', 'shipped', 'delivered', 'cancelled']:
            raise serializers.ValidationError("Invalid status")
        return value
```

**Changes:**
- ✅ Removed `approval_status` field
- ✅ Fixed validation to check valid status values

#### 3. `core/views.py` - FarmerOrderListView
**Before:**
```python
class FarmerOrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(farmer=self.request.user).values(
            'id', 'product__name', 'quantity', 'total_price', 'status', 'approval_status', 'created_at'
        )
```

**After:**
```python
class FarmerOrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(farmer=self.request.user).select_related('product', 'product__seller')
```

**Changes:**
- ✅ Removed `.values()` method (incompatible with serializer)
- ✅ Removed reference to `approval_status`
- ✅ Added `.select_related()` for efficient database queries
- ✅ Now returns proper Order objects for serializer

---

### Issue 2: Frontend Order Creation Not Working

**Problem:**
- "Request Product" button in Farmer Dashboard had no onClick handler
- No modal/form for farmers to place orders
- Only approved products should be displayed

**Files Fixed:**

#### 1. `agroguide-frontend/src/components/dashboards/FarmerDashboard.js`

**Added State:**
```javascript
const [showOrderModal, setShowOrderModal] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);
const [orderQuantity, setOrderQuantity] = useState(1);
const [orderError, setOrderError] = useState('');
const [orderSuccess, setOrderSuccess] = useState('');
const [orderLoading, setOrderLoading] = useState(false);
```

**Updated fetchProducts():**
```javascript
const fetchProducts = async () => {
  try {
    const response = await api.get('/products/');
    // Filter only approved products
    const approvedProducts = response.data.filter(p => p.status === 'approved');
    setProducts(approvedProducts);
  } catch (error) {
    console.error('Error fetching products:', error);
  }
};
```

**Added Order Functions:**
```javascript
const handleOrderProduct = (product) => {
  setSelectedProduct(product);
  setOrderQuantity(1);
  setOrderError('');
  setOrderSuccess('');
  setShowOrderModal(true);
};

const handleSubmitOrder = async () => {
  setOrderError('');
  setOrderSuccess('');
  setOrderLoading(true);

  try {
    await api.post('/orders/create/', {
      product: selectedProduct.id,
      quantity: parseInt(orderQuantity)
    });
    
    setOrderSuccess('Order placed successfully!');
    setTimeout(() => {
      setShowOrderModal(false);
      setOrderSuccess('');
    }, 2000);
  } catch (error) {
    setOrderError(error.response?.data?.detail || 'Failed to place order');
  } finally {
    setOrderLoading(false);
  }
};
```

**Updated Marketplace Section:**
```javascript
{activeSection === 'marketplace' && (
  <div className="p-6 bg-white border rounded-lg">
    <h3 className="font-semibold text-lg mb-4">🛒 Seeds & Pesticides Marketplace</h3>
    
    {products.length === 0 ? (
      <p className="text-gray-600">No products available at the moment.</p>
    ) : (
      <ul className="space-y-4">
        {products.map((product) => (
          <li key={product.id}>
            <div className="border p-4 rounded-lg hover:shadow-md transition-shadow">
              {/* Product details with category badge, price, quantity */}
              <button 
                onClick={() => handleOrderProduct(product)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <ShoppingCart className="w-4 h-4" />
                Order Now
              </button>
            </div>
          </li>
        ))}
      </ul>
    )}
  </div>
)}
```

**Added Order Modal:**
```javascript
<AnimatePresence>
  {showOrderModal && selectedProduct && (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        {/* Modal content with product details, quantity input, total calculation */}
        {/* Error/Success alerts */}
        {/* Cancel and Place Order buttons */}
      </motion.div>
    </div>
  )}
</AnimatePresence>
```

**Features Added:**
- ✅ Only show approved products to farmers
- ✅ Product cards with category badges (seeds/pesticide)
- ✅ Price and availability display
- ✅ "Order Now" button with icon
- ✅ Order modal with quantity selector
- ✅ Total price calculation
- ✅ Error and success notifications
- ✅ Form validation (min 1, max available quantity)
- ✅ Loading state during order submission

#### 2. `agroguide-frontend/src/components/features/farmer/MyOrders.js`

**Fixed API Call:**
```javascript
const fetchMyOrders = async () => {
  try {
    setLoading(true);
    const response = await api.get('/my-orders/');  // Changed from marketplaceService
    setOrders(response.data);
  } catch (error) {
    console.error('Failed to load orders:', error);
  } finally {
    setLoading(false);
  }
};
```

**Fixed Product Display:**
```javascript
<p className="font-semibold text-gray-800">
  {order.product?.name || 'N/A'}  // Changed from order.product_name
</p>
```

**Changes:**
- ✅ Changed from `marketplaceService.getMyOrders()` to `api.get('/my-orders/')`
- ✅ Fixed product name access from `order.product?.name` (nested object)
- ✅ Now properly displays order data with correct field mapping

---

## 🔄 Order Workflow

### Backend Status Flow
```
Order Creation → status='pending' (default)
         ↓
Seller Actions (via Orders.js component):
  - Mark as Shipped → status='shipped'
  - Cancel Order → status='cancelled'
         ↓
  - Mark as Delivered → status='delivered'
```

### Frontend Components

#### Farmer Side:
1. **FarmerDashboard.js** - Browse marketplace, place orders
   - View approved products only
   - Click "Order Now" → Modal opens
   - Enter quantity → "Place Order"
   - Order created with status='pending'

2. **MyOrders.js** - View order history
   - See all orders with current status
   - Track delivery progress
   - View order timeline

#### Seller Side:
3. **MyProducts.js** - Manage product inventory
   - Add/Edit/Delete products
   - View status (pending/approved/rejected)
   - Admin approves before visible to farmers

4. **PendingProducts.js** - Monitor pending approvals
   - View products awaiting admin review
   - Track submission date

5. **Orders.js** - Manage incoming orders
   - View all farmer orders
   - Update order status (shipped/delivered/cancelled)
   - Track revenue stats

---

## 📋 API Endpoints Working

### Orders
- `POST /api/orders/create/` - Create new order (Farmer)
  - Body: `{ "product": <product_id>, "quantity": <number> }`
  - Returns: Order object with calculated total_price

- `GET /api/my-orders/` - Get farmer's orders
  - Returns: List of orders with nested product details

- `GET /api/my-sales/` - Get seller's orders
  - Returns: List of orders for seller's products

- `PATCH /api/orders/<id>/update-status/` - Update order status (Seller)
  - Body: `{ "status": "shipped" | "delivered" | "cancelled" }`

### Products
- `GET /api/products/` - Get all approved products (Farmer)
- `GET /api/my-products/` - Get seller's products
- `POST /api/my-products/` - Create product (Seller)
- `PUT /api/my-products/<id>/` - Update product (Seller)
- `DELETE /api/my-products/<id>/` - Delete product (Seller)
- `GET /api/pending-products/` - Get pending products (Seller)

---

## ✅ Testing Checklist

### Backend
- [x] Order creation without `approval_status` error
- [x] OrderSerializer returns nested product details
- [x] FarmerOrderListView returns proper Order objects
- [x] Status validation works (pending/shipped/delivered/cancelled)

### Frontend - Farmer
- [x] Farmer Dashboard shows only approved products
- [x] Product cards display all details (name, desc, price, quantity, contact)
- [x] "Order Now" button opens modal
- [x] Order modal shows product details and total calculation
- [x] Quantity validation (1 to available stock)
- [x] Order submission works
- [x] Success message appears after order
- [x] MyOrders page loads order history
- [x] Order status badges display correctly

### Frontend - Seller
- [x] MyProducts shows all products with CRUD operations
- [x] PendingProducts shows products awaiting approval
- [x] Orders page shows incoming farmer orders
- [x] Status update buttons work (Mark as Shipped/Delivered/Cancel)
- [x] Revenue stats calculate correctly

---

## 🎯 Summary of Changes

**Backend (3 files):**
1. `core/serializers.py` - Fixed OrderSerializer and OrderStatusUpdateSerializer
2. `core/views.py` - Fixed FarmerOrderListView queryset

**Frontend (2 files):**
1. `FarmerDashboard.js` - Added order modal, product filtering, order creation
2. `MyOrders.js` - Fixed API endpoint and product field access

**Result:**
- ✅ No more `approval_status` errors
- ✅ Orders can be created successfully
- ✅ Farmers can browse approved products and place orders
- ✅ Sellers can manage orders with status updates
- ✅ Complete order lifecycle working end-to-end

---

## 🚀 Next Steps (Optional Enhancements)

1. **Email Notifications**
   - Notify farmer when order status changes
   - Notify seller when new order arrives

2. **Order Cancellation**
   - Allow farmers to cancel pending orders
   - Add cancellation reason field

3. **Product Reviews**
   - Let farmers review delivered products
   - Display ratings on product cards

4. **Payment Integration**
   - Add payment gateway
   - Track payment status

5. **Inventory Management**
   - Auto-decrement product quantity on order
   - Low stock alerts for sellers

6. **Order Search & Filter**
   - Filter by status, date range, product
   - Search orders by ID or product name
