# Gemini Vazirmatn Font Fix

This Chrome extension sets the **Vazirmatn** font for Persian text on `gemini.google.com` while preserving the default font (Google Sans/Roboto) for English text.

## Installation

1. Open Google Chrome.
2. Navigate to `chrome://extensions`.
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked**.
5. Select this folder (`GeminiFontFix`).
6. Refresh `gemini.google.com`.

## How it works

It injects a CSS font stack:
`"Google Sans", "Roboto", "Vazirmatn", sans-serif`

- **English text**: Finds a match in `Google Sans` or `Roboto` (Latin characters) and uses it.
- **Persian text**: Skips `Google Sans`/`Roboto` (if they lack Persian glyphs) and falls back to `Vazirmatn`.
