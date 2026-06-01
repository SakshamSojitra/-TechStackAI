import { GoogleGenerativeAI } from '@google/generative-ai';

function getGeminiModel() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !String(apiKey).trim()) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const client = new GoogleGenerativeAI(apiKey);
  return client.getGenerativeModel({ model: 'gemini-2.0-flash' });
}

export async function generateAIResponse({ messages = [], prompt = '' }) {
  const model = getGeminiModel();

  const chatHistory = messages
    .filter((message) => message && typeof message.content === 'string')
    .map((message) => `${String(message.role || 'user')}: ${message.content}`)
    .join('\n');

  const userPrompt = [
    'You are TechStack AI, a premium assistant that responds clearly, professionally, and with concise technical accuracy.',
    chatHistory,
    prompt,
  ]
    .filter(Boolean)
    .join('\n\n');

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const result = await model.generateContent(userPrompt || 'Hello');
      return result.response.text();
    } catch (error) {
      if (error.status === 429 && attempt < 3) {
        const retryInfo = error.errorDetails?.find((d) => d['@type']?.includes('RetryInfo'));
        const retrySec = parseInt(retryInfo?.retryDelay) || attempt * 5;
        const delay = Math.min(retrySec * 1000, 60000);
        console.warn(`Rate limited. Retrying in ${delay / 1000}s (attempt ${attempt}/3)...`);
        await new Promise((res) => setTimeout(res, delay));
      } else {
        console.error('Gemini request failed:', error);
        throw error;
      }
    }
  }
}
