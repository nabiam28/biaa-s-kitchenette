# Bia’s Kitchenette

A smart culinary assistant and pantry manager: track your Refrigerator, Freezer, and Pantry, scan your fridge or grocery receipts, chat with the AI Chef, plan your week, and discover recipes filtered safely for your diet and allergies.

## Features

- **My Kitchen Inventory & Diet Profile:** Manage Refrigerator, Freezer, and Pantry shelves with live search, quick-add catalog, dark/light theme toggle, and deterministic allergy/dietary filtering.
- **Scan Fridge (3 Modes):**
  - **Photo Scan:** Upload or capture fridge photos (EXIF stripped automatically), test with the built-in Sample Fridge Photo, or connect Vision AI (Gemini, OpenAI, Claude, or Vercel `/api/ai`).
  - **Receipt & List Scan:** Paste a grocery receipt or WhatsApp list — cleans prices, quantities, and South Asian / kitchen aliases into a verification queue.
  - **Quick Staples:** One-tap staging for everyday essentials.
- **AI Chef Copilot:** Interactive chat that inspects your kitchen inventory, filters recipes by time/cuisine/ingredients, suggests allergy-safe substitutions, builds multi-course guest menus, and adds missing ingredients directly to your Shopping List.
- **56+ Recipes & Custom Recipe Composer:** Searchable recipe library with servings scaler (`½×` to `2×`), match score breakdown, one-click shopping list integration, and custom recipe generation.
- **Weekly Meal Plan & AI Lab:** 7-day Breakfast/Lunch/Dinner planner, interactive Shopping List, and live safety filter tester.

## How AI Works (Zero-Setup + Optional Cloud AI)

1. **Out of the box (Vercel, GitHub Pages, or local `index.html`):** The built-in **Smart Copilot** and **Multi-Mode Fridge Scanner** work immediately with zero API keys or servers required.
2. **Optional Vercel Cloud AI (`api/ai.js`):** Add `GEMINI_API_KEY`, `OPENAI_API_KEY`, or `ANTHROPIC_API_KEY` in your Vercel Project Settings → Environment Variables to enable cloud Vision & LLM for all visitors.
3. **Optional Personal API Key (BYOK):** Click **Smart Copilot** (or **AI Settings**) in the header to save a personal Gemini, OpenAI, or Anthropic key locally in your browser.

## Run Locally

Open `index.html` directly in any modern browser. There is no build step.

## Safety

Allergy filtering matches ingredient names and can miss hidden ingredients or cross-contact in packaged foods. Always read package labels carefully.

## Credits

Food art: Fluent Emoji by Microsoft (MIT License).
