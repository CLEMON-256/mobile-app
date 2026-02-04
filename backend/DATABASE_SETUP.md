# Database Setup Instructions

## Important: PostgreSQL Setup Required

Before you can run the Django backend, you need to:

### Option 1: Create PostgreSQL Database
1. Install PostgreSQL if not already installed: https://www.postgresql.org/download/windows/
2. Start PostgreSQL service
3. Create the database:
   ```sql
   CREATE DATABASE inocrate_db;
   ```

### Option 2: Use SQLite for Development (Quick Start)
To quickly test without PostgreSQL:

1. Edit `inocrate/settings.py` and replace the DATABASES configuration with:
   ```python
   DATABASES = {
       "default": {
           "ENGINE": "django.db.backends.sqlite3",
           "NAME": BASE_DIR / "db.sqlite3",
       }
   }
   ```

## Next Steps After Database Setup

1. Run migrations:
   ```bash
   .\venv\Scripts\activate
   python manage.py migrate
   ```

2. Create superuser:
   ```bash
   python manage.py createsuperuser
   ```

3. Start development server:
   ```bash
   python manage.py runserver
   ```

4. Access admin panel: http://localhost:8000/admin
5. Access API docs: http://localhost:8000/api/docs/

## Populating Initial Data

After running migrations, you can add initial data through the Django admin panel or create a data migration script.
