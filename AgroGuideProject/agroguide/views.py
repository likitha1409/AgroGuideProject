# core/views.py

# ---------------------------------------------------------------------------
# IMPORTS
# ---------------------------------------------------------------------------
import io
import os
import numpy as np
import google.generativeai as genai
from PIL import Image
from datetime import datetime

from django.conf import settings
from django.contrib.auth import login
from django.http import HttpResponse
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt

from knox.views import LoginView as KnoxLoginView

from rest_framework import generics, permissions, status, serializers
from rest_framework.authtoken.serializers import AuthTokenSerializer
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import Paragraph
from reportlab.pdfgen import canvas

try:
    from tensorflow.keras.models import load_model
    from tensorflow.keras.preprocessing.image import img_to_array
except Exception:
    # TensorFlow may not be installed in lightweight dev environments.
    load_model = None
    img_to_array = None

from core.models import (
    Crop, DiseaseDiagnosis, Land, Machine, MachineRequest, Order, Product,
    PurchaseRequest, LandRentalRequest, User
)
from core.permissions import (
    IsCropOwner, IsMachineRequestOwner, IsOrderSeller, IsRequestOwner
)
from core.permissions import IsLandOwner
from core.serializers import (
    CropGuideSerializer, CropSerializer, DiseaseDiagnosisSerializer,
    LandSerializer, MachineRequestSerializer,
    MachineRequestStatusUpdateSerializer, MachineSerializer, OrderSerializer,
    OrderStatusUpdateSerializer, ProductSerializer, PurchaseRequestSerializer,
    PurchaseRequestStatusUpdateSerializer, RentalRequestSerializer,
    ProductStatusUpdateSerializer,
    RentalRequestStatusUpdateSerializer,
    UserLoginSerializer, UserRegistrationSerializer,
    
    # we'll add a small User profile serializer below
)


from rest_framework import mixins


class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'email', 'phone_number', 'role']


class UserProfileView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        serializer = UserProfileSerializer(request.user)
        return Response(serializer.data)

    def put(self, request):
        serializer = UserProfileSerializer(request.user, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

# ---------------------------------------------------------------------------
# AI MODEL LOADING
# ---------------------------------------------------------------------------

# --- Plant Disease AI Model ---
MODEL_PATH = 'trained_plant_disease_model.h5'
model = None
if os.path.exists(MODEL_PATH):
    model = load_model(MODEL_PATH)

# Plant Disease Class Names - matches your disease_knowledge.json
CLASS_NAMES = [
    'Apple___Apple_scab', 'Apple___Black_rot', 'Apple___Cedar_apple_rust', 'Apple___healthy',
    'Blueberry___healthy', 'Cherry_(including_sour)___Powdery_mildew', 'Cherry_(including_sour)___healthy',
    'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot', 'Corn_(maize)___Common_rust_',
    'Corn_(maize)___Northern_Leaf_Blight', 'Corn_(maize)___healthy', 'Grape___Black_rot',
    'Grape___Esca_(Black_Measles)', 'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)', 'Grape___healthy',
    'Orange___Haunglongbing_(Citrus_greening)', 'Pepper__bell___Bacterial_spot', 'Pepper__bell___healthy',
    'Potato___Early_blight', 'Potato___Late_blight', 'Potato___healthy', 'Raspberry___healthy',
    'Soybean___healthy', 'Squash___Powdery_mildew', 'Strawberry___Leaf_scorch', 'Strawberry___healthy',
    'Tomato_Bacterial_spot', 'Tomato_Early_blight', 'Tomato_Late_blight', 'Tomato_Leaf_Mold',
    'Tomato_Septoria_leaf_spot', 'Tomato_Spider_mites_Two_spotted_spider_mite', 'Tomato__Target_Spot',
    'Tomato__Tomato_YellowLeaf__Curl_Virus', 'Tomato__Tomato_mosaic_virus', 'Tomato_healthy'
]

# --- Gemini API Configuration ---
genai.configure(api_key=settings.GEMINI_API_KEY)


# ---------------------------------------------------------------------------
# AUTHENTICATION VIEWS
# ---------------------------------------------------------------------------

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserRegistrationSerializer
    permission_classes = [permissions.AllowAny]

class LoginView(KnoxLoginView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request, format=None):
        serializer = AuthTokenSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        login(request, user)
        # This line calls the original KnoxLoginView to get the token
        response = super(LoginView, self).post(request, format=None)

        # Now we add our custom user data to the response
        user_data = UserLoginSerializer(user).data

        # Combine the token response with the user data
        final_response_data = {
            'expiry': response.data['expiry'],
            'token': response.data['token'],
            'user': user_data
        }
        return Response(final_response_data)
# ---------------------------------------------------------------------------
# LAND RENTAL VIEWS
# ---------------------------------------------------------------------------

class LandListView(generics.ListAPIView):
    queryset = Land.objects.all()
    serializer_class = LandSerializer

class LandDetailView(generics.RetrieveAPIView):
    queryset = Land.objects.all()
    serializer_class = LandSerializer

class LandOwnerListCreateView(generics.ListCreateAPIView):
    serializer_class = LandSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Land.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class LandOwnerDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Land.objects.all()
    serializer_class = LandSerializer
    permission_classes = [permissions.IsAuthenticated, IsLandOwner]

@method_decorator(csrf_exempt, name='dispatch')
class RentalRequestCreateView(generics.CreateAPIView):
    queryset = LandRentalRequest.objects.all()
    serializer_class = RentalRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(farmer=self.request.user)

# In your LandOwnerRequestListView

class LandOwnerRequestListView(generics.ListAPIView):
    serializer_class = RentalRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # 1. First, get the current logged-in user
        user = self.request.user
        
        # 2. Filter the requests based on that user
        queryset = LandRentalRequest.objects.filter(land__owner=user)
        
        # 3. Apply the optimization and return the result
        return queryset.select_related('farmer', 'land__owner')
class RentalRequestUpdateView(generics.UpdateAPIView):
    queryset = LandRentalRequest.objects.all()
    serializer_class = RentalRequestStatusUpdateSerializer
    permission_classes = [permissions.IsAuthenticated, IsRequestOwner]
    
    def perform_update(self, serializer):
        # Save the incoming status change, then update related land availability if needed
        prev = self.get_object()
        prev_status = prev.status
        instance = serializer.save()

        # If the request was just approved, and the land should be marked unavailable
        if prev_status != 'approved' and instance.status == 'approved':
            try:
                land = instance.land
                # If the requested area equals the entire available area, mark unavailable
                approved_area_sum = LandRentalRequest.objects.filter(land=land, status='approved').aggregate(total=Sum('area_requested'))['total'] or 0
                available_area = land.area_in_acres - approved_area_sum
                if available_area <= 0:
                    land.is_available = False
                    land.save()
            except Exception:
                # If anything fails, don't block the status update
                pass

        def update(self, request, *args, **kwargs):
            # Use the status update serializer to validate incoming status change
            partial = kwargs.pop('partial', False)
            instance = self.get_object()
            serializer = self.get_serializer(instance, data=request.data, partial=partial)
            serializer.is_valid(raise_exception=True)
            self.perform_update(serializer)

            # Return the full RentalRequestSerializer so caller has nested fields
            from .serializers import RentalRequestSerializer
            full = RentalRequestSerializer(instance, context={'request': request})
            return Response(full.data)

class FarmerLandRequestListView(generics.ListAPIView):
    serializer_class = RentalRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return LandRentalRequest.objects.filter(farmer=self.request.user)

# ---------------------------------------------------------------------------
# MACHINE RENTAL VIEWS
# ---------------------------------------------------------------------------

class MachineListView(generics.ListAPIView):
    queryset = Machine.objects.all()
    serializer_class = MachineSerializer

class MachineOwnerListCreateView(generics.ListCreateAPIView):
    serializer_class = MachineSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Machine.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class MachineOwnerDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = MachineSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Machine.objects.filter(owner=self.request.user)

class MachineRequestCreateView(generics.CreateAPIView):
    queryset = MachineRequest.objects.all()
    serializer_class = MachineRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(farmer=self.request.user)

class MachineOwnerRequestListView(generics.ListAPIView):
    serializer_class = MachineRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return MachineRequest.objects.filter(machine__owner=self.request.user)

class MachineRequestUpdateView(generics.UpdateAPIView):
    queryset = MachineRequest.objects.all()
    serializer_class = MachineRequestStatusUpdateSerializer
    permission_classes = [permissions.IsAuthenticated, IsMachineRequestOwner]
    
    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)

        # Return full nested representation so frontend has machine and farmer details
        from .serializers import MachineRequestSerializer
        full = MachineRequestSerializer(instance, context={'request': request})
        return Response(full.data)

class FarmerMachineRequestListView(generics.ListAPIView):
    serializer_class = MachineRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return MachineRequest.objects.filter(farmer=self.request.user)

# ---------------------------------------------------------------------------
# SEEDS & PESTICIDES MARKETPLACE VIEWS
# ---------------------------------------------------------------------------

class ProductListView(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class SellerProductListCreateView(generics.ListCreateAPIView):
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Product.objects.filter(seller=self.request.user)

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)


class PendingProductListView(generics.ListAPIView):
    """List all pending products for admins/owners to review."""
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # In a simple setup allow any authenticated user with role 'seller' to view their own pending products
        user = self.request.user
        # Only staff users see all pending products
        if getattr(user, 'is_staff', False):
            return Product.objects.filter(status='pending')
        # non-staff users only see their own pending products (optional)
        return Product.objects.filter(seller=user, status='pending')


class ProductStatusUpdateView(generics.UpdateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductStatusUpdateSerializer
    # Only staff/admin users should change status
    permission_classes = [permissions.IsAuthenticated, permissions.IsAdminUser]

    def perform_update(self, serializer):
        prev = self.get_object()
        prev_status = prev.status
        instance = serializer.save()
        # If approved, nothing extra to do now. If rejected, leave rejection_reason set.
        # Future: notify seller via email or push notifications.


class SellerProductDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Allow sellers to retrieve/update/delete their own products."""
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Product.objects.filter(seller=self.request.user)

class OrderCreateView(generics.CreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        # The serializer handles product validation via product_id or product field
        # Just set the farmer
        serializer.save(farmer=self.request.user)

class SellerOrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(product__seller=self.request.user)
    
class OrderUpdateView(generics.UpdateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderStatusUpdateSerializer
    permission_classes = [permissions.IsAuthenticated, IsOrderSeller]

    def perform_update(self, serializer):
        # Log the entire request payload and order state
        print(f"Request data: {self.request.data}")
        print(f"Order state before update: {serializer.instance}")
        approval_status = self.request.data.get('approval_status')
        if approval_status not in ['approved', 'rejected']:
            raise serializers.ValidationError("Invalid approval status")
        serializer.save(approval_status=approval_status)
        print(f"Order state after update: {serializer.instance}")

class FarmerOrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(farmer=self.request.user).select_related('product', 'product__seller')

# ---------------------------------------------------------------------------
# CROP SELLING VIEWS
# ---------------------------------------------------------------------------

class FarmerCropListCreateView(generics.ListCreateAPIView):
    serializer_class = CropSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Crop.objects.filter(farmer=self.request.user)

    def perform_create(self, serializer):
        serializer.save(farmer=self.request.user)

class FarmerCropDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = CropSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Crop.objects.filter(farmer=self.request.user)

class CropListView(generics.ListAPIView):
    queryset = Crop.objects.filter(is_available=True)
    serializer_class = CropSerializer

class PurchaseRequestCreateView(generics.CreateAPIView):
    queryset = PurchaseRequest.objects.all()
    serializer_class = PurchaseRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(buyer=self.request.user)

class FarmerPurchaseRequestListView(generics.ListAPIView):
    serializer_class = PurchaseRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return PurchaseRequest.objects.filter(crop__farmer=self.request.user)

class PurchaseRequestUpdateView(generics.UpdateAPIView):
    queryset = PurchaseRequest.objects.all()
    serializer_class = PurchaseRequestStatusUpdateSerializer
    permission_classes = [permissions.IsAuthenticated, IsCropOwner]

class BuyerPurchaseRequestListView(generics.ListAPIView):
    serializer_class = PurchaseRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return PurchaseRequest.objects.filter(buyer=self.request.user)

# ---------------------------------------------------------------------------
# INTELLIGENT TOOL VIEWS
# ---------------------------------------------------------------------------

class DiseaseDiagnosisCreateView(generics.CreateAPIView):
    queryset = DiseaseDiagnosis.objects.all()
    serializer_class = DiseaseDiagnosisSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def perform_create(self, serializer):
        image_file = self.request.data.get('image')
        
        if not image_file:
            return Response({"error": "No image provided."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            # Load disease knowledge base
            import json
            import re
            knowledge_path = os.path.join(settings.BASE_DIR, 'agroguide', 'ai', 'app', 'disease_knowledge.json')
            with open(knowledge_path, 'r', encoding='utf-8') as f:
                disease_knowledge = json.load(f)
            
            disease_names = list(disease_knowledge.keys())
            disease_list = ", ".join(disease_names)
            
            # Open and prepare image for Gemini
            image = Image.open(io.BytesIO(image_file.read()))
            
            # Create Gemini prompt
            system_instruction = (
                "You are an expert plant pathologist AI. Analyze the given leaf image carefully. "
                "Your diagnosis name in the 'DIAGNOSIS' field must exactly match one of the following: "
                f"[{disease_list}].\n"
                "Follow this Markdown format strictly:\n\n"
                "## DIAGNOSIS: [exact name]\n"
                "## KEY SYMPTOMS:\n"
                "## CAUSE:\n"
                "## RECOMMENDED ACTION:\n"
                "## LONG-TERM PREVENTION:\n"
                "## SEVERITY: Minor / Moderate / Severe / Healthy"
            )
            
            prompt = "Analyze this plant leaf image and generate the report in Markdown as instructed."
            
            # Call Gemini API
            gemini_model = genai.GenerativeModel(
                model_name="gemini-2.0-flash-exp",
                system_instruction=system_instruction
            )
            response = gemini_model.generate_content([prompt, image])
            ai_text = response.text
            
            # Parse the markdown response
            def parse_markdown_report(text):
                result = {
                    "diagnosis": None,
                    "key_symptoms": "",
                    "cause": "",
                    "recommended_action": "",
                    "long_term_prevention": "",
                    "severity": ""
                }
                
                # Extract DIAGNOSIS
                m = re.search(r'##\s*DIAGNOSIS\s*:\s*(.+)', text, re.IGNORECASE)
                if m:
                    result["diagnosis"] = m.group(1).strip()
                
                # Extract sections
                def extract_section(name):
                    pattern = rf'##\s*{re.escape(name)}\s*:\s*(.*?)\n(?=##\s*[A-Z _]+:|\Z)'
                    m = re.search(pattern, text, re.IGNORECASE | re.DOTALL)
                    if m:
                        return m.group(1).strip()
                    return ""
                
                result["key_symptoms"] = extract_section("KEY SYMPTOMS")
                result["cause"] = extract_section("CAUSE")
                result["recommended_action"] = extract_section("RECOMMENDED ACTION")
                result["long_term_prevention"] = extract_section("LONG-TERM PREVENTION")
                
                # Extract severity
                m2 = re.search(r'##\s*SEVERITY\s*:\s*([A-Za-z \/]+)', text, re.IGNORECASE)
                if m2:
                    result["severity"] = m2.group(1).strip()
                
                return result
            
            parsed = parse_markdown_report(ai_text)
            diagnosis = parsed.get("diagnosis", "Unknown")
            
            # Validate diagnosis against known diseases
            if diagnosis not in disease_names:
                diagnosis = "Unknown"
            
            # Get additional info from knowledge base if available
            disease_info = disease_knowledge.get(diagnosis, {})
            
            # Build comprehensive solution text
            recommended_solution = f"""
**Disease:** {diagnosis}

**Key Symptoms:**
{parsed.get('key_symptoms', 'Not available')}

**Cause:**
{parsed.get('cause', disease_info.get('cause', 'Not available'))}

**Immediate Action:**
{parsed.get('recommended_action', disease_info.get('solution', 'Consult agricultural expert'))}

**Long-term Prevention:**
{parsed.get('long_term_prevention', 'Maintain good plant hygiene and monitor regularly')}

**Severity:** {parsed.get('severity', 'Assessment needed')}
"""
            
            # Save to database
            serializer.save(
                user=self.request.user,
                diagnosis_result=diagnosis,
                recommended_solution=recommended_solution.strip()
            )
            
        except Exception as e:
            # Fallback error handling
            print(f"Error in disease diagnosis: {str(e)}")
            serializer.save(
                user=self.request.user,
                diagnosis_result="Error",
                recommended_solution=f"Unable to analyze image. Error: {str(e)}"
            )

class CropGuideView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, *args, **kwargs):
        serializer = CropGuideSerializer(data=request.data)
        if serializer.is_valid():
            data = serializer.validated_data
            
            prompt = f"""
            Based on the following agricultural data for a location in Andhra Pradesh, India:
            - Soil Type: {data['soil_type']}
            - Nitrogen (N) value: {data['nitrogen']}
            - Phosphorus (P) value: {data['phosphorus']}
            - Potassium (K) value: {data['potassium']}
            - pH value: {data['ph']}

            Please perform two tasks:
            1. Predict the single most suitable crop to grow.
            2. Provide a detailed, week-by-week methodology for growing that crop efficiently to get a good yield, from sowing to harvest.

            Format your response clearly with the crop name first, followed by the weekly steps.
            """

            try:
                # Call Gemini AI
                gemini_model = genai.GenerativeModel('gemini-2.0-flash-exp')
                response = gemini_model.generate_content(prompt)
                
                if not response or not response.text:
                    return Response(
                        {"error": "AI did not generate a response. Please try again."}, 
                        status=status.HTTP_500_INTERNAL_SERVER_ERROR
                    )
                
                # Create PDF response
                from io import BytesIO
                buffer = BytesIO()
                
                # Create PDF with ReportLab
                p = canvas.Canvas(buffer, pagesize=letter)
                width, height = letter
                
                # Add header
                p.setFont("Helvetica-Bold", 20)
                p.drawString(50, height - 50, "Crop Cultivation Guide")
                
                p.setFont("Helvetica", 10)
                p.drawString(50, height - 70, f"Generated: {request.user.username} | Date: {datetime.now().strftime('%Y-%m-%d')}")
                
                # Add soil parameters
                p.setFont("Helvetica-Bold", 12)
                p.drawString(50, height - 100, "Soil Analysis:")
                p.setFont("Helvetica", 10)
                y_position = height - 120
                p.drawString(50, y_position, f"Soil Type: {data['soil_type']}")
                y_position -= 15
                p.drawString(50, y_position, f"Nitrogen (N): {data['nitrogen']} mg/kg")
                y_position -= 15
                p.drawString(50, y_position, f"Phosphorus (P): {data['phosphorus']} mg/kg")
                y_position -= 15
                p.drawString(50, y_position, f"Potassium (K): {data['potassium']} mg/kg")
                y_position -= 15
                p.drawString(50, y_position, f"pH: {data['ph']}")
                y_position -= 30
                
                # Add AI response
                p.setFont("Helvetica-Bold", 12)
                p.drawString(50, y_position, "AI Recommendation:")
                y_position -= 20
                
                # Split text into lines and handle pagination
                p.setFont("Helvetica", 10)
                text_lines = response.text.split('\n')
                
                for line in text_lines:
                    # Handle long lines by wrapping
                    if len(line) > 90:
                        words = line.split(' ')
                        current_line = ''
                        for word in words:
                            if len(current_line + word) < 90:
                                current_line += word + ' '
                            else:
                                if y_position < 50:
                                    p.showPage()
                                    p.setFont("Helvetica", 10)
                                    y_position = height - 50
                                p.drawString(50, y_position, current_line.strip())
                                y_position -= 15
                                current_line = word + ' '
                        if current_line:
                            if y_position < 50:
                                p.showPage()
                                p.setFont("Helvetica", 10)
                                y_position = height - 50
                            p.drawString(50, y_position, current_line.strip())
                            y_position -= 15
                    else:
                        if y_position < 50:
                            p.showPage()
                            p.setFont("Helvetica", 10)
                            y_position = height - 50
                        p.drawString(50, y_position, line)
                        y_position -= 15
                
                p.save()
                
                # Get PDF data and return
                pdf_data = buffer.getvalue()
                buffer.close()
                
                http_response = HttpResponse(pdf_data, content_type='application/pdf')
                http_response['Content-Disposition'] = 'attachment; filename="crop_guide.pdf"'
                
                return http_response

            except Exception as e:
                import traceback
                error_detail = traceback.format_exc()
                print(f"Error generating crop guide: {error_detail}")
                return Response(
                    {"error": f"Failed to generate crop guide: {str(e)}"}, 
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR
                )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)