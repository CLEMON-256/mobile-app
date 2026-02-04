from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

from services.views import ServiceCategoryViewSet, ServiceViewSet, FeatureViewSet
from portfolio.views import ProjectViewSet
from contact.views import ContactMessageViewSet, CompanyInfoViewSet
from testimonials.views import TestimonialViewSet

# Create router and register viewsets
router = DefaultRouter()
router.register(r'services/categories', ServiceCategoryViewSet, basename='service-category')
router.register(r'services', ServiceViewSet, basename='service')
router.register(r'features', FeatureViewSet, basename='feature')
router.register(r'portfolio', ProjectViewSet, basename='project')
router.register(r'contact/messages', ContactMessageViewSet, basename='contact-message')
router.register(r'contact/company-info', CompanyInfoViewSet, basename='company-info')
router.register(r'testimonials', TestimonialViewSet, basename='testimonial')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    # API documentation
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
]

# Serve media files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
