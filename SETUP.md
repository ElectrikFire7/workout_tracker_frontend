# Quick Setup Guide

## Prerequisites

- Node.js 18+ installed
- Backend server running (default: http://localhost:8080)

## Installation Steps

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure API endpoint:**
   - The `.env` file is already created with default settings
   - If your backend runs on a different URL, update `VITE_API_BASE_URL` in `.env`

3. **Start development server:**

   ```bash
   npm run dev
   ```

4. **Access the app:**
   - Open http://localhost:3000 in your mobile browser or desktop
   - For mobile testing, use your computer's IP address (e.g., http://192.168.1.x:3000)

## First Time Use

1. Register a new account on the login page
2. Create your first workout session
3. Add exercises to the session
4. Track sets and reps for each exercise

## Mobile Testing

To test on your mobile device:

1. Ensure your phone and computer are on the same network
2. Find your computer's IP address
3. Access `http://YOUR_IP:3000` from your mobile browser
4. Add to home screen for app-like experience

## Build for Production

```bash
npm run build
npm run preview
```

## Troubleshooting

**CORS Issues:**

- Ensure your backend allows requests from `http://localhost:3000`
- Check backend CORS configuration

**API Connection Failed:**

- Verify backend is running
- Check `VITE_API_BASE_URL` in `.env`
- Check browser console for errors

**Login Issues:**

- Verify backend JWT configuration
- Check network tab for API responses
