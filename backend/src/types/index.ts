/**
 * Request/Response Types
 */

export interface OptimizeRequest {
  prompt: string;
  context?: string;
}

export interface OptimizeResponse {
  originalPrompt: string;
  optimizedPrompt: string;
  improvements: string[];
  tokensUsed?: number;
}

export interface HealthResponse {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  service: string;
  version: string;
}

export interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
}

/**
 * Claude API Types
 */

export interface ClaudeOptimizationResult {
  optimizedPrompt: string;
  improvements: string[];
  reasoning?: string;
}
