# Emulator Setup and VS Code Workflow Guide

This guide explains how to set up an **Android Emulator**, run your app, and use VS Code to see your changes in real-time.

---

## 🛠️ 1. Setting Up the Android Emulator

Since you are on Windows, the most reliable way to run an emulator is via **Android Studio**.

### A. Install Android Studio
1.  Download and install [Android Studio](https://developer.android.com/studio).
2.  During setup, ensure **Android Virtual Device (AVD)** is selected.

### B. Create a Virtual Device
1.  Open Android Studio.
2.  Go to **More Actions** > **Virtual Device Manager**.
3.  Click **Create Device**.
4.  Choose a phone (e.g., Pixel 7) and a system image (e.g., API 34).
5.  Click **Finish**.

### C. Launch the Emulator
1.  In the Virtual Device Manager, click the **Play** button next to your device.
2.  Wait for the Android phone to boot up on your screen.

---

## 💻 2. Running the App from VS Code

Once your emulator is running, follow these steps to see your app:

1.  **Open VS Code** and navigate to your `frontend` folder.
2.  **Open a Terminal** inside VS Code (Ctrl + `).
3.  **Start the Expo Server**:
    ```powershell
    npm start
    ```
4.  **Connect to Emulator**:
    -   Once the QR code appears, press **`a`** on your keyboard.
    -   Expo will automatically detect the running emulator and install the **Expo Go** app on it.
    -   The app will open automatically!

---

## 🔌 3. Enhancing the VS Code Experience

To work like a pro inside VS Code, install these extensions:

### A. Recommended Extensions
-   **Expo Tools**: Provides autocomplete for your `app.json` and helps with debugging.
-   **ES7+ React/Redux/React-Native snippets**: Allows you to type shorthand like `rnfe` to create a new component instantly.
-   **Prettier**: Automatically formats your code when you save.

### B. Viewing Console Logs
When the app is running, your terminal in VS Code becomes your "Console". 
-   If you use `console.log("Hello")` in your code, the message will appear **in the VS Code terminal**, not on the phone screen.

---

## ⚡ 4. Fast Refresh (The Magic of Development)
One of the best features of this setup is **Fast Refresh**:
1.  Arrange your windows so you can see **VS Code** on one side and the **Emulator** on the other.
2.  Change a piece of text or a color in `HomeScreen.tsx`.
3.  Press **Ctrl + S** (Save).
4.  **Watch the Emulator**: The app will update instantly (usually in less than 1 second) without you needing to restart anything!

---

## ❓ Troubleshooting
-   **Emulator not found?** Ensure Android Studio is fully updated and the device is actually "On" and sitting at the Android home screen.
-   **Port busy error?** If you get a port error, try running `npx expo start --clear` to reset the cache.
-   **Slow computer?** Emulators use a lot of RAM. If things are lagging, try using your **Physical Phone** with the Expo Go app instead!

---

**You are now ready to build and test like a professional mobile developer!**
