# 🔗 THE MASTER GUIDE: Integration, Endpoints, and Requirements

This guide explains **EVERYTHING** about how the two halves of your app (the brain and the body) talk to each other. It is designed to be easy to follow, even if you are new to coding.

---

## 🛰️ 1. The API Map: How the App Asks Questions

An **API Endpoint** is like a specific desk at a post office. If the mobile app wants a specific type of information, it has to go to the right "desk."

### A. The "Services" Desk
- **Endpoint**: `/services/categories/`
- **What it does**: This is the "Main Menu." It gives the app a list of your top-level industries (EduTech, CommTech, etc.).
- **How it's used**: The Home Screen calls this to draw the "Our Solutions" grid.
- **Backend Logic**: Django goes into the `ServiceCategory` table, grabs everything, and turns it into a list.

- **Endpoint**: `/services/categories/by-name/{name}/`
- **What it does**: This is the "Deep Dive." It gives **EVERYTHING** related to one industry.
- **Why it's important**: When you tap "EduTech," the app doesn't just want a description; it wants the list of services (like School App) and the features (like Attendance). This endpoint "nests" all that data together in one big package.

### B. The "Portfolio" Desk
- **Endpoint**: `/portfolio/featured/`
- **What it does**: This is the "Best of the Best." 
- **The Secret Logic**: We don't want to show 50 projects on the Home Screen because it would be too slow. This endpoint only sends the top few projects that you've marked as "Featured" in your admin panel.
- **Frontend Use**: It feeds the sliding carousel on the Home Screen.

### C. The "Testimonials" Desk
- **Endpoint**: `/testimonials/`
- **What it does**: Collects all your 5-star reviews.
- **Custom Detail**: It automatically filters out any reviews you've marked as "Inactive," so only your best feedback is shown to the public.

---

## 📱 2. Technical Requirements: The "Foundation"

To build a house, you need tools. To run this app, you need these specific "Digital Tools."

### 1. Node.js (The Engine)
- **Why?**: It’s the engine that runs JavaScript on your computer. Without it, the "npm" commands that start your frontend won't work.

### 2. Python & Django (The Brain)
- **Why?**: Python is the language of the "brain." Django is the framework that manages your database. It’s like the librarian who knows where every single project and image is stored.

### 3. Expo SDK (The Translator)
- **Why?**: Writing different code for Android and iPhone is hard. Expo lets you write code **once**, and it translates that code into language both Android and iPhone can understand.

### 4. Axios (The Postman)
- **Why?**: Your mobile app and your server are in two different "cities." Axios is the postman who drives back and forth, carrying the data (JSON) between them.

---

## 🧩 3. The "Secret Sauce" of Integration

### A. The "Media Prefix" Magic
The backend saves images as simple paths like `projects/my_app.jpg`. 
- **The Problem**: A mobile phone doesn't know where `projects/my_app.jpg` is.
- **The Solution**: In our `api.ts` file, we tell the app: *"Whenever you see an image path, add 'http://10.0.2.2:8000/media/' to the front of it."* 
- **The Result**: The app now has a full web link it can download and show.

### B. CORS (The "Security Guard")
Imagine if any random website could steal your data. **CORS** is the security guard.
- **How it works**: In your `settings.py`, we tell the guard: *"Only allow requests from these specific IP addresses."*
- **Why it's important**: This keeps your server safe from hackers while still letting your mobile app talk to it freely.

### C. Defensive Code (The "Safety Net")
Sometimes the internet is slow or a server is down.
- **The Logic**: Instead of just saying `categories.map()`, we say `Array.isArray(categories) && categories.map()`.
- **Meaning**: *"Hey, React! Only try to draw these categories if you actually received a valid list. If the list is empty or broken, don't crash the app—just wait."*

---

## 🎭 4. The Data Journey (Step-by-Step)

1. **User Action**: You tap "Portfolio" on your phone.
2. **The Request**: The app calls the "Postman" (Axios) to go to the `/portfolio/` desk.
3. **The Brain**: Django (the librarian) looks in the database, grabs the images and titles.
4. **The Package**: The librarian wraps them in a "JSON Package" and hands it back to the Postman.
5. **The Delivery**: Axios arrives back at the app with the JSON.
6. **The Update**: The app saves this data into its "State" (memory).
7. **The Display**: The screen sees the new data and immediately "paints" the projects on your phone screen.

---

**Does this step-by-step breakdown make the connections clearer? I can explain any single part even further if you need!**
