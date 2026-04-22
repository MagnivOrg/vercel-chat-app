# Relay Chat Demo

A simple Next.js App Router scaffold for a chat app built with the Vercel AI SDK and the direct OpenAI provider.

## What is included

- A streaming chat interface powered by `useChat`
- A `ToolLoopAgent` with three mocked server-side tools
- Typed UI messages via `InferAgentUIMessage`
- An API route that streams agent responses with `createAgentUIStreamResponse`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local env file from the example:

```bash
cp .env.example .env.local
```

3. Add your OpenAI API key to `.env.local`:

```bash
OPENAI_API_KEY=your_key_here
```

4. Start the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Model configuration

The scaffold uses the direct OpenAI provider from `@ai-sdk/openai` and defaults to `gpt-5`, matching the current example on the AI SDK OpenAI provider docs. You can override that with:

```bash
OPENAI_MODEL=your_preferred_model
```

## Useful scripts

- `npm run dev`
- `npm run lint`
- `npm run typecheck`
