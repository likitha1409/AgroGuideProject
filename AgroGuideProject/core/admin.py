# core/admin.py

from django.contrib import admin
# Import Product
from .models import User, Land, Machine, LandRentalRequest, MachineRequest, DiseaseDiagnosis, Product

# Register your models here.
admin.site.register(User)
admin.site.register(Land)
admin.site.register(Machine)
admin.site.register(LandRentalRequest)
admin.site.register(MachineRequest)
admin.site.register(DiseaseDiagnosis)
admin.site.register(Product) # Add this line