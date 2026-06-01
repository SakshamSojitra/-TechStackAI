import { asyncHandler } from '../utils/asyncHandler.js';
import { generateAIResponse } from '../services/aiService.js';

export const generate = asyncHandler(async (request, response) => {
  try {
    const { messages = [], prompt = '' } = request.body;
    const generatedText = await generateAIResponse({ messages, prompt });
    response.json({ success: true, response: generatedText });
  } catch (error) {
    const status = error.status === 429 ? 429 : 500;
    const message = error.status === 429
      ? 'AI rate limit reached. Please wait a moment and try again.'
      : error.message;
    response.status(status).json({ success: false, message });
  }
});
