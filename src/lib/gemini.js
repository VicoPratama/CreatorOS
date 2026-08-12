import { GoogleGenAI } from '@google/genai';

// Initialize Gemini API Client
// Note: We are using import.meta.env for Vite environment variables
export const geminiClient = new GoogleGenAI({ 
  apiKey: import.meta.env.VITE_GEMINI_API_KEY 
});
