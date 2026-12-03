# Project memory

## Product intent & audience

- Educational/learning platform with articles and a staking calculator tool.
- Articles are content-driven from `src/content/`.
- Cross-linking between articles (`/learn/<slug>`) and to calculator (`/calculator`).
- Home page includes a "Ready to Calculate Your Staking Rewards?" card whose CTA is labeled "Open the Calculator" (user may refer to it as the "Calculate Rewards" element).

## Brand personality & voice

- Technical/educational tone inferred from content structure; minimal voice data so far.

## Visual design & UX direction

- Tailwind CSS utility classes (e.g. `no-underline hover:underline`).
- Inline link composition in article bodies: prefix → link text → suffix with existing spacing logic.
- In-article links styled identically to prior buttons: no underline until hover.
- Progressive-enhancement anchor pattern: real `<a href>` with onClick guard so modifier-key clicks open new tabs natively.
- Home hero buttons follow the same anchor pattern: "Launch Calculator" → `/calculator` (corrected from `/dashboard` in a later turn), "Learn About Staking" → `/learn`.
- Top bar has a "Launch App" button kept separate from hero CTAs; do not alter when editing hero.
- Card CTA "Open the Calculator" was converted from onClick-navigable button to real `<a>` keeping exact look, text, classes, and destination.

## Decisions, constraints & rationale

- Site does NOT use react-router; navigation uses real `<a href>` tags with a shared modifier-key-aware click handler (`goTo`). Use this pattern, not router `Link`, for navigable elements.
- In-article `internal-link` and `calculator-cta` blocks render as `<a>` (not `<button>`) for native navigation, accessibility, and middle-click/shift-click support.
- Click handler short-circuits for `metaKey | ctrlKey | shiftKey | altKey | button !== 0`, then `preventDefault()` + `goTo()`.
- `src/content/` article content files are immutable; only the ArticleBody renderer may change.
- Build and prerender validation (`npm run build:prerender`) must pass for changes to be accepted.
- User prefers minimal-diff, scoped changes ("do not touch anything else", short 3–4 line reports).
- Do not modify sitemap, robots.txt, vercel.json, scripts/, index.html, articles, or calculator logic unless explicitly asked.
- Hero "Launch Calculator" destination is `/calculator` (not `/dashboard`); "Learn About Staking" remains `/learn`; top-bar "Launch App" untouched.
- Card CTA "Open the Calculator" keeps destination `/dashboard` — destination unchanged, only element type converted to anchor.
- Deploy target: Vercel.
- No GitHub repo currently connected to this Bolt project; push/sync requires Bolt GitHub integration.

## Open questions & assumptions

- Exact navigation callback wiring (where `goTo` originates) not fully mapped; assumed shared by article-navigation, calculator-cta, hero buttons, and home card CTAs.
- `/dashboard` and `/learn` may not be real routes for hero/card links; verify these paths exist/resolve correctly.
- GitHub connection status may change; verify on next turn if push confirmation is requested.