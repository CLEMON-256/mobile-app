from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import ServiceCategory, Service, Feature
from .serializers import ServiceCategorySerializer, ServiceCategoryListSerializer, ServiceSerializer, FeatureSerializer


class ServiceCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for service categories (EduTech, CommTech, CourierTech)
    """
    queryset = ServiceCategory.objects.all()
    
    def get_serializer_class(self):
        if self.action == 'list':
            return ServiceCategoryListSerializer
        return ServiceCategorySerializer
    
    @action(detail=False, methods=['get'], url_path='by-name/(?P<name>[^/.]+)')
    def by_name(self, request, name=None):
        """Get category by name (edutech, commtech, couriertech)"""
        try:
            category = ServiceCategory.objects.get(name=name)
            serializer = ServiceCategorySerializer(category)
            return Response(serializer.data)
        except ServiceCategory.DoesNotExist:
            return Response({'error': 'Category not found'}, status=404)


class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for individual services
    """
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer
    

class FeatureViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for service features
    """
    queryset = Feature.objects.all()
    serializer_class = FeatureSerializer
