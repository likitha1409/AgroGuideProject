# How to Make Seeds & Pesticides Marketplace Work

## Current Issue
The Farmer Dashboard shows "9 Products Available" but when clicking, it displays "No products available at the moment."

## Root Cause
- Sellers can add products, but they start with `status='pending'`
- **Only products with `status='approved'` are shown to farmers**
- Products need admin approval before farmers can see/order them

---

## Complete Workflow

### 1️⃣ Seller Adds Products
1. Login as **Seller**
2. Go to **Seller Dashboard**
3. Click **"My Products"** or **"Add Product"**
4. Fill in the form:
   - Product Name
   - Description
   - Price (₹)
   - Quantity
   - Category (Seeds or Pesticide)
   - Contact Mobile
5. Submit → Product created with `status='pending'`

### 2️⃣ Admin Approves Products (Required!)

**Option A: Using Django Admin Panel** (Easiest)

1. Go to: `http://localhost:8000/admin/`
2. Login with superuser credentials
3. Click on **"Products"** under Core
4. Select products with status "Pending"
5. Change status to **"Approved"**
6. Save

**Option B: Using API (For developers)**

```bash
# Approve product via API
curl -X PATCH http://localhost:8000/api/products/{product_id}/update-status/ \
  -H "Authorization: Token {admin_token}" \
  -H "Content-Type: application/json" \
  -d '{"status": "approved"}'
```

**Option C: Using Python Shell**

```bash
cd AgroGuideProject
python manage.py shell
```

```python
from core.models import Product

# Approve all pending products
Product.objects.filter(status='pending').update(status='approved')

# Or approve specific product
product = Product.objects.get(id=1)
product.status = 'approved'
product.save()

# Check approved products
Product.objects.filter(status='approved').values('id', 'name', 'status')
```

### 3️⃣ Farmer Orders Products

Once products are approved:

1. Login as **Farmer**
2. Farmer Dashboard shows correct count of approved products
3. Click on **"Products Available"** card (with purple background)
4. Marketplace section opens with approved products
5. Each product shows:
   - Name
   - Description
   - Price
   - Available quantity
   - Category badge (Seeds/Pesticide)
   - Contact number
   - **"Order Now"** button
6. Click **"Order Now"**
7. Order modal opens:
   - Shows product details
   - Quantity selector (1 to available stock)
   - Total price calculation
8. Enter quantity and click **"Place Order"**
9. Order created with `status='pending'`

### 4️⃣ Seller Manages Orders

1. Login as **Seller**
2. Go to **Seller Dashboard** → **"Orders"**
3. See all incoming farmer orders
4. Update order status:
   - **Pending** → Mark as Shipped / Cancel
   - **Shipped** → Mark as Delivered

---

## Quick Fix Commands

### Create Sample Approved Products

```bash
cd AgroGuideProject
python manage.py shell
```

```python
from core.models import Product, User

# Get a seller user (or create one)
seller = User.objects.filter(role='seller').first()

if seller:
    # Create approved products directly
    Product.objects.create(
        seller=seller,
        name="Organic Wheat Seeds",
        description="High-quality organic wheat seeds suitable for all soil types",
        price=500.00,
        quantity=100,
        category="seeds",
        status="approved",  # Already approved!
        contact_mobile="+919876543210"
    )
    
    Product.objects.create(
        seller=seller,
        name="Bio-Pesticide",
        description="Eco-friendly pesticide for organic farming",
        price=350.00,
        quantity=50,
        category="pesticide",
        status="approved",
        contact_mobile="+919876543210"
    )
    
    Product.objects.create(
        seller=seller,
        name="Mustard Seeds",
        description="Premium mustard seeds from various plants",
        price=240.00,
        quantity=200,
        category="seeds",
        status="approved",
        contact_mobile="+919876543210"
    )
    
    print("✅ Created 3 approved products!")
else:
    print("❌ No seller user found. Create a seller account first.")

# Verify
print(f"\n📦 Total Approved Products: {Product.objects.filter(status='approved').count()}")
```

### Approve All Existing Pending Products

```bash
python manage.py shell
```

```python
from core.models import Product

# Approve all pending products
count = Product.objects.filter(status='pending').update(status='approved')
print(f"✅ Approved {count} products!")

# Show all approved products
for p in Product.objects.filter(status='approved'):
    print(f"- {p.name} (₹{p.price}) - {p.category}")
```

---

## API Endpoints Reference

### For Farmers
- `GET /api/products/` - Get all **approved** products
- `POST /api/orders/create/` - Place order
- `GET /api/my-orders/` - View order history

### For Sellers
- `GET /api/my-products/` - Get seller's products (all statuses)
- `POST /api/my-products/` - Add new product (status=pending)
- `PUT /api/my-products/{id}/` - Update product
- `DELETE /api/my-products/{id}/` - Delete product
- `GET /api/pending-products/` - View pending products
- `GET /api/my-sales/` - View orders
- `PATCH /api/orders/{id}/update-status/` - Update order status

### For Admins
- `GET /api/pending-products/` - View products awaiting approval
- `PATCH /api/products/{id}/update-status/` - Approve/Reject product
  ```json
  {
    "status": "approved",
    "rejection_reason": "Optional reason if rejecting"
  }
  ```

---

## Status Flow Diagram

```
PRODUCT LIFECYCLE:
Seller adds product → status='pending'
                           ↓
                  Admin reviews
                     ↙         ↘
          status='approved'   status='rejected'
                ↓                      ↓
       Visible to farmers        Hidden from farmers
                ↓
     Farmer places order
                ↓
       ORDER LIFECYCLE:
          status='pending'
                ↓
       Seller marks shipped
          status='shipped'
                ↓
       Seller marks delivered
          status='delivered'
```

---

## Troubleshooting

### "No products available" even after adding products

**Problem:** Products exist but have `status='pending'`

**Solution:** 
```python
# Check product statuses
python manage.py shell
from core.models import Product
Product.objects.all().values('id', 'name', 'status')

# Approve them
Product.objects.filter(status='pending').update(status='approved')
```

### Can't access Django Admin

**Create superuser:**
```bash
cd AgroGuideProject
python manage.py createsuperuser
# Enter username, email, password
```

Then access: `http://localhost:8000/admin/`

### Products show in stats but not in marketplace

**Check filter logic:**
- `stats.totalProducts` counts ALL products
- Marketplace only shows `status='approved'` products
- This is correct behavior for quality control

---

## Testing the Complete Flow

### Step-by-Step Test

1. **Create Seller Account**
   - Register as seller
   - Login to Seller Dashboard

2. **Add Products**
   - Add 3-5 products
   - All will be `status='pending'`

3. **Approve Products** (Choose one method)
   - Django Admin: Change status to 'approved'
   - Python Shell: Run approval script
   - API: PATCH request with admin token

4. **Test Farmer View**
   - Login as Farmer
   - Click "Products Available" (should show approved count)
   - See product list with "Order Now" buttons

5. **Place Order**
   - Click "Order Now"
   - Enter quantity
   - Submit order

6. **Manage Order (Seller)**
   - Login as Seller
   - Go to Orders tab
   - Mark as Shipped → Delivered

7. **View Order (Farmer)**
   - Login as Farmer
   - Go to "My Orders"
   - See order status updates

---

## Summary

**Why products don't show:**
- ❌ Products need admin approval
- ✅ Only `status='approved'` products visible to farmers

**Quick Fix:**
```python
# Run this in Python shell
Product.objects.filter(status='pending').update(status='approved')
```

**Complete Solution:**
1. Set up Django admin access
2. Create approval workflow
3. Or auto-approve for testing: Modify `SellerProductListCreateView.perform_create()` to set `status='approved'` automatically

---

## Auto-Approve for Testing (Optional)

To skip admin approval during development:

**Edit:** `core/views.py`

```python
class SellerProductListCreateView(generics.ListCreateAPIView):
    # ... existing code ...
    
    def perform_create(self, serializer):
        # Auto-approve for testing (remove in production!)
        serializer.save(seller=self.request.user, status='approved')
```

**Note:** Remove this in production! Products should be reviewed by admins for quality control.
