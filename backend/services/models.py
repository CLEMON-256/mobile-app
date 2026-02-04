from django.db import models


class ServiceCategory(models.Model):
    """Categories for services: EduTech, CommTech, CourierTech"""
    CATEGORY_CHOICES = [
        ('edutech', 'Education Systems'),
        ('commtech', 'Commtech Systems'),
        ('couriertech', 'Couriertech Systems (Kouria)'),
    ]
    
    name = models.CharField(max_length=50, choices=CATEGORY_CHOICES, unique=True)
    display_name = models.CharField(max_length=200)
    description = models.TextField()
    icon = models.ImageField(upload_to='service_icons/', blank=True, null=True)
    tagline = models.CharField(max_length=255, blank=True)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order', 'name']
        verbose_name_plural = "Service Categories"
    
    def __str__(self):
        return self.display_name


class Service(models.Model):
    """Individual services within a category"""
    category = models.ForeignKey(ServiceCategory, on_delete=models.CASCADE, related_name='services')
    name = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='services/', blank=True, null=True)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order', 'name']
    
    def __str__(self):
        return f"{self.category.display_name} - {self.name}"


class Feature(models.Model):
    """Features for a specific service"""
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name='features', blank=True, null=True)
    category = models.ForeignKey(ServiceCategory, on_delete=models.CASCADE, related_name='features')
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=50, blank=True, help_text="Icon name or class")
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['order', 'name']
    
    def __str__(self):
        return self.name
