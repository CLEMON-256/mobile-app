# Deployment and CI/CD Pipeline Guide

This guide explains how to take your **Inocrate Mobile App** from development to production, set up an automated pipeline, and share it with users worldwide.

---

## 🚀 1. Backend Deployment (Django REST API)

To share your app with others, your backend must be hosted on a live server.

### A. Recommended Hosting: **Render**
1.  **Repository**: Push your code to GitHub.
2.  **Database**: Create a **PostgreSQL** instance on Render.
3.  **Web Service**:
    -   **Environment**: Python
    -   **Build Command**: `./build.sh` (or `pip install -r requirements.txt && python manage.py migrate`)
    -   **Start Command**: `gunicorn inocrate.wsgi`
4.  **Static & Media Files**: Since Render has ephemeral storage, use **Cloudinary** or **AWS S3** for persistent image storage (services like `django-storages`).

---

## 📱 2. Frontend Deployment (React Native / Expo)

Sharing a mobile app is different from sharing a website.

### A. Professional Sharing (EAS Build)
Use **Expo Application Services (EAS)** to build real installable files.
1.  **Install EAS CLI**: `npm install -g eas-cli`
2.  **Login**: `eas login`
3.  **Configure**: `eas build:configure`
4.  **Build for Android (APK)**:
    -   Run: `eas build -p android --profile preview`
    -   This generates an **APK** file you can send to anyone to install on their Android phone.
5.  **Build for iOS**:
    -   Requires an Apple Developer Account ($99/year).
    -   Use **TestFlight** for controlled sharing with up to 10,000 testers.

---

## 🔄 3. CI/CD Pipeline (GitHub Actions)

Automation ensures that every time you "Push" code, it is tested and deployed automatically.

### A. Creating the Workflow
Create a file at `.github/workflows/main.yml`:

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main ]

jobs:
  backend-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Set up Python
        uses: actions/setup-python@v4
      - name: Install dependencies
        run: pip install -r backend/requirements.txt
      - name: Run Migrations
        run: cd backend && python manage.py migrate

  frontend-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node
        uses: actions/setup-node@v3
      - name: Install dependencies
        run: cd frontend && npm install
      - name: Web Build
        run: cd frontend && npx expo export:web
```

-   **Continuous Integration (CI)**: Runs your tests automatically.
-   **Continuous Deployment (CD)**: Automatically triggers a new build on Render or EAS when code changes.

---

## 👥 4. How to Share with Others

### 1. Internal Testing (The Quick Way)
-   **Expo Go**: Share your Expo URL. This works great for people on the same Wi-Fi or with a public tunnel (`npx expo start --tunnel`).
-   **APK Link**: Build a "Preview" APK on EAS and share the download link.

### 2. Public Release (The Professional Way)
-   **Google Play Store**: Submit your `.aab` file via the Google Play Console.
-   **Apple App Store**: Submit your build via App Store Connect.

---

## 🛡️ 5. Production Checklist
- [ ] **Security**: Set `DEBUG = False` in Django.
- [ ] **Environment Variables**: Move API keys and database URLs to "Secret" environment variables (never hardcode them!).
- [ ] **CORS**: Update `CORS_ALLOWED_ORIGINS` in Django to allow your production mobile app traffic.
- [ ] **API URL**: In `frontend/src/config/api.ts`, change the URL from `localhost` to your live Render URL (e.g., `https://inocrate-api.onrender.com`).

---

**Need help setting up a specific part of this? Just ask!**
