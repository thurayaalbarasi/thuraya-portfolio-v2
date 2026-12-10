---
name: pr-description
description: Write or review a pull request title and description in a proven reviewer-first shape (what the user sees, why, what does not change, how it was checked with numbers, before/after, heads up). Use whenever the user asks to write, draft, fix or review a PR description or title, "describe this change", "write the PR", "open a PR for this", or pastes a PR body asking if it is good. Also use before running `gh pr create` or `gh pr edit --body`.
---

# PR description

The shape comes from a set of strong real pull requests: small, one change each, written so a reviewer
can trust them in two minutes. Never name where it came from.

## 1. Gather facts first, never invent them

```bash
git log --oneline main..HEAD          # the commits
git diff --stat main...HEAD           # files and size
git diff main...HEAD                  # the change itself
```

Read the linked issue or the user's message for the "what" and "why". **"How I checked it" lists only
checks that actually happened** (run them, or ask the user). If something was not checked, write
"Not checked: ..." rather than leave it out or pretend.

## 2. Size check before writing

One pull request, one change. If the diff mixes a fix, a feature and a refactor, or passes about 300
changed lines without a reason, say so and propose how to split it. Most good ones touch 1 or 2 files,
under 30 lines, 1 commit.

## 3. Title

What the user sees, in their words, lowercase like a sentence. No type prefix needed in the title.

| Bad | Good |
|---|---|
| fix bug | fix two members getting the same desk at the same hour |
| update booking | let members book a desk by the hour |
| refactor | move price rules into one file (nothing changes on screen) |

## 4. Body

```markdown
## What
Bug: what the user saw, and the exact steps to see it yourself (device, page, clicks, values).
Feature: what the user can now do, and where to try it (preview URL, page, example input).

## Why
Bug: the cause in one line. Feature: the reason someone asked for it.
Then what changed, naming the function or file.

## What does not change
Where the change stops, so the reviewer does not retest everything.

## How I checked it
Devices, browsers, languages, and numbers (before: 3 of 20, after: 1 of 20; Lighthouse 92 to 100).
- [ ] typecheck, lint and tests are green
- [ ] opened it on a phone
- [ ] no console.log, no commented-out code, nothing half-finished

## Before and after
A screenshot or short video, or a two-column table when there is no picture.

## Heads up
Side effects elsewhere, follow-ups left for someone else, or "none".
```

Drop a section only when it truly has nothing (a docs-only change has no "Before and after").

## 5. Habits that set strong authors apart

- **Exact repro steps.** "Settings, Language, Arabic, then open Pricing", not "the page breaks sometimes".
- **Proof in numbers.** Counts, sizes, scores, timings: "6 of 44 logos failed to load", "bundle 412 KB to 380 KB".
- **Say what does not change.** "Nothing changes when one member books alone."
- **Own side effects up front.** "Heads up: this now counts every booking page as a visit."
- **Own your regressions.** "My change last week caused this." No blame, no hiding.
- **Leave work explicitly.** "The Arabic copy is a placeholder; left that for the content owner."
- **Tested in every language and width the product supports**, and say which.

## 6. Examples

Fix:
```markdown
# fix two members getting the same desk at the same hour

## What
Two members who press Book on the same desk within a second both get "Booked".
Open the 10:00 slot on two phones and tap Book on both to see it.

## Why
The API checks the desk is free, then saves, in two steps, so both checks pass before either save.
Now `createBooking` does both in one transaction, and the second member sees "This desk was just taken".

## What does not change
Nothing changes when one member books alone.

## How I checked it
20 bookings at once on one desk, on Chrome and a phone, in English and Arabic.
Before: 3 of 20 confirmed. After: 1 of 20 confirmed, 19 told it was taken.

## Heads up
None.
```

Feature:
```markdown
# let members book a desk by the hour

## What
Members can now book a desk for a few hours, not only a whole day.
To try it: open the preview link, Book a desk, pick a date, then 10:00 to 13:00.

## Why
Members asked for it: most only need a morning.
The form gets a start and end time; `createBooking` refuses hours that overlap another booking.

## What does not change
Full-day bookings work as before, at the same price. Old bookings are not touched.

## How I checked it
10:00 to 13:00 on desk 4, then 12:00 to 14:00 on desk 4: refused. The same hours on desk 5: booked.
3 hours at 5 LYD showed 15 LYD on the page and in the email. Chrome and an iPhone, English and Arabic.

## Heads up
The confirmation email now shows the hours. The hourly rate is not confirmed by the owner yet.
```

## 7. Review mode

When asked to review a PR description (pasted, or `gh pr view <n> --json title,body`), return a table:
each of the six sections plus the title, marked present / weak / missing, with a one-line fix for each
weak or missing one. Then offer the rewritten body.

## 8. Output and safety

- Write in plain short sentences. No em dashes. No marketing words ("robust", "seamless").
- Print the title and body for the user first.
- Run `gh pr create` or `gh pr edit` only when the user asks. Creating a PR pushes the branch: never
  push or commit without an explicit go-ahead.
- Pass the body with `--body-file` (a temp file), not inline, so backticks and quotes survive.
