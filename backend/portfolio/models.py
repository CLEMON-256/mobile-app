from django.db import models


class Project(models.Model):
    """Portfolio projects"""
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(
        max_length=50,
        choices=[
            ('edutech', 'EduTech'),
            ('commtech', 'CommTech'),
            ('couriertech', 'CourierTech'),
            ('other', 'Other'),
        ],
        default='other'
    )
    client_name = models.CharField(max_length=200, blank=True)
    project_url = models.URLField(blank=True)
    thumbnail = models.ImageField(upload_to='projects/thumbnails/')
    completed_date = models.DateField(blank=True, null=True)
    technologies = models.TextField(blank=True, help_text="Comma-separated list of technologies")
    is_featured = models.BooleanField(default=False)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-is_featured', 'order', '-created_at']
    
    def __str__(self):
        return self.title
    
    @property
    def tech_list(self):
        return [tech.strip() for tech in self.technologies.split(',') if tech.strip()]


class ProjectImage(models.Model):
    """Additional images for a project"""
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='projects/images/')
    caption = models.CharField(max_length=255, blank=True)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['order', 'created_at']
    
    def __str__(self):
        return f"{self.project.title} - Image {self.order}"
