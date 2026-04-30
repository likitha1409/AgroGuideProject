"""
Quick test script to verify Gemini AI integration for disease diagnosis

Run from: AgroGuideProject directory
Command: python test_gemini_diagnosis.py
"""

import os
import sys
import django
import json

# Setup Django environment
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'agroguide.settings')
django.setup()

from django.conf import settings
import google.generativeai as genai

def test_gemini_setup():
    """Test if Gemini API is properly configured"""
    print("=" * 60)
    print("TESTING GEMINI AI CONFIGURATION")
    print("=" * 60)
    
    # Check API key
    api_key = settings.GEMINI_API_KEY
    if not api_key:
        print("❌ ERROR: GEMINI_API_KEY not found in settings")
        print("   Make sure GOOGLE_API_KEY is set in your .env file")
        return False
    
    print(f"✅ API Key found: {api_key[:10]}...")
    
    # Test API connection
    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-2.0-flash-exp')
        response = model.generate_content("Say 'Hello, AgroGuide!' if you can hear me.")
        print(f"✅ Gemini API connected successfully")
        print(f"   Response: {response.text[:50]}...")
        return True
    except Exception as e:
        print(f"❌ ERROR connecting to Gemini API: {str(e)}")
        return False

def test_disease_knowledge():
    """Test if disease knowledge base is accessible"""
    print("\n" + "=" * 60)
    print("TESTING DISEASE KNOWLEDGE BASE")
    print("=" * 60)
    
    knowledge_path = os.path.join(
        settings.BASE_DIR, 
        'agroguide', 
        'ai', 
        'app', 
        'disease_knowledge.json'
    )
    
    if not os.path.exists(knowledge_path):
        print(f"❌ ERROR: Disease knowledge file not found at:")
        print(f"   {knowledge_path}")
        return False
    
    print(f"✅ Knowledge base found at:")
    print(f"   {knowledge_path}")
    
    try:
        with open(knowledge_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        disease_count = len(data)
        print(f"✅ Loaded {disease_count} disease entries")
        print("\n   Sample diseases:")
        for i, disease in enumerate(list(data.keys())[:5], 1):
            print(f"   {i}. {disease}")
        
        return True
    except Exception as e:
        print(f"❌ ERROR loading disease knowledge: {str(e)}")
        return False

def test_media_directory():
    """Test if media directory exists for saving images"""
    print("\n" + "=" * 60)
    print("TESTING MEDIA DIRECTORY")
    print("=" * 60)
    
    media_root = settings.MEDIA_ROOT
    disease_images_path = os.path.join(media_root, 'disease_images')
    
    print(f"Media root: {media_root}")
    
    if not os.path.exists(media_root):
        print(f"⚠️  WARNING: Media root doesn't exist, creating...")
        os.makedirs(media_root, exist_ok=True)
        print(f"✅ Created: {media_root}")
    else:
        print(f"✅ Media root exists")
    
    if not os.path.exists(disease_images_path):
        print(f"⚠️  WARNING: disease_images folder doesn't exist, creating...")
        os.makedirs(disease_images_path, exist_ok=True)
        print(f"✅ Created: {disease_images_path}")
    else:
        print(f"✅ disease_images folder exists")
    
    return True

def main():
    """Run all tests"""
    print("\n")
    print("🌾" * 30)
    print("AGROGUIDE AI DISEASE DIAGNOSIS - SYSTEM TEST")
    print("🌾" * 30)
    print("\n")
    
    tests = [
        ("Gemini API Configuration", test_gemini_setup),
        ("Disease Knowledge Base", test_disease_knowledge),
        ("Media Directory Setup", test_media_directory),
    ]
    
    results = []
    for test_name, test_func in tests:
        try:
            result = test_func()
            results.append((test_name, result))
        except Exception as e:
            print(f"\n❌ FATAL ERROR in {test_name}: {str(e)}")
            results.append((test_name, False))
    
    # Summary
    print("\n" + "=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"{status} - {test_name}")
    
    print("\n" + "=" * 60)
    print(f"OVERALL: {passed}/{total} tests passed")
    print("=" * 60)
    
    if passed == total:
        print("\n🎉 ALL TESTS PASSED! Your AI disease diagnosis system is ready!")
        print("\nNext steps:")
        print("1. Start Django server: python manage.py runserver")
        print("2. Start React frontend: cd ../agroguide-frontend && npm start")
        print("3. Login as farmer and navigate to Disease Diagnosis")
        print("4. Upload a plant image to test!")
    else:
        print("\n⚠️  SOME TESTS FAILED! Please fix the issues above.")
    
    print("\n")

if __name__ == "__main__":
    main()
