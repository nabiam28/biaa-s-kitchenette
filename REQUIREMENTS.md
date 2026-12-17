# Requirements - Bia's Kitchenette

## To run the website
- Any modern browser (Chrome, Edge, Firefox, Safari).
- No installation, no build step, and no package manager required. Open `index.html` directly or deploy the folder to Vercel / GitHub Pages.
- Internet is optional for core features (used for Google Fonts: Bricolage Grotesque, Figtree; falls back cleanly to system fonts offline).

## Files
- `index.html`: Complete single-file frontend (HTML, CSS, JavaScript, and embedded 3D Fluent Emoji assets).
- `api/ai.js`: Optional zero-dependency Vercel Serverless Function for cloud Vision & LLM (`GEMINI_API_KEY`, `OPENAI_API_KEY`, or `ANTHROPIC_API_KEY`).
- `README.md`: Project overview and setup instructions.

## Features and Requirements
| Feature | Works locally / static hosting | Optional Cloud Upgrade |
|---|---|---|
| Kitchen inventory, diet profile, allergy filter | Yes (Browser only) | — |
| 56 recipes, search, servings scaler, match score | Yes (Browser only) | — |
| Scan Fridge (Receipt/List scan, Quick staples, Sample/Local photo scan) | Yes (Browser only) | Arbitrary photo OCR via `/api/ai` or personal API key |
| AI Chef Copilot (kitchen-aware Q&A, substitutions, shopping list) | Yes (Built-in Copilot) | Cloud LLM via `/api/ai` or personal API key |
| Custom recipe creation & 7-day meal plan | Yes (Browser only) | Cloud LLM via `/api/ai` or personal API key |

## To deploy on Vercel with Cloud AI
1. Push this repository to GitHub and import it in Vercel (Framework Preset: **Other** / static, no build command needed).
2. *(Optional)* In Vercel → Project Settings → Environment Variables, add one of: `GEMINI_API_KEY`, `OPENAI_API_KEY`, or `ANTHROPIC_API_KEY`.
3. Redeploy. Never commit API keys inside `index.html`.
