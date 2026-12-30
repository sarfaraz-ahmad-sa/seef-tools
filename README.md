# SEEF Tools

**123 free, private, offline-first browser tools for everyday work — text, developer, encoding, converters, calculators, finance, date, SEO, color and health.**

[![Tools](https://img.shields.io/badge/Tools-123-0F766E?style=for-the-badge)](#tools)
[![Live](https://img.shields.io/badge/Live-sarfaraz--ahmad--sa.github.io%2Fseef--tools-0F766E?style=for-the-badge)](https://sarfaraz-ahmad-sa.github.io/seef-tools/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

Curated by [Sarfaraz Ahmad](https://github.com/sarfaraz-ahmad-sa) — Full-Stack Developer & Team Lead.

**Live:** https://sarfaraz-ahmad-sa.github.io/seef-tools/

---

## Why SEEF Tools?

- **Nothing uploaded** — every tool runs locally in your browser. No server receives your text, numbers or files.
- **Works offline** — once the page is loaded, the tools keep working without internet.
- **No signup, no tracking** — open a tool and use it.
- **Open source** — read the code or suggest an improvement.

## Tools (123)

### ✍️ Text — 26 tools
Uppercase, Lowercase, Title Case, Sentence Case, camelCase, PascalCase, snake_case, kebab-case, Reverse Text, Word Counter, Character Counter, Sort Lines, Remove Duplicate Lines, Remove Empty Lines, Trim Line Spaces, Number Lines, Find & Replace, Remove Line Breaks, Text Repeater, Word Frequency Counter, URL Slug Generator, Remove Accents, Text Diff Checker, Lorem Ipsum Generator, Text to Binary, Binary to Text.

### 🔐 Encode & Decode — 15 tools
Base64 Encode/Decode, URL Encode/Decode, HTML Encode/Decode, Hex Encode/Decode, ROT13, Unicode Escape/Unescape, Leetspeak, Morse Code Encoder/Decoder, JWT Decoder.

### 💻 Developer — 15 tools
JSON Formatter, JSON Minifier, JSON Validator, CSV to JSON, JSON to CSV, Regex Tester, Unix Timestamp to Date, Date to Unix Timestamp, UUID v4 Generator, Strong Password Generator, Hash Generator (SHA-1/256/384/512), CSS Minifier, HTML Minifier, Random String Generator, Markdown to HTML.

### 🔄 Converters — 13 tools
Temperature, Length, Weight, Area, Volume, Speed, Time, Data Storage, Pressure, Energy, Power, Angle, Number Base (binary/octal/decimal/hex).

### ⏰ Date & Time — 8 tools
Age Calculator, Date Difference, Add/Subtract Days, Day of Week Finder, Countdown to Date, Pomodoro Timer, Stopwatch, Week Number.

### 🌐 Web & SEO — 9 tools
Meta Tag Generator, Open Graph Tag Generator, Robots.txt Generator, XML Sitemap Generator, UTM Campaign Link Builder, URL Parser, HTTP Status Code Lookup, MIME Type Lookup, Keyword Density Checker.

### 🎨 Color & CSS — 10 tools
HEX to RGB, RGB to HEX, RGB to HSL, HSL to RGB, CSS Gradient Generator, Box Shadow Generator, Border Radius Generator, Text Shadow Generator, WCAG Contrast Checker, Color Shades Generator.

### 🧮 Calculators — 10 tools
Percentage, Percentage Change, Average, Sum, Random Number Generator, Number to Words, Number to Roman Numerals, Roman Numerals to Number, Standard Deviation, Aspect Ratio.

### 💰 Finance — 12 tools
Loan EMI Calculator, Compound Interest, Simple Interest, Discount, Tip, Split Bill, GST/VAT, Profit Margin, Zakat Calculator, Savings Goal, Break-even, Unit Price Comparison.

### 🩺 Health & Daily — 5 tools
BMI Calculator, Daily Water Intake, Daily Calorie (TDEE), Ideal Weight, Sleep Time Calculator.

## Features

- Instant search across all 123 tools (by name, description or category)
- Category chips with live counts
- Shareable deep links: `#tool/json-format`, `#tool/emi-calculator`, `#tool/bmi`
- One-click copy on every result
- Live previews for CSS gradient, shadow, radius and contrast tools
- Related tools list inside each tool
- Fully responsive — works on desktop and mobile
- Zero dependencies, no build step, no tracking scripts

## Privacy

Everything runs in your browser with plain JavaScript. There are no analytics scripts, no cookies, no ads and no network calls while you use a tool. Hash generation uses the browser's built-in Web Crypto API.

## This repository

| File | Purpose |
| :-- | :-- |
| `index.html` | Page shell and styles |
| `app.js` | Tool registry (123 tools) and UI engine |
| `LICENSE` | MIT licence |

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Standalone tool repositories

Every flagship tool also has its own repository with a dedicated live demo:

| Tool | Repository | Live |
| :-- | :-- | :-- |
| JSON Formatter | [json-formatter](https://github.com/sarfaraz-ahmad-sa/json-formatter) | [demo](https://sarfaraz-ahmad-sa.github.io/json-formatter/) |
| Regex Tester | [regex-tester](https://github.com/sarfaraz-ahmad-sa/regex-tester) | [demo](https://sarfaraz-ahmad-sa.github.io/regex-tester/) |
| Strong Password Generator | [password-generator](https://github.com/sarfaraz-ahmad-sa/password-generator) | [demo](https://sarfaraz-ahmad-sa.github.io/password-generator/) |
| Hash Generator | [hash-generator](https://github.com/sarfaraz-ahmad-sa/hash-generator) | [demo](https://sarfaraz-ahmad-sa.github.io/hash-generator/) |
| Base64 Encoder & Decoder | [base64-toolkit](https://github.com/sarfaraz-ahmad-sa/base64-toolkit) | [demo](https://sarfaraz-ahmad-sa.github.io/base64-toolkit/) |
| Text Diff Checker | [text-diff](https://github.com/sarfaraz-ahmad-sa/text-diff) | [demo](https://sarfaraz-ahmad-sa.github.io/text-diff/) |
| Word & Character Counter | [word-counter](https://github.com/sarfaraz-ahmad-sa/word-counter) | [demo](https://sarfaraz-ahmad-sa.github.io/word-counter/) |
| Markdown to HTML | [markdown-to-html](https://github.com/sarfaraz-ahmad-sa/markdown-to-html) | [demo](https://sarfaraz-ahmad-sa.github.io/markdown-to-html/) |
| CSV to JSON | [csv-json-converter](https://github.com/sarfaraz-ahmad-sa/csv-json-converter) | [demo](https://sarfaraz-ahmad-sa.github.io/csv-json-converter/) |
| Unit Converter | [unit-converter](https://github.com/sarfaraz-ahmad-sa/unit-converter) | [demo](https://sarfaraz-ahmad-sa.github.io/unit-converter/) |
| Loan EMI Calculator | [emi-calculator](https://github.com/sarfaraz-ahmad-sa/emi-calculator) | [demo](https://sarfaraz-ahmad-sa.github.io/emi-calculator/) |
| Zakat Calculator | [zakat-calculator](https://github.com/sarfaraz-ahmad-sa/zakat-calculator) | [demo](https://sarfaraz-ahmad-sa.github.io/zakat-calculator/) |
| BMI Calculator | [bmi-calculator](https://github.com/sarfaraz-ahmad-sa/bmi-calculator) | [demo](https://sarfaraz-ahmad-sa.github.io/bmi-calculator/) |
| Color Converter | [color-converter](https://github.com/sarfaraz-ahmad-sa/color-converter) | [demo](https://sarfaraz-ahmad-sa.github.io/color-converter/) |
| CSS Gradient Generator | [css-gradient-generator](https://github.com/sarfaraz-ahmad-sa/css-gradient-generator) | [demo](https://sarfaraz-ahmad-sa.github.io/css-gradient-generator/) |
| UTM Builder | [utm-builder](https://github.com/sarfaraz-ahmad-sa/utm-builder) | [demo](https://sarfaraz-ahmad-sa.github.io/utm-builder/) |
| Meta Tag Generator | [meta-tag-generator](https://github.com/sarfaraz-ahmad-sa/meta-tag-generator) | [demo](https://sarfaraz-ahmad-sa.github.io/meta-tag-generator/) |
| JWT Decoder | [jwt-decoder](https://github.com/sarfaraz-ahmad-sa/jwt-decoder) | [demo](https://sarfaraz-ahmad-sa.github.io/jwt-decoder/) |
| Unix Timestamp Converter | [unix-timestamp-converter](https://github.com/sarfaraz-ahmad-sa/unix-timestamp-converter) | [demo](https://sarfaraz-ahmad-sa.github.io/unix-timestamp-converter/) |
| Pomodoro Timer | [pomodoro-timer](https://github.com/sarfaraz-ahmad-sa/pomodoro-timer) | [demo](https://sarfaraz-ahmad-sa.github.io/pomodoro-timer/) |

## Related SEEF tools

- [SEEF Invoice](https://sarfaraz-ahmad-sa.github.io/seefinvoice/) — invoice generator with PDF export
- [SEEF QR](https://sarfaraz-ahmad-sa.github.io/seefqr/) — custom QR code generator
- [SEEF Compress](https://sarfaraz-ahmad-sa.github.io/seefcompress/) — image compressor & converter
- [SEEF Icons](https://sarfaraz-ahmad-sa.github.io/seeficons/) — 66 free line icons
- [CraneQuote](https://sarfaraz-ahmad-sa.github.io/cranequote/) — crane & machinery rental quotations
- [GymSlip](https://sarfaraz-ahmad-sa.github.io/gymslip/) — gym fee slip & receipt generator

## More from Sarfaraz

- [Portfolio](https://sarfaraz-ahmad-sa.github.io/SarfarazAhmad/) · [Vice Karachi 3D Garage](https://sarfaraz-ahmad-sa.github.io/SarfarazAhmad/drive.html)
- [OpenReportOps](https://github.com/sarfaraz-ahmad-sa/OpenReportOps) — reporting analysis toolkit with an MCP server
- [sql-server-health-kit](https://github.com/sarfaraz-ahmad-sa/sql-server-health-kit) · [mysql-health-kit](https://github.com/sarfaraz-ahmad-sa/mysql-health-kit)
- [env-doctor](https://github.com/sarfaraz-ahmad-sa/env-doctor) · [laravel-production-checklist](https://github.com/sarfaraz-ahmad-sa/laravel-production-checklist)

## License

[MIT](LICENSE) © Sarfaraz Ahmad
