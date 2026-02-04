# Inocrate Full-Stack Mobile Application Development Guide

This document provides a comprehensive overview of how the **Inocrate Mobile Application** was designed, built, and how the frontend and backend interact to deliver a professional user experience.

---

## 🏗️ 1. Overall Architecture

The application follows a standard **Client-Server** architecture:

-   **Backend**: Built with **Django** and **Django REST Framework (DRF)**. It acts as the "Source of Truth" for data, handling database management, business logic, and serving images.
-   **Frontend**: Built with **React Native (Expo)** and **TypeScript**. It provides a cross-platform (iOS, Android, Web) interface that consumes the backend API.
-   **Communication**: The frontend communicates with the backend via **HTTP/REST** using the **Axios** library.

---

## 🛠️ 2. Backend Design (Django)

The backend is modular, split into specific "apps" for different features.

### A. App Structure
-   **services**: Manages categories like EduTech, CommTech, and their specific features.
-   **portfolio**: Manages projects, success stories, and their visual assets.
-   **testimonials**: Handles client feedback and ratings.
-   **contact**: Manages company info and inbound messages.

### B. Key Code Explanation: `testimonials/models.py`
```python
class Testimonial(models.Model):
    client_name = models.CharField(max_length=100)
    content = models.TextField()
    rating = models.IntegerField(default=5)
    image = models.ImageField(upload_to='testimonials/', null=True, blank=True)
    is_active = models.BooleanField(default=True)
```
-   **Models**: Define the database schema. `ImageField` is used to store references to files uploaded to the `media/` folder.
-   **Serializers**: (in `serializers.py`) Convert the Python model objects into **JSON** format, which the mobile app can understand.
-   **Views**: (in `views.py`) Handle the HTTP requests (e.g., `GET /api/testimonials/`) and return the serialized data.

---

## 📱 3. Frontend Design (React Native + TypeScript)

The frontend is designed for high performance and visual excellence.

### A. Navigation Logic (`AppNavigator.tsx`)
We use **React Navigation (Stack & Bottom Tabs)**.
-   **Bottom Tabs**: Allow quick switching between Home, Services, and Portfolio.
-   **Stack Navigator**: Handles "Deep Views" like tapping on a project to see its full details.

### B. API Integration (`api.service.ts`)
This is the bridge between Python and React.
```typescript
export const ApiService = {
    getTestimonials: async () => {
        const response = await api.get<any>('/testimonials/');
        // Handle both raw lists and paginated responses safely
        return Array.isArray(response.data) ? response.data : (response.data.results || []);
    },
};
```
-   **Robustness**: We use `Array.isArray` checks to prevent the app from crashing if the backend returns unexpected data formats (like pagination objects).

### C. Visual Excellence (`HomeScreen.tsx`)
We use **LinearGradient** and **Ionicons** to create a premium feel.
-   **Dynamic Image Loading**: We use a global `MEDIA_URL` helper to automatically prefix relative paths from the backend (e.g., `projects/img.jpg`) with the server's address (`http://localhost:8000/media/projects/img.jpg`).

---

## 🔗 4. How They Work Together

1.  **Request**: The mobile app (Frontend) sends a `GET` request to `http://10.0.2.2:8000/api/portfolio/`.
2.  **Processing**: The Django (Backend) receives the request, queries the PostgreSQL/SQLite database, and compiles a list of projects.
3.  **Response**: The Backend sends back a **JSON package** containing the data and image URLs.
4.  **Rendering**: The Frontend receives the JSON, updates its state (`useState`), and the screen automatically re-renders to show the new content.

---

## 🚀 5. Development Best Practices Used

-   **TypeScript Interfaces**: Every data object (Project, Service, Testimonial) has a strict interface to prevent coding errors.
-   **Platform Selection**: We use `Platform.select()` to ensure styles look great on both mobile (shadows) and web (`boxShadow`).
-   **Defensive Coding**: Every `.map()` function is wrapped in an `Array.isArray()` check to ensure the UI never crashes during data loading.

---

## 🛠️ How to run the Full Stack
1.  **Start Backend**: `python manage.py runserver`
2.  **Start Frontend**: `npx expo start`
3.  **Access Admin**: Go to `http://localhost:8000/admin` to manage your app's content live!
