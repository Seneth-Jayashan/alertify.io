import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private model: any;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    // Initialize Gemini 1.5 Flash (Fast & Cheap)
    const genAI = new GoogleGenerativeAI(apiKey || '');
    this.model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
  }

  async summarizeChange(oldText: string, newText: string): Promise<string> {
    // Truncate to avoid token limits (HTML is huge)
    const limit = 5000; 
    const cleanOld = oldText.substring(0, limit);
    const cleanNew = newText.substring(0, limit);

    const prompt = `
      You are a website change monitor.
      
      OLD CONTENT (Snippet):
      ${cleanOld}
      
      NEW CONTENT (Snippet):
      ${cleanNew}
      
      TASK:
      Compare these two HTML snippets.
      1. If the change is just timestamps, session IDs, or hidden tokens, return "IGNORE".
      2. If meaningful text changed (price, status, headlines), explain it in 1 short sentence.
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const text = result.response.text().trim();
      return text;
    } catch (error) {
      this.logger.error('AI Error', error);
      return 'AI Analysis Failed';
    }
  }
}