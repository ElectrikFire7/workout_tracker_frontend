# Complete Installation & Testing Guide

## Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages:

- React 18.2.0
- Redux Toolkit 2.2.0
- React Router 6.22.0
- Axios 1.6.7
- Tailwind CSS 3.4.1
- TypeScript 5.3.3
- Vite 5.1.0

## Step 2: Configure Backend URL

The `.env` file is already created with the default backend URL:

```
VITE_API_BASE_URL=http://localhost:8080/api
```

If your backend runs on a different URL or port, update this value.

## Step 3: Start Development Server

```bash
npm run dev
```

The app will start on `http://localhost:3000`

## Step 4: Test on Mobile Device

### Option A: Same Network Testing

1. Find your computer's IP address:
   - Windows: `ipconfig` (look for IPv4 Address)
   - Mac/Linux: `ifconfig` or `ip addr`
2. On your mobile device, navigate to: `http://YOUR_IP:3000`
3. Make sure your phone and computer are on the same WiFi network

### Option B: Add to Home Screen (PWA-like)

1. Open the app in your mobile browser
2. Tap the browser menu (3 dots)
3. Select "Add to Home Screen"
4. The app will behave like a native app

## Testing Checklist

### Authentication Flow

- [ ] Register a new account
- [ ] Logout
- [ ] Login with created account
- [ ] Verify token persistence (refresh page, should stay logged in)

### Session Management

- [ ] Create a new workout session
- [ ] View session list on home page
- [ ] Click on a session to view details
- [ ] Edit session date and duration
- [ ] Delete a session

### Exercise Management

- [ ] Add an exercise to a session
- [ ] View exercise list in session
- [ ] Click on an exercise to view details
- [ ] Edit exercise name and target group
- [ ] Delete an exercise

### Workout Sets

- [ ] Add a set to an exercise
- [ ] View all sets in exercise
- [ ] Edit set reps and weight
- [ ] Delete a set
- [ ] Verify volume calculation

### UI/UX Testing

- [ ] Test all touch interactions
- [ ] Verify modals slide up from bottom
- [ ] Check responsive layout on different screen sizes
- [ ] Test back navigation
- [ ] Verify loading states
- [ ] Check error messages display correctly

## Common Issues & Solutions

### Issue: Cannot connect to backend

**Solution:**

- Verify backend is running
- Check CORS is enabled on backend for `http://localhost:3000`
- Verify `VITE_API_BASE_URL` in `.env`

### Issue: Login fails with 401

**Solution:**

- Check backend authentication endpoint
- Verify JWT token generation on backend
- Check browser console for detailed error

### Issue: Data not persisting

**Solution:**

- Check browser local storage (DevTools > Application > Local Storage)
- Verify Redux persist is working
- Clear browser cache and try again

### Issue: Mobile keyboard covers input

**Solution:**

- This is handled by the viewport meta tag in `index.html`
- If still an issue, try scrolling the input into view

### Issue: TypeScript errors in IDE

**Solution:**

- Run `npm install` to install all dependencies
- Restart your IDE/editor
- Check that `node_modules` folder exists

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

To preview the production build:

```bash
npm run preview
```

## Backend API Requirements

Your backend should have these endpoints:

### Auth Endpoints

- `POST /api/auth/register` - Register user
  - Body: `{ username, email, password }`
  - Response: `{ token, user: { id, username, email } }`

- `POST /api/auth/login` - Login user
  - Body: `{ username, password }`
  - Response: `{ token, user: { id, username, email } }`

### Session Endpoints

- `GET /api/sessions` - Get all user sessions (requires JWT)
- `GET /api/sessions/:id` - Get session by ID
- `POST /api/sessions` - Create session
  - Body: `{ date, duration, exercises: [] }`
- `PUT /api/sessions/:id` - Update session
- `DELETE /api/sessions/:id` - Delete session

### Exercise Endpoints

- `GET /api/sessions/:sessionId/exercises/:exerciseId` - Get exercise
- `POST /api/sessions/:sessionId/exercises` - Create exercise
  - Body: `{ exerciseName, targetGroup, workoutSets: [] }`
- `PUT /api/sessions/:sessionId/exercises/:exerciseId` - Update exercise
- `DELETE /api/sessions/:sessionId/exercises/:exerciseId` - Delete exercise

### Workout Set Endpoints

- `POST /api/sessions/:sessionId/exercises/:exerciseId/sets` - Add set
  - Body: `{ reps, weight }`
- `PUT /api/sessions/:sessionId/exercises/:exerciseId/sets/:setId` - Update set
- `DELETE /api/sessions/:sessionId/exercises/:exerciseId/sets/:setId` - Delete set

All protected endpoints should accept JWT token in header:

```
Authorization: Bearer <token>
```

## Next Steps

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Test on desktop browser first
4. Test on mobile device
5. Report any issues or bugs

Enjoy tracking your workouts!
