from rest_framework import serializers
from .models import ServiceCategory, Service, Feature


class FeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = Feature
        fields = ['id', 'name', 'description', 'icon', 'order']


class ServiceSerializer(serializers.ModelSerializer):
    features = FeatureSerializer(many=True, read_only=True)
    
    class Meta:
        model = Service
        fields = ['id', 'name', 'description', 'image', 'order', 'features']


class ServiceCategorySerializer(serializers.ModelSerializer):
    services = ServiceSerializer(many=True, read_only=True)
    features = FeatureSerializer(many=True, read_only=True)
    
    class Meta:
        model = ServiceCategory
        fields = ['id', 'name', 'display_name', 'description', 'icon', 'tagline', 'order', 'services', 'features', 'created_at', 'updated_at']


class ServiceCategoryListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for listing categories"""
    class Meta:
        model = ServiceCategory
        fields = ['id', 'name', 'display_name', 'description', 'icon', 'tagline', 'order']
