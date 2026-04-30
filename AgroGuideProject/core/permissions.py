from rest_framework import permissions

class IsRequestOwner(permissions.BasePermission):
    """
    Custom permission to only allow the owner of a land request to edit it.
    """
    def has_object_permission(self, request, view, obj):
        # Write permissions are only allowed to the owner of the land this request targets.
        # LandRentalRequest doesn't have an 'owner' attribute; the land's owner is the correct check.
        return getattr(getattr(obj, 'land', None), 'owner', None) == request.user

# Add this new permission class
class IsMachineRequestOwner(permissions.BasePermission):
    """
    Custom permission to only allow the owner of a machine to edit its requests.
    """
    def has_object_permission(self, request, view, obj):
        # Write permissions are only allowed to the owner of the machine linked to the request.
        return obj.machine.owner == request.user
    

class IsOrderSeller(permissions.BasePermission):
    """
    Custom permission to only allow the seller of a product to edit its orders.
    """
    def has_object_permission(self, request, view, obj):
        # Write permissions are only allowed to the seller of the product in the order.
        # Log the seller and request user for debugging
        print(f"Seller: {obj.product.seller}, Request User: {request.user}")
        return obj.product.seller == request.user
    
class IsCropOwner(permissions.BasePermission):
    """
    Custom permission to only allow the farmer who owns a crop to edit its purchase requests.
    """
    def has_object_permission(self, request, view, obj):
        return obj.crop.farmer == request.user


class IsLandOwner(permissions.BasePermission):
    """
    Permission to allow only the owner of a land to edit or delete it.
    """
    def has_object_permission(self, request, view, obj):
        return getattr(obj, 'owner', None) == request.user