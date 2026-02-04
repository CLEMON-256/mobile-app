# 🛠️ HOW-TO: Customize, Expand, and Understand Patterns

If you want to change the app or add new features, you need to understand the **Patterns** we used. This guide explains how to perform common tasks.

---

## 🎨 1. How to Change the "Look" (Theme)

Don't search for colors in every file! We use a central system.

- **File**: `frontend/src/theme/colors.ts`
- **What to do**: Look for `primary: '#007AFF'`. Change that hex code to something else (like `#FF0000` for red).
- **Result**: Every button, header, and icon in the app that uses `colors.primary` will change instantly.

---

## 🏗️ 2. How to Add a New Database Table (Backend)

Example: You want to add a "Team Members" section.

1.  **Create the Model**: In `backend/models.py`, create a `TeamMember` class.
2.  **Translate it**: Create a `TeamMemberSerializer` in `serializers.py`.
3.  **Make it Public**: Add it to a `ViewSet` in `views.py`.
4.  **Register URL**: Add it to `urls.py`.
5.  **Run Migrations**: 
    ```powershell
    python manage.py makemigrations
    python manage.py migrate
    ```
- **Explanation**: This 5-step pattern is exactly how we built the Testimonials and Portfolio features. It ensures your data is saved safely in the database.

---

## 📱 3. How to Add a New Screen (Frontend)

1.  **Create the File**: Create `NewScreen.tsx` in `src/screens/`.
2.  **Define the Code**: Use the "Template" below.
3.  **Register it**: Add it to the list in `src/navigation/AppNavigator.tsx`.

### The "Standard Pattern" Template for a Screen:
```typescript
const NewScreen = () => {
  // 1. Storage for your data
  const [data, setData] = useState([]);

  // 2. The code that fetches the data
  useEffect(() => {
    // fetchData() logic goes here
  }, []);

  // 3. The "Drawing" (UI)
  return (
    <View style={styles.container}>
      <Text>Your Content Here</Text>
    </View>
  );
};
```

---

## 🔗 4. How to Connect a New Frontend Screen to the Backend

1.  **Add to Service**: Open `src/services/api.service.ts`.
2.  **Add the Function**:
    ```typescript
    getTeam: async () => {
      const resp = await api.get('/team/');
      return resp.data;
    }
    ```
3.  **Call it**: In your screen, call `ApiService.getTeam()`.

---

## 🧩 5. Common Code "Shortcuts" to Know

- **`.map()`**: This is the "Loop." We use it whenever we have a list of things (like projects) and we want to draw them one by one.
- **`{item.title}`**: This is "Interpolation." It means "Find the title of this item and put the text here."
- **`navigation.navigate('Name')`**: This is the command to change screens.

---

## 🛡️ 6. Troubleshooting "The Missing Explanation"

- **Why is the data not showing?** -> Check if your backend server is running (`runserver`).
- **Why is the image missing?** -> Check if your `MEDIA_URL` in `api.ts` correctly points to your laptop's IP.
- **Why did the app crash?** -> Look at the VS Code terminal for a "TypeError." It usually means the backend sent something the frontend wasn't expecting.

---

**Does having these "Step-by-Step" instructions make the code much more explainable for you? I am here to clarify any single line if you choose one!**
