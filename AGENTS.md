# Shreya R — portfolio (Next.js)

Static Next.js site. `npm run build` writes plain HTML to `out/`.

## Where things live
| To change… | Edit |
|---|---|
| Name, headline, intro, links, email | `content/site.ts` → `profile` |
| Experience, side projects, writing, About | `content/site.ts` |
| Work cards (order, title, result, image/video) | `content/work.ts` |
| A case study's words and images | `content/case-studies/<slug>.ts` |
| Content shapes (what fields exist) | `lib/types.ts` |
| Colours, fonts, spacing tokens | `app/globals.css` |
| Look of one part | `components/<Name>.module.css` |

Images go in `public/img/` (case study images in `public/img/<project>/`). Give every image real `width`, `height` and `alt`.

## Common tasks
- **New case study:** copy `content/case-studies/fyers-prime.ts`, change the slug and content, add it to `content/case-studies/index.ts`, set its card in `content/work.ts` to `target: { kind: "case" }` with the same slug.
- **Video on a card:** put the file in `public/video/`, set the card's `media` to `{ kind: "video", src: "/video/x.mp4", poster: "/img/x.jpg", label: "what it shows" }`. Keep it short, muted, under ~4 MB.
- **Hide a section until it's ready:** `hidden: true` on the section. It stays in the file but doesn't render.
- **Bold / italic in text:** `**bold**`, `_italic_`. Nothing else is parsed.

## Commands
- `npm run dev` — local preview on http://localhost:3000
- `npm run check` — type-check (catches missing fields and wrong shapes)
- `npm run build` — static site in `out/` (fails if a card points at a case study that doesn't exist)

## Rules (from Shreya)
- **Never invent numbers, testimonials or claims.** A missing number stays out (`result` omitted, section `hidden`).
- **Confidential details stay off the page:** partner subscription details, stakeholder naming review, internal API limits, module gating, revenue reporting. Exception she approved: the API limits visible in `prime-page.jpg`.
- **Don't change the hero headline** without her choosing it.
- **Colours are hers to choose.** Page background stays pure white; purple is only the logo dot.
- **No taglines, helper text or secondary labels.** If something needs a label to make sense, fix the layout instead.
- **Nothing goes live without her "push".**
