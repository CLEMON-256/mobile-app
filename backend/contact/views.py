from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import ContactMessage, CompanyInfo
from .serializers import ContactMessageSerializer, CompanyInfoSerializer


class ContactMessageViewSet(viewsets.ModelViewSet):
    """
    ViewSet for contact message submission
    """
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    http_method_names = ['post']  # Only allow POST for creating messages
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(
            {'message': 'Your message has been sent successfully!', 'data': serializer.data},
            status=status.HTTP_201_CREATED,
            headers=headers
        )


class CompanyInfoViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for company information
    """
    queryset = CompanyInfo.objects.all()
    serializer_class = CompanyInfoSerializer
    
    @action(detail=False, methods=['get'])
    def current(self, request):
        """Get the current company information (singleton)"""
        company_info = CompanyInfo.objects.first()
        if company_info:
            serializer = CompanyInfoSerializer(company_info)
            return Response(serializer.data)
        return Response({'message': 'Company information not found'}, status=404)
