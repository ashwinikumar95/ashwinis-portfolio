# Screenshot capture checklist

Keep portable filenames under `public/work/`. Only real PNGs should ship with the site; Next serves them from `/work/...`.

Do not commit placeholder graphics that say “Replace with…”.

## 1. Playwright (`public/work/playwright/`) — shipped evidence

| File | Evidence |
|---|---|
| `automation-allure.png` | Allure overview for Automation Demo (8 passed) |
| `support-desk-allure.png` | Allure overview for Support Desk (7 passed) |
| `github-actions.png` | Green GitHub Actions runs for the public repo |

Evidence was copied from the `enterprise-playwright` release evidence folder into this portfolio. Do not edit the Playwright repo from this site.

Public proof links:

- Repo: https://github.com/ashwinikumar95/enterprise-playwright
- CI: https://github.com/ashwinikumar95/enterprise-playwright/actions

## 2. Workflow builder (`public/work/workflow/`) — not shipped yet

Placeholders exist locally for capture planning. Do not add them to Selected work or commit them until they are real screenshots.

| File | What to capture |
|---|---|
| `01-canvas.png` | Main canvas with a real workflow of a few connected nodes |
| `02-detail.png` | Node config / run result / editor detail that shows it works |

## 3. RAG chatbot (`public/work/rag-chatbot/`) — not shipped yet

Same rule as workflow: local placeholders only until real captures exist.

| File | What to capture |
|---|---|
| `01-chat.png` | Chat UI with a real answer from your docs |
| `02-source.png` | Upload/docs panel or sources used view proving retrieval |

## Tips

- Hide personal chat, email, and banking windows
- Prefer a full app window, not a tiny crop
- After replacing files with real screenshots, add the matching project entry in `src/lib/site.ts` and stage only the real PNGs
