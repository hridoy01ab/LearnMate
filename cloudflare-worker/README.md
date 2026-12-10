# Optional Gemini AI Tutor Worker

1. Create a Cloudflare account and install Wrangler on your PC (`npm install -g wrangler`).
2. In this folder run `wrangler login`.
3. Create a Gemini API key in Google AI Studio: https://aistudio.google.com/app/apikey
4. Set the secret (do not commit it):
   `wrangler secret put GEMINI_API_KEY`
5. Deploy:
   `wrangler deploy`
6. Copy the Worker URL, usually `https://learnmate-ai-tutor.<your-subdomain>.workers.dev/api/tutor`.
7. In LearnMate > Settings, paste that URL into “AI Tutor Worker URL” and save.

Free Gemini API tier has model-specific quotas and can change. Check current pricing and limits:
https://ai.google.dev/gemini-api/docs/pricing

Security note: This starter includes basic CORS and input length checks. Before public production launch, add stronger abuse controls (rate limiting, origin allowlist, request quotas, monitoring). A public Worker endpoint can be abused even when the API key is hidden.
