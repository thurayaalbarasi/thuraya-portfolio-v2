# Hand-off: Thuraya portfolio

Live: not deployed yet (fill in the Vercel URL after the first deploy)

## Accounts, all in the owner's name (Thuraya)

| Account | Where | Owner | Renews |
|---|---|---|---|
| Code | GitHub: thurayaalbarasi/thuraya-portfolio-v2 (public) | Thuraya | Free, no renewal |
| Hosting | Vercel, Hobby (free) plan | Thuraya | Free, no renewal |
| Domain | None yet: the site uses its vercel.app address | - | - |

When a custom domain is bought: register it in the owner's own account, write the registrar
and renewal date here, and set it in `apps/web/astro.config.mjs` (`site`) and
`apps/web/src/data/site.js` (`url`).

## Logins

- GitHub and Vercel: the owner sets and keeps the passwords. Nobody else gets them.
- Anyone who helps gets their own access: GitHub collaborator, Vercel team member.
- The site has no admin page and no database.

## Secrets

None. The site is static and needs no API keys.

## How a change goes live

Branch, pull request, green CI, merge into `main`. Vercel redeploys by itself.
Steps are in the README.

## When it breaks

- Email: thurayaalbarasi@gmail.com
- I answer within 1 working day.
