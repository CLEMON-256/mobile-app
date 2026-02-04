from django.contrib import admin
from .models import ServiceCategory, Service, Feature


class FeatureInline(admin.TabularInline):
    model = Feature
    extra = 1
    fields = ['name', 'description', 'icon', 'order']


class ServiceInline(admin.TabularInline):
    model = Service
    extra = 1
    fields = ['name', 'description', 'order', 'is_active']


@admin.register(ServiceCategory)
class ServiceCategoryAdmin(admin.ModelAdmin):
    list_display = ['display_name', 'name', 'order', 'created_at']
    list_filter = ['name']
    search_fields = ['display_name', 'description']
    inlines = [ServiceInline, FeatureInline]
    ordering = ['order', 'name']


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'order', 'is_active', 'created_at']
    list_filter = ['category', 'is_active']
    search_fields = ['name', 'description']
    inlines = [FeatureInline]
    ordering = ['category', 'order', 'name']


@admin.register(Feature)
class FeatureAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'service', 'order']
    list_filter = ['category', 'service']
    search_fields = ['name', 'description']
    ordering = ['category', 'order', 'name']
