from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Project
from .serializers import ProjectSerializer, ProjectListSerializer


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for portfolio projects
    """
    queryset = Project.objects.all()
    
    def get_serializer_class(self):
        if self.action == 'list':
            return ProjectListSerializer
        return ProjectSerializer
    
    @action(detail=False, methods=['get'])
    def featured(self, request):
        """Get featured projects only"""
        projects = Project.objects.filter(is_featured=True)
        serializer = ProjectListSerializer(projects, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'], url_path='category/(?P<category>[^/.]+)')
    def by_category(self, request, category=None):
        """Get projects by category"""
        projects = Project.objects.filter(category=category)
        serializer = ProjectListSerializer(projects, many=True)
        return Response(serializer.data)
