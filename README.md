# NestJS AI API

A simple NestJS API for AI conversations using Google's Gemini model with streaming capabilities.

## Features

- 🤖 **AI Conversations**: Simple chat interface powered by Google Gemini models
- 🔄 **Real-time Streaming**: Stream responses as they're generated
- 🧠 **Reasoning Extraction**: Built-in middleware to extract AI reasoning
- ⚡ **Smooth Streaming**: Word-based chunking for better UX

## Tech Stack

- **Framework**: NestJS
- **AI SDK**: Vercel AI SDK with Google provider
- **Language**: TypeScript
- **Package Manager**: pnpm
- **Testing**: Jest

## Prerequisites

- Node.js 18+
- pnpm
- Google AI API key

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd nest-ai
```

2. Install dependencies:

```bash
pnpm install
```

3. Set up environment variables:

```bash
cp .env.example .env
```

Add your Google AI API key to the `.env` file:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
PORT=3333
```

## Usage

### Development

Start the development server:

```bash
pnpm start:dev
```

The API will be available at `http://localhost:3333`

### Production

Build and start the production server:

```bash
pnpm build
pnpm start:prod
```

## API Endpoints

### POST `/ai/generate`

Simple conversation endpoint with AI streaming response.

**Request Body:**

```json
{
  "text": "Your prompt here"
}
```

**Response:**

- Streaming text response
- Content-Type: `text/plain`

**Example:**

```bash
curl -X POST http://localhost:3333/ai/generate \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello, how are you?"}'
```

## Project Structure

```
src/
├── ai/
│   ├── ai.controller.ts    # Single conversation endpoint
│   ├── ai.service.ts       # AI logic and streaming
│   ├── ai.module.ts        # Module configuration
│   └── ai.controller.spec.ts # Unit tests
└── main.ts                 # Application bootstrap
```

## Configuration

The AI service is configured with:

- **Model**: Google Gemini 1.5 Flash 002
- **Reasoning**: Extracted using `<think>` tags
- **Streaming**: Word-based chunking with 20ms delay
- **Middleware**: Reasoning extraction enabled

## Scripts

- `pnpm start:dev` - Start development server with hot reload
- `pnpm build` - Build for production
- `pnpm start:prod` - Start production server
- `pnpm test` - Run unit tests
- `pnpm test:watch` - Run tests in watch mode
- `pnpm test:cov` - Run tests with coverage
- `pnpm lint` - Lint and fix code
- `pnpm format` - Format code with Prettier

## Testing

Run the test suite:

```bash
pnpm test
```

Run tests with coverage:

```bash
pnpm test:cov
```

## License

This project is licensed under the UNLICENSED license.
