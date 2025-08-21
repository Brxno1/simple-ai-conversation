import { Body, Controller, Post, Res } from '@nestjs/common';
import { AiService } from './ai.service';
import { Response } from 'express';

@Controller('ai')
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Post('generate')
  async generateText(@Res() res: Response, @Body() body: { text: string }) {
    const { stream } = await this.ai.generateText(body.text);

    return stream.pipeTextStreamToResponse(res);
  }
}
