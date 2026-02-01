import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { claudeService } from '../services/claudeService.js';
import { OptimizeRequest, OptimizeResponse } from '../types/index.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';

const router = Router();

/**
 * Request validation schema
 */
const optimizeRequestSchema = z.object({
  prompt: z.string().min(1, 'Prompt is required').max(10000, 'Prompt is too long'),
  context: z.string().max(5000, 'Context is too long').optional(),
});

/**
 * POST /api/optimize
 * Optimize a user prompt using Claude AI
 */
router.post(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    // Validate request body
    const validationResult = optimizeRequestSchema.safeParse(req.body);

    if (!validationResult.success) {
      const firstError = validationResult.error.errors[0];
      throw new AppError(400, firstError.message);
    }

    const { prompt, context } = validationResult.data as OptimizeRequest;

    // Log request (in production, use proper logging library)
    console.log('Optimization request received:', {
      promptLength: prompt.length,
      hasContext: !!context,
      timestamp: new Date().toISOString(),
    });

    // Call Claude service
    const result = await claudeService.optimizePrompt(prompt, context);

    // Prepare response
    const response: OptimizeResponse = {
      originalPrompt: prompt,
      optimizedPrompt: result.optimizedPrompt,
      improvements: result.improvements,
    };

    // Log success
    console.log('Optimization successful:', {
      improvementsCount: result.improvements.length,
      timestamp: new Date().toISOString(),
    });

    res.json(response);
  })
);

export default router;
