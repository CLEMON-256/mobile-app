from rest_framework import serializers
from .models import ContactMessage, CompanyInfo


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'phone', 'subject', 'message', 'created_at']
        read_only_fields = ['created_at']


class CompanyInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompanyInfo
        fields = [
            'id', 'company_name', 'phone', 'email', 'address', 'website',
            'facebook_url', 'twitter_url', 'linkedin_url', 'instagram_url',
            'about_text', 'mission', 'vision', 'logo', 'updated_at'
        ]
