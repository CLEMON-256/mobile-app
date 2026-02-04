from rest_framework import serializers
from .models import Project, ProjectImage


class ProjectImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectImage
        fields = ['id', 'image', 'caption', 'order']


class ProjectSerializer(serializers.ModelSerializer):
    images = ProjectImageSerializer(many=True, read_only=True)
    tech_list = serializers.ReadOnlyField()
    
    class Meta:
        model = Project
        fields = [
            'id', 'title', 'description', 'category', 'client_name',
            'project_url', 'thumbnail', 'completed_date', 'technologies',
            'tech_list', 'is_featured', 'order', 'images', 'created_at', 'updated_at'
        ]


class ProjectListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for listing projects"""
    class Meta:
        model = Project
        fields = ['id', 'title', 'description', 'category', 'thumbnail', 'is_featured', 'order']
