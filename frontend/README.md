# Prompt Optimizer - Frontend

A professional React application built with TypeScript and Tailwind CSS for optimizing AI prompts.

## Features

- **Modern UI/UX**: Clean, professional interface with smooth animations and transitions
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Side-by-Side Layout**: Original prompt on the left, optimized version on the right
- **Copy to Clipboard**: One-click copy functionality for optimized prompts
- **Real-time Feedback**: Loading states, error handling, and character counters
- **API Integration**: Communicates with backend at `http://localhost:3001/api/optimize`

## Tech Stack

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe code with full TypeScript support
- **Vite**: Lightning-fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Context API**: State management for theme

## Project Structure

```
frontend/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx       # App header with theme toggle
│   │   ├── PromptInput.tsx  # Input textarea for original prompt
│   │   ├── OptimizedOutput.tsx  # Output display with copy functionality
│   │   ├── SubmitButton.tsx # Submit button with loading state
│   │   └── LoadingSpinner.tsx   # Loading indicator
│   ├── context/
│   │   └── ThemeContext.tsx # Theme management context
│   ├── hooks/
│   │   └── useLocalStorage.ts  # Custom localStorage hook
│   ├── services/
│   │   └── api.ts           # API service for backend communication
│   ├── styles/
│   │   └── index.css        # Global styles and Tailwind imports
│   ├── types/
│   │   └── index.ts         # TypeScript type definitions
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── vite-env.d.ts        # Vite type definitions
├── public/                  # Static assets
├── index.html               # HTML entry point
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── postcss.config.js        # PostCSS configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Backend server running on `http://localhost:3001`

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd "d:\Projects\Promt Optimization Webpage\frontend"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server on port 5173
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Configuration

### Vite Configuration

The app is configured to:
- Run on port 5173
- Proxy `/api` requests to `http://localhost:3001`

### Tailwind Configuration

Custom theme extensions:
- Primary color palette (blue shades)
- Dark mode support via `class` strategy
- Custom animations
- Responsive breakpoints

### TypeScript Configuration

Strict mode enabled with:
- ES2020 target
- React JSX transform
- Full type checking

## Components Documentation

### Header
Displays app title with logo and theme toggle button (sun/moon icons).

### PromptInput
- Large textarea for entering original prompt
- Character counter
- Disabled state during API calls
- Helpful placeholder and tips

### OptimizedOutput
- Read-only textarea for optimized prompt
- Copy to clipboard button
- Loading overlay during optimization
- Character counter

### SubmitButton
- Gradient primary button
- Loading state with spinner
- Disabled when input is empty or loading

### LoadingSpinner
- Animated spinner with pulsing dot
- Progress indicators
- Status messages

## Theme System

The application supports both light and dark modes:

1. **System Preference Detection**: Automatically detects user's system theme preference
2. **Manual Toggle**: Users can switch themes via the header button
3. **Persistence**: Theme preference saved to localStorage
4. **Smooth Transitions**: 300ms transition between themes

## API Integration

### Endpoint
```
POST http://localhost:3001/api/optimize
```

### Request Format
```typescript
{
  "prompt": string
}
```

### Response Format
```typescript
{
  "optimizedPrompt": string,
  "metadata": {
    "processingTime": number,
    "model": string
  }
}
```

### Error Handling
- Network errors (server not running)
- HTTP errors (4xx, 5xx responses)
- Timeout handling
- User-friendly error messages

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Development Guidelines

### Code Style
- Use TypeScript for all new files
- Follow React hooks best practices
- Use Tailwind utility classes
- Keep components small and focused
- Add proper type definitions

### Component Guidelines
- Props should be typed with interfaces
- Use functional components with hooks
- Export default for components
- Keep business logic in hooks or services

### Styling Guidelines
- Use Tailwind utility classes
- Follow dark mode conventions (`dark:` prefix)
- Maintain consistent spacing (4, 6, 8px multiples)
- Use transition utilities for animations

## Troubleshooting

### Port Already in Use
If port 5173 is already in use, modify `vite.config.ts`:
```typescript
server: {
  port: 5174, // or any available port
}
```

### Backend Connection Issues
Ensure the backend server is running on port 3001. Check console for detailed error messages.

### Theme Not Persisting
Clear localStorage and reload:
```javascript
localStorage.clear()
location.reload()
```

## Future Enhancements

- [ ] Add prompt history feature
- [ ] Export prompts to file
- [ ] Multiple optimization modes
- [ ] Prompt templates library
- [ ] Keyboard shortcuts
- [ ] A/B comparison view
- [ ] Analytics integration

## Contributing

1. Follow the existing code style
2. Add TypeScript types for all new code
3. Test in both light and dark modes
4. Ensure responsive design works on all breakpoints
5. Add comments for complex logic

## License

MIT License - see LICENSE file for details

## Support

For issues or questions, please contact the development team or create an issue in the repository.
