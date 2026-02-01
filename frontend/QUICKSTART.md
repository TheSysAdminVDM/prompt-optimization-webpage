# Quick Start Guide

Get the Prompt Optimizer frontend up and running in minutes!

## Installation & Running

### Step 1: Install Dependencies

Open a terminal in the frontend directory and run:

```bash
cd "d:\Projects\Promt Optimization Webpage\frontend"
npm install
```

This will install all required packages:
- React & React DOM
- TypeScript
- Vite
- Tailwind CSS
- ESLint and type definitions

### Step 2: Start Development Server

```bash
npm run dev
```

The application will start on `http://localhost:5173`

### Step 3: Verify Backend Connection

Make sure your backend API is running on `http://localhost:3001` before testing the optimize functionality.

## What You'll See

1. **Header**: Title "Prompt Optimizer" with a theme toggle button (sun/moon icon)
2. **Main Area**: Two side-by-side textareas
   - Left: Input for your original prompt
   - Right: Output showing the optimized prompt
3. **Buttons**:
   - "Optimize Prompt" - Sends your prompt to the backend
   - "Clear" - Clears both textareas
4. **Footer**: Credits and tech stack info

## Using the Application

### Basic Workflow

1. Enter your prompt in the left textarea
2. Click "Optimize Prompt"
3. Wait for the API response (loading indicator will show)
4. View the optimized prompt on the right
5. Click "Copy" to copy the optimized prompt to clipboard

### Theme Toggle

Click the sun/moon icon in the header to switch between light and dark modes. Your preference is saved automatically.

### Error Handling

If the backend is not running, you'll see a user-friendly error message. Make sure the backend is running on port 3001.

## Production Build

To create a production build:

```bash
npm run build
```

Output will be in the `dist` folder.

To preview the production build:

```bash
npm run preview
```

## Troubleshooting

### "Cannot find module" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port 5173 already in use
Edit `vite.config.ts` and change the port number:
```typescript
server: {
  port: 5174, // or any available port
}
```

### Backend connection fails
- Verify backend is running on port 3001
- Check browser console for detailed error messages
- Ensure CORS is configured on the backend

### TypeScript errors
```bash
npm run build
```
This will show all TypeScript errors if any exist.

## Development Tips

- Hot Module Replacement (HMR) is enabled - changes appear instantly
- Check browser console for detailed error messages
- Use React DevTools browser extension for debugging
- Theme preference persists in localStorage
- All API errors are logged to console

## Next Steps

- Customize the theme colors in `tailwind.config.js`
- Add more features to the components
- Configure environment variables in `.env`
- Connect to your actual backend API

## Support

For detailed documentation, see [README.md](./README.md)
