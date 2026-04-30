#!/usr/bin/env python
"""
Create sample products for Seeds & Pesticides Marketplace

Usage:
    cd AgroGuideProject
    python create_sample_products.py
"""

import os
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'agroguide.settings')
django.setup()

from core.models import Product, User

SAMPLE_PRODUCTS = [
    {
        "name": "Organic Wheat Seeds (2300 PPM)",
        "description": "High-quality organic wheat seeds suitable for all soil types. Excellent germination rate and disease resistance.",
        "price": 500.00,
        "quantity": 100,
        "category": "seeds",
        "contact_mobile": "+919876543210"
    },
    {
        "name": "Mustard Seeds",
        "description": "Premium mustard seeds from various mustard plants (genus Brassica). Ideal for cultivation in moderate climates.",
        "price": 240.00,
        "quantity": 200,
        "category": "seeds",
        "contact_mobile": "+919876543210"
    },
    {
        "name": "Organic Neem Oil (2300 PPM)",
        "description": "100% pure cold-pressed neem oil. Natural pesticide and fungicide for organic farming.",
        "price": 550.00,
        "quantity": 75,
        "category": "pesticide",
        "contact_mobile": "+919876543210"
    },
    {
        "name": "Bio-Pesticide (Eco-Friendly)",
        "description": "Eco-friendly bio-pesticide made from natural ingredients. Safe for beneficial insects and pollinators.",
        "price": 350.00,
        "quantity": 50,
        "category": "pesticide",
        "contact_mobile": "+919876543210"
    },
    {
        "name": "Hybrid Tomato Seeds",
        "description": "High-yield hybrid tomato seeds resistant to common diseases. Suitable for both greenhouse and field cultivation.",
        "price": 320.00,
        "quantity": 150,
        "category": "seeds",
        "contact_mobile": "+919876543210"
    },
    {
        "name": "Insecticide for Caterpillars",
        "description": "Effective insecticide to control various types of caterpillars, aphids, and whiteflies. Safe for crops.",
        "price": 234.50,
        "quantity": 80,
        "category": "pesticide",
        "contact_mobile": "+919876543210"
    },
    {
        "name": "Corn Seeds - Sweet Variety",
        "description": "Premium sweet corn seeds with excellent taste. Fast growing and high yielding.",
        "price": 290.00,
        "quantity": 120,
        "category": "seeds",
        "contact_mobile": "+919876543210"
    },
    {
        "name": "Organic Fertilizer NPK",
        "description": "Organic fertilizer with balanced NPK ratio. Enriches soil and promotes healthy plant growth.",
        "price": 450.00,
        "quantity": 100,
        "category": "pesticide",
        "contact_mobile": "+919876543210"
    },
    {
        "name": "Rice Seeds - Basmati",
        "description": "Authentic Basmati rice seeds. Long grain variety with excellent aroma and taste.",
        "price": 680.00,
        "quantity": 90,
        "category": "seeds",
        "contact_mobile": "+919876543210"
    }
]

def create_sample_products(approve=False):
    """Create sample products"""
    
    # Get or create a seller
    seller = User.objects.filter(role='seller').first()
    
    if not seller:
        print("❌ No seller account found!")
        print("\nPlease create a seller account first:")
        print("  1. Run: python manage.py createsuperuser")
        print("  2. Or register a seller account via the UI")
        return
    
    print(f"✓ Using seller: {seller.username}\n")
    
    created_count = 0
    status = 'approved' if approve else 'pending'
    
    print(f"Creating products with status='{status}'...\n")
    print("-" * 60)
    
    for product_data in SAMPLE_PRODUCTS:
        # Check if product already exists
        exists = Product.objects.filter(
            name=product_data['name'],
            seller=seller
        ).exists()
        
        if exists:
            print(f"⊘ Skipped: {product_data['name']} (already exists)")
            continue
        
        # Create product
        Product.objects.create(
            seller=seller,
            status=status,
            **product_data
        )
        created_count += 1
        print(f"✓ Created: {product_data['name']} (₹{product_data['price']})")
    
    print("-" * 60)
    print(f"\n✅ Created {created_count} new products!")
    
    # Show summary
    total = Product.objects.filter(seller=seller).count()
    approved_count = Product.objects.filter(seller=seller, status='approved').count()
    pending_count = Product.objects.filter(seller=seller, status='pending').count()
    
    print(f"\n📊 Product Summary for {seller.username}:")
    print(f"   Total: {total}")
    print(f"   ✅ Approved: {approved_count}")
    print(f"   ⏳ Pending: {pending_count}")

def main():
    print("=" * 60)
    print("   SEEDS & PESTICIDES MARKETPLACE - SAMPLE DATA")
    print("=" * 60)
    print()
    
    response = input("Create products as APPROVED? (yes/no, default=no): ").strip().lower()
    approve = response in ['yes', 'y']
    
    if approve:
        print("\n✓ Products will be created with status='approved'")
        print("  → Farmers will see them immediately\n")
    else:
        print("\n✓ Products will be created with status='pending'")
        print("  → Run 'python approve_products.py' to approve them\n")
    
    create_sample_products(approve=approve)
    
    print("\n" + "=" * 60)
    if approve:
        print("✨ Done! Farmers can now browse and order products.")
    else:
        print("✨ Done! Run 'python approve_products.py' to approve them.")
    print("=" * 60)

if __name__ == '__main__':
    main()
