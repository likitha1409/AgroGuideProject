# core/urls.py

from django.urls import path
from knox import views as knox_views
from .views import (
    # User Authentication
    RegisterView, LoginView,
    # Land Rentals
    LandListView, LandDetailView, RentalRequestCreateView,
    LandOwnerListCreateView, LandOwnerDetailView,
    LandOwnerRequestListView, RentalRequestUpdateView, FarmerLandRequestListView,
    # Machine Rentals
    MachineListView, MachineRequestCreateView, MachineOwnerRequestListView,
    MachineOwnerListCreateView, MachineOwnerDetailView,
    MachineRequestUpdateView, FarmerMachineRequestListView,
    # Seeds & Pesticides Marketplace
    ProductListView, SellerProductListCreateView, OrderCreateView,
    SellerOrderListView, OrderUpdateView, FarmerOrderListView,
    SellerProductDetailView,
    PendingProductListView, ProductStatusUpdateView,
    # Crop Selling
    FarmerCropListCreateView, FarmerCropDetailView, CropListView, PurchaseRequestCreateView,
    FarmerPurchaseRequestListView, PurchaseRequestUpdateView, BuyerPurchaseRequestListView,
    # Intelligent Tools
    DiseaseDiagnosisCreateView, CropGuideView,
    UserProfileView,
)

urlpatterns = [
    # --- User Authentication ---
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='knox_login'),
    path('logout/', knox_views.LogoutView.as_view(), name='knox_logout'),
    path('logoutall/', knox_views.LogoutAllView.as_view(), name='knox_logoutall'),

    # --- Land Rentals ---
    path('lands/', LandListView.as_view(), name='land-list'),
    path('lands/<int:pk>/', LandDetailView.as_view(), name='land-detail'),
    path('my-lands/', LandOwnerListCreateView.as_view(), name='my-lands'),
    path('my-lands/<int:pk>/', LandOwnerDetailView.as_view(), name='my-land-detail'),
    path('requests/create/', RentalRequestCreateView.as_view(), name='request-create'),
    path('my-land-requests/', LandOwnerRequestListView.as_view(), name='my-land-requests'),
    path('requests/<int:pk>/update-status/', RentalRequestUpdateView.as_view(), name='request-update'),
    path('my-sent-land-requests/', FarmerLandRequestListView.as_view(), name='my-sent-land-requests'),

    # --- Machine Rentals ---
    path('machines/', MachineListView.as_view(), name='machine-list'),
    path('machine-requests/create/', MachineRequestCreateView.as_view(), name='machine-request-create'),
    path('my-machine-requests/', MachineOwnerRequestListView.as_view(), name='my-machine-requests'),
    path('my-machines/', MachineOwnerListCreateView.as_view(), name='my-machines'),
    path('my-machines/<int:pk>/', MachineOwnerDetailView.as_view(), name='my-machine-detail'),
    path('machine-requests/<int:pk>/update-status/', MachineRequestUpdateView.as_view(), name='machine-request-update'),
    path('my-sent-machine-requests/', FarmerMachineRequestListView.as_view(), name='my-sent-machine-requests'),

    # --- Seeds & Pesticides Marketplace ---
    path('products/', ProductListView.as_view(), name='product-list'),
    path('my-products/', SellerProductListCreateView.as_view(), name='my-products'),
    path('my-products/<int:pk>/', SellerProductDetailView.as_view(), name='my-product-detail'),
    path('pending-products/', PendingProductListView.as_view(), name='pending-products'),
    path('products/<int:pk>/update-status/', ProductStatusUpdateView.as_view(), name='product-update-status'),
    path('orders/create/', OrderCreateView.as_view(), name='order-create'),
    path('my-sales/', SellerOrderListView.as_view(), name='my-sales'),
    path('orders/<int:pk>/update-status/', OrderUpdateView.as_view(), name='order-update'),
    path('my-orders/', FarmerOrderListView.as_view(), name='my-orders'),

    # --- Crop Selling ---
    path('my-crops/', FarmerCropListCreateView.as_view(), name='my-crops'),
    path('my-crops/<int:pk>/', FarmerCropDetailView.as_view(), name='my-crop-detail'),
    path('crops/', CropListView.as_view(), name='crop-list'),
    path('purchase-requests/create/', PurchaseRequestCreateView.as_view(), name='purchase-request-create'),
    path('my-crop-sales/', FarmerPurchaseRequestListView.as_view(), name='my-crop-sales'),
    path('purchase-requests/<int:pk>/update-status/', PurchaseRequestUpdateView.as_view(), name='purchase-request-update'),
    path('my-purchase-requests/', BuyerPurchaseRequestListView.as_view(), name='my-purchase-requests'),

    # --- Intelligent Tools ---
    path('diagnose/', DiseaseDiagnosisCreateView.as_view(), name='diagnose-create'),
    path('crop-guide/', CropGuideView.as_view(), name='crop-guide'),
    # Current user profile
    path('me/', UserProfileView.as_view(), name='user-profile'),
]