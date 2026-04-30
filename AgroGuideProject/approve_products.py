#!/usr/bin/env python
"""
Approve all pending products in the Seeds & Pesticides Marketplace

Usage:
    cd AgroGuideProject
    python approve_products.py
"""

import os
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'agroguide.settings')
django.setup()

from core.models import Product

def approve_all_products():
    """Approve all pending products"""
    pending_products = Product.objects.filter(status='pending')
    count = pending_products.count()
    
    if count == 0:
        print("✅ No pending products to approve!")
        return
    
    print(f"\n📋 Found {count} pending products:")
    print("-" * 60)
    for product in pending_products:
        print(f"  • {product.name} (₹{product.price}) - {product.category}")
        print(f"    Seller: {product.seller.username}")
    
    print("\n" + "=" * 60)
    response = input(f"\nApprove all {count} products? (yes/no): ").strip().lower()
    
    if response in ['yes', 'y']:
        pending_products.update(status='approved')
        print(f"\n✅ Successfully approved {count} products!")
    else:
        print("\n❌ Operation cancelled.")

def show_approved_products():
    """Display all approved products"""
    approved = Product.objects.filter(status='approved')
    count = approved.count()
    
    print(f"\n📦 Total Approved Products: {count}")
    if count > 0:
        print("-" * 60)
        for product in approved:
            print(f"  ✓ {product.name} (₹{product.price}) - {product.category}")
            print(f"    Seller: {product.seller.username} | Qty: {product.quantity}")
            print()

def main():
    print("=" * 60)
    print("   SEEDS & PESTICIDES MARKETPLACE - PRODUCT APPROVAL")
    print("=" * 60)
    
    # Show current stats
    total = Product.objects.count()
    pending = Product.objects.filter(status='pending').count()
    approved = Product.objects.filter(status='approved').count()
    rejected = Product.objects.filter(status='rejected').count()
    
    print(f"\n📊 Product Statistics:")
    print(f"   Total Products: {total}")
    print(f"   ⏳ Pending: {pending}")
    print(f"   ✅ Approved: {approved}")
    print(f"   ❌ Rejected: {rejected}")
    
    if pending > 0:
        approve_all_products()
    
    show_approved_products()
    
    print("\n" + "=" * 60)
    print("✨ Done! Farmers can now see approved products.")
    print("=" * 60)

if __name__ == '__main__':
    main()
