/**
 * Type definitions for the Prompt Optimizer application
 */

export interface OptimizeRequest {
  prompt: string
}

export interface OptimizeResponse {
  optimizedPrompt: string
  metadata?: {
    processingTime?: number
    model?: string
    tokensUsed?: number
  }
}

export interface ApiError {
  error: string
  details?: string
  statusCode?: number
}

export type Theme = 'light' | 'dark'

export interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
}
