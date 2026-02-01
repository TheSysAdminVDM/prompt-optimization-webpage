/**
 * API Service for communicating with the backend
 */

interface OptimizeResponse {
  optimizedPrompt: string
  metadata?: {
    processingTime?: number
    model?: string
  }
}

/**
 * Optimize a prompt by sending it to the backend API
 * @param prompt - The original prompt to optimize
 * @returns Promise containing the optimized prompt
 */
export async function optimizePrompt(prompt: string): Promise<OptimizeResponse> {
  try {
    const response = await fetch('http://localhost:3001/api/optimize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(
        errorData.error ||
        `Server error: ${response.status} ${response.statusText}`
      )
    }

    const data = await response.json()
    return data
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Unable to connect to the server. Please ensure the backend is running on port 3001.')
    }
    throw error
  }
}
