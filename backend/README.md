# Prompt Optimization Backend

A professional Node.js/Express backend application that uses Claude AI to optimize user prompts for better clarity, specificity, and effectiveness.

## Features

- **TypeScript**: Full type safety and modern JavaScript features
- **Express**: Fast, minimalist web framework
- **Claude AI Integration**: Leverages Anthropic's Claude API for intelligent prompt optimization
- **Security**: Helmet middleware for security headers
- **CORS**: Configurable cross-origin resource sharing
- **Error Handling**: Centralized error handling with custom error classes
- **Validation**: Request validation using Zod
- **Logging**: HTTP request logging with Morgan
- **Hot Reload**: Development server with automatic restart on file changes

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Anthropic API key

## Installation

1. Clone the repository and navigate to the backend directory:
```bash
cd "d:\Projects\Promt Optimization Webpage\backend"
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Add your Anthropic API key to the `.env` file:
```env
ANTHROPIC_API_KEY=your_actual_api_key_here
PORT=3001
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── index.ts              # Configuration management
│   ├── middleware/
│   │   ├── cors.ts               # CORS configuration
│   │   └── errorHandler.ts      # Error handling middleware
│   ├── routes/
│   │   └── optimize.ts           # Optimization route handlers
│   ├── services/
│   │   └── claudeService.ts     # Claude API integration
│   ├── types/
│   │   └── index.ts              # TypeScript type definitions
│   └── server.ts                 # Main application entry point
├── .env.example                  # Environment variables template
├── .gitignore                    # Git ignore rules
├── package.json                  # Project dependencies
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

## Scripts

- **Development**: Run with hot reload
  ```bash
  npm run dev
  ```

- **Build**: Compile TypeScript to JavaScript
  ```bash
  npm run build
  ```

- **Production**: Run compiled code
  ```bash
  npm start
  ```

- **Clean**: Remove build artifacts
  ```bash
  npm run clean
  ```

## API Endpoints

### Health Check
```
GET /api/health
```
Returns the health status of the API.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2026-02-01T10:00:00.000Z",
  "service": "Prompt Optimization API",
  "version": "1.0.0"
}
```

### Optimize Prompt
```
POST /api/optimize
```
Optimizes a user-provided prompt using Claude AI.

**Request Body:**
```json
{
  "prompt": "Your prompt to optimize",
  "context": "Optional context information"
}
```

**Response:**
```json
{
  "originalPrompt": "Your original prompt",
  "optimizedPrompt": "The improved version",
  "improvements": [
    "Added specific role definition",
    "Clarified expected output format",
    "Enhanced with relevant context"
  ]
}
```

**Error Response:**
```json
{
  "error": "ValidationError",
  "message": "Prompt is required",
  "statusCode": 400,
  "timestamp": "2026-02-01T10:00:00.000Z"
}
```

## Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Server port | 3001 | No |
| `NODE_ENV` | Environment (development/production/test) | development | No |
| `ANTHROPIC_API_KEY` | Anthropic API key for Claude | - | Yes |
| `ALLOWED_ORIGINS` | Comma-separated list of allowed CORS origins | localhost:3000,localhost:5173 | No |

## Error Handling

The application uses a centralized error handling system:

- **AppError**: Custom error class for operational errors
- **Global Error Handler**: Catches all errors and returns consistent responses
- **Async Handler**: Wrapper for async route handlers to catch Promise rejections
- **Validation Errors**: Zod schema validation with detailed error messages

## Security

- **Helmet**: Sets various HTTP headers for security
- **CORS**: Configurable origin whitelist
- **Input Validation**: All inputs validated before processing
- **Rate Limiting**: Can be added via express-rate-limit
- **API Key Protection**: Sensitive credentials stored in environment variables

## Development

### Running the Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3001` with hot reload enabled.

### Testing the API

Using curl:
```bash
# Health check
curl http://localhost:3001/api/health

# Optimize prompt
curl -X POST http://localhost:3001/api/optimize \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Write a story about a cat"}'
```

Using Postman or similar tools:
1. Set method to POST
2. URL: `http://localhost:3001/api/optimize`
3. Body (JSON):
```json
{
  "prompt": "Write a story about a cat",
  "context": "For children aged 5-7"
}
```

## Production Deployment

1. Build the application:
```bash
npm run build
```

2. Set environment variables for production:
```env
NODE_ENV=production
PORT=3001
ANTHROPIC_API_KEY=your_production_api_key
ALLOWED_ORIGINS=https://yourdomain.com
```

3. Start the server:
```bash
npm start
```

### Deployment Platforms

- **Docker**: Dockerfile can be created for containerization
- **Heroku**: Add Procfile with `web: npm start`
- **AWS**: Deploy to EC2, ECS, or Lambda
- **DigitalOcean**: App Platform or Droplets
- **Vercel/Netlify**: Serverless functions

## Troubleshooting

### Common Issues

1. **"ANTHROPIC_API_KEY is required" error**
   - Ensure `.env` file exists and contains valid API key
   - Check that dotenv is loading properly

2. **CORS errors**
   - Add your frontend URL to `ALLOWED_ORIGINS` in `.env`
   - Verify the origin is correctly formatted (no trailing slash)

3. **Port already in use**
   - Change `PORT` in `.env` file
   - Kill the process using the port

4. **Module not found errors**
   - Run `npm install` to ensure all dependencies are installed
   - Check that `.js` extensions are used in imports

## License

MIT

## Support

For issues and questions, please contact the development team or open an issue in the repository.
