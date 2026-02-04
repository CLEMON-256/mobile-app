import os
import django

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'inocrate.settings')
django.setup()

from django.contrib.auth.models import User
from services.models import ServiceCategory, Service, Feature
from contact.models import CompanyInfo

from django.contrib.auth.models import User
from services.models import ServiceCategory, Service, Feature
from contact.models import CompanyInfo
from portfolio.models import Project
from testimonials.models import Testimonial
import datetime

def populate():
    print("Populating Inocrate database...")

    # 1. Create Superuser
    if not User.objects.filter(username='admin').exists():
        User.objects.create_superuser('admin', 'admin@inocrate.com', 'admin123')
        print("Created superuser: admin/admin123")

    # 2. Create Company Info
    CompanyInfo.objects.all().delete()
    CompanyInfo.objects.create(
        company_name="Inocrate Digital Technologies Limited",
        phone="+256 701 618 653",
        email="info@inocrate.com",
        website="https://inocrate.vercel.app",
        address="Uganda",
        about_text="An innovative technology solutions company specializing in building systems for education, communication, and logistics sectors. We drive digital transformation through cutting-edge solutions.",
        mission="To transform learning experiences and streamline business operations through innovative technology.",
        vision="To be a trusted leader in technology innovation across education, communication, and logistics sectors."
    )
    print("Updated Company Info")

    # 3. Create Service Categories
    ServiceCategory.objects.all().delete()
    categories = [
        {
            'name': 'edutech',
            'display_name': 'EduTech Systems',
            'description': 'Comprehensive learning management systems, student information systems, and digital classroom solutions that enhance educational outcomes.',
            'tagline': 'Transform learning experiences',
            'order': 1
        },
        {
            'name': 'commtech',
            'display_name': 'CommTech Systems',
            'description': 'High-performance bulk SMS vending platform that empowers users to blast fast, reliable, and trackable SMS messages at scale.',
            'tagline': 'Empower your business communication',
            'order': 2
        },
        {
            'name': 'couriertech',
            'display_name': 'CourierTech Systems (Kouria)',
            'description': 'A digital courier management platform which streamlines deliveries with advanced tracking and automation for efficient logistics.',
            'tagline': 'Streamline your delivery operations',
            'order': 3
        }
    ]

    for cat_data in categories:
        cat = ServiceCategory.objects.create(**cat_data)
        print(f"Created category: {cat.display_name}")
        
        if cat.name == 'edutech':
            services = [
                ('LMS Platforms', 'Learning Management Systems for schools and institutions', ['Student Management', 'Course Management', 'Online Exams']),
                ('Student Portals', 'Access portals for students to view grades and materials', ['Grade Viewing', 'Resource Download', 'Announcements'])
            ]
        elif cat.name == 'commtech':
            services = [
                ('Bulk Messaging', 'Send SMS to thousands of contacts instantly', ['High Throughput', 'Contact Groups', 'Personalization']),
                ('API Integration', 'Integrate SMS capabilities into your apps', ['REST API', 'Webhooks', 'SDKs'])
            ]
        elif cat.name == 'couriertech':
            services = [
                ('Real-time Tracking', 'Track packages in real-time', ['GPS Tracking', 'Status Updates']),
                ('Automated Notifications', 'Notify customers about delivery status', ['SMS Alerts', 'Email Updates'])
            ]
        
        for idx, (svc_name, svc_desc, features) in enumerate(services):
            service = Service.objects.create(
                category=cat,
                name=svc_name,
                description=svc_desc,
                order=idx
            )
            for f_name in features:
                Feature.objects.create(
                    service=service,
                    category=cat,
                    name=f_name,
                    description=f'Feature for {svc_name}'
                )

    # 4. Create Portfolio Projects
    Project.objects.all().delete()
    projects = [
        {
            'title': 'EduManage Pro',
            'category': 'edutech',
            'description': 'A state-of-the-art School Management System designed for secondary schools in East Africa. Handles grading, attendance, and finance.',
            'client_name': 'St. Mary\'s Academy',
            'is_featured': True,
            'technologies': 'React Native, Django, PostgreSQL',
            'thumbnail': 'projects/thumbnails/edutech.jpg',
            'order': 1
        },
        {
            'title': 'Kouria Logistics Platform',
            'category': 'couriertech',
            'description': 'Real-time tracking and delivery management system for local courier services, reducing delivery times by 30%.',
            'client_name': 'Swift Delivery Ltd',
            'is_featured': True,
            'technologies': 'Flutter, Node.js, Redis',
            'thumbnail': 'projects/thumbnails/couriertech.jpg',
            'order': 2
        },
        {
            'title': 'BlastSMS Gateway',
            'category': 'commtech',
            'description': 'A high-throughput SMS gateway capable of handling 10,000 messages per minute with localized routing.',
            'client_name': 'Marketing Group Int.',
            'is_featured': False,
            'technologies': 'Python, Celery, RabbitMQ',
            'thumbnail': 'projects/thumbnails/commtech.jpg',
            'order': 3
        }
    ]

    for p_data in projects:
        Project.objects.create(**p_data)
    print("Populated Portfolio Projects")

    # 5. Create Testimonials
    Testimonial.objects.all().delete()
    testimonials = [
        {
            'client_name': 'Sarah Namusoke',
            'company': 'Director, St. Mary\'s Academy',
            'designation': 'Principal',
            'content': 'Inocrate transformed how we manage our school. The EduManage Pro system is intuitive and has saved us countless hours in grading.',
            'rating': 5,
            'image': 'testimonials/client1.jpg',
            'order': 1
        },
        {
            'client_name': 'John Okello',
            'company': 'CEO, Swift Delivery Ltd',
            'designation': 'Founder',
            'content': 'The Kouria platform is a game-changer. Our drivers are more efficient, and our customers love the real-time tracking features.',
            'rating': 5,
            'image': 'testimonials/client2.jpg',
            'order': 2
        }
    ]

    for t_data in testimonials:
        Testimonial.objects.create(**t_data)
    print("Populated Testimonials")

    print("\nDatabase population completed successfully!")

if __name__ == '__main__':
    populate()

if __name__ == '__main__':
    populate()
