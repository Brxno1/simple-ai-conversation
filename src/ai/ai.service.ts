import { Injectable } from '@nestjs/common';
import { google } from '@ai-sdk/google';
import {
  extractReasoningMiddleware,
  wrapLanguageModel,
  streamText,
  smoothStream,
} from 'ai';

@Injectable()
export class AiService {
  async generateText(text: string) {
    const model = wrapLanguageModel({
      model: google('gemini-1.5-flash-002'),
      middleware: [extractReasoningMiddleware({ tagName: 'think' })],
    });

    const stream = streamText({
      model: model,
      prompt: text,
      experimental_transform: smoothStream({
        delayInMs: 20,
        chunking: 'word',
      }),
    });

    return { stream };
  }
}
