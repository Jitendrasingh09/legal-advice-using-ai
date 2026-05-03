# Legal Counsel for Indian Law

This project is now a Next.js app that helps lawyers draft first-pass legal analysis for Indian criminal law, constitutional law, and human rights matters.

## What it does

- Collects case facts and a targeted legal question.
- Returns a structured brief with relevant law, constitutional points, human rights considerations, and next steps.
- Uses a server-side Gemini route when an API key is available.
- Falls back to a deterministic brief when no key is configured.

## Setup

1. Install dependencies.

	```bash
	npm install
	```

2. Add your Gemini API key to `.env.local` or `.env`.

	```bash
	GEMINI_API_KEY=your_api_key_here
	```

	If you already have `VITE_API_KEY` in your environment, the server route will also read it.

3. Start the app.

	```bash
	npm run dev
	```

4. Build for production.

	```bash
	npm run build
	```

## Notes

- This is a legal research aid, not a substitute for verified legal research or counsel.
- The app is focused on Indian criminal procedure, constitutional safeguards, and human rights analysis.
