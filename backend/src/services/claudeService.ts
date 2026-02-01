import Anthropic from '@anthropic-ai/sdk';
import { config } from '../config/index.js';
import { ClaudeOptimizationResult } from '../types/index.js';
import { AppError } from '../middleware/errorHandler.js';

/**
 * Service class for interacting with Claude API
 */
class ClaudeService {
  private client: Anthropic;
  private readonly model = 'claude-sonnet-4-5-20250929';
  private readonly maxTokens = 4096;

  constructor() {
    this.client = new Anthropic({
      apiKey: config.anthropicApiKey,
    });
  }

  /**
   * System prompt for the prompt optimization task
   */
  private readonly systemPrompt = `You are an expert prompt engineer specializing in optimizing prompts for AI language models. Your task is to analyze user-provided prompts and improve them for clarity, specificity, effectiveness, and better AI responses.

When optimizing a prompt, you should:
1. Enhance clarity and remove ambiguity
2. Add specific details and context where needed
3. Structure the prompt logically
4. Include relevant constraints or requirements
5. Use clear instructions and formatting
6. Ensure the prompt is concise yet comprehensive
7. Apply prompt engineering best practices (e.g., role definition, clear output format, examples if needed)

Return your response in the following JSON format:
{
  "optimizedPrompt": "The improved version of the prompt",
  "improvements": ["List of specific improvements made", "Each as a separate item"],
  "reasoning": "Brief explanation of the optimization strategy"
}

Important: Return ONLY the JSON object, no additional text or markdown formatting.`;

  /**
   * Optimize a user prompt using Claude API
   */
  async optimizePrompt(
    userPrompt: string,
    context?: string
  ): Promise<ClaudeOptimizationResult> {
    if (!userPrompt || userPrompt.trim().length === 0) {
      throw new AppError(400, 'Prompt cannot be empty');
    }

    if (userPrompt.length > 10000) {
      throw new AppError(400, 'Prompt is too long (max 10,000 characters)');
    }

    try {
      const userMessage = context
        ? `Context: ${context}\n\nPrompt to optimize:\n${userPrompt}`
        : `Prompt to optimize:\n${userPrompt}`;

      const message = await this.client.messages.create({
        model: this.model,
        max_tokens: this.maxTokens,
        system: this.systemPrompt,
        messages: [
          {
            role: 'user',
            content: userMessage,
          },
        ],
        temperature: 0.7,
      });

      // Extract text content from the response
      const responseContent = message.content[0];
      if (responseContent.type !== 'text') {
        throw new Error('Unexpected response type from Claude API');
      }

      const responseText = responseContent.text.trim();

      // Parse JSON response
      let result: ClaudeOptimizationResult;
      try {
        // Remove markdown code blocks if present
        const cleanedResponse = responseText
          .replace(/```json\n?/g, '')
          .replace(/```\n?/g, '')
          .trim();

        result = JSON.parse(cleanedResponse);
      } catch (parseError) {
        console.error('Failed to parse Claude response:', responseText);
        throw new AppError(500, 'Failed to parse optimization result');
      }

      // Validate response structure
      if (!result.optimizedPrompt || !Array.isArray(result.improvements)) {
        throw new AppError(500, 'Invalid optimization result structure');
      }

      return result;
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      // Handle Anthropic API errors
      if (error instanceof Anthropic.APIError) {
        console.error('Anthropic API Error:', {
          status: error.status,
          message: error.message,
        });

        if (error.status === 401) {
          throw new AppError(500, 'Invalid API key configuration');
        }

        if (error.status === 429) {
          throw new AppError(429, 'Rate limit exceeded. Please try again later.');
        }

        throw new AppError(500, 'Failed to communicate with AI service');
      }

      // Generic error handling
      console.error('Unexpected error in Claude service:', error);
      throw new AppError(500, 'An unexpected error occurred during optimization');
    }
  }

  /**
   * Health check for Claude API connectivity
   */
  async healthCheck(): Promise<boolean> {
    try {
      // Simple API call to verify connectivity
      await this.client.messages.create({
        model: this.model,
        max_tokens: 10,
        messages: [
          {
            role: 'user',
            content: 'ping',
          },
        ],
      });
      return true;
    } catch (error) {
      console.error('Claude API health check failed:', error);
      return false;
    }
  }
}

// Export singleton instance
export const claudeService = new ClaudeService();
