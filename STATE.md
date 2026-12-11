# Site state

## Site redesign, 21 November 2026 (branch feat/site-redesign, local commits only, NOT pushed, NOT deployed)

What shipped on the branch: one warm palette site wide, new header and five-column footer, the reduce-motion fix (headings on /tech and /music were stuck invisible), /tech as the ledger (themes, numbers, Start here, projects with screenshots), the post page as a record (standfirst, byline, numbers rail, outline, proof figures, next in thread, keep up), home now strip and "where the two halves meet", About as two tracks, a new /now page, an RSS feed at /feed.xml (/rss.xml redirects), a Buttondown sign-up form that shows "coming soon" until a username is set, and one static Open Graph image.
Tests: `npm test` (Vitest unit) and `npm run test:e2e` (Playwright, builds the site twice: default and with a test newsletter username). Proof: `npm run proof` writes screenshots and clips to .agent/proof/.
Open: X share link not seen working (x.com renders blank to a headless browser); Buttondown account does not exist yet; nothing deployed.

### Newsletter: steps for Dan

1. Create the Buttondown account and pick the username. RSS-to-email is a paid feature (the docs gate it as `rss_automation`; the plan name is unconfirmed, check on sign-up).
2. In Buttondown: Settings, General, RSS-to-email (https://buttondown.com/feeds). Add https://tech.dandiggas.com/feed.xml.
3. Cadence: a new email for every new feed item (Buttondown checks every 30 minutes). Start with "create a draft" for the first post, then switch to "send". Turn on "skip old items" so the existing posts do not all go out on day one.
4. Set NEXT_PUBLIC_BUTTONDOWN_USERNAME in the Vercel project env, rebuild, deploy. The form switches from "coming soon" to ready with no code change.
5. Read-back check: subscribe with a test address, confirm, publish a post, see the email arrive. Screenshot the email.

## Published, 4 November 2026: Check the Recruiter Before the Code

Blog: https://tech.dandiggas.com/posts/check-the-recruiter-before-the-code (main 3d3214e, pushed, live HTTP 200, both images 200)
LinkedIn: https://www.linkedin.com/feed/update/urn:li:activity:7523860503069220864/ (terminal report + diagram, posted via Dia, read back in recent activity; tab crashed after Post, posted once)
X: https://x.com/Dandiggastech/status/2118095118439698443 (1 photo, links in reply 2118095146151444599)
Repo: https://github.com/Dandiggas/recruiter-due-diligence (public)
Score both after 7 days (11 Nov).

## Published, 29 October 2026: revoke-an-AI-agent post

Blog: https://tech.dandiggas.com/posts/what-does-it-actually-mean-to-revoke-an-ai-agent (main b78f4f1, pushed, live HTTP 200)
LinkedIn: https://www.linkedin.com/feed/update/urn:li:activity:7521511751868407808/ (flyer + in-person photo, Hammed Ajibade and Snyk tagged, posted via Dia, read back on screen)
X: https://x.com/Dandiggastech/status/2115744689944940923 (2 photos, link in reply 2115744711474335978)

### Earlier draft notes

- Post: src/content/posts/what-does-it-actually-mean-to-revoke-an-ai-agent.md, photo public/blog/agent-revocation/your-agent-is-you.jpg (location data stripped, cropped to the slide).
- From AI Security Night London (Snyk, 28 Oct), Hammed Ajibade's talk. Framed as "his talk got me thinking". Gerald not mentioned.
- LinkedIn companion: ~/Desktop/Inbox/2026-10-29-linkedin-post-revoke-an-ai-agent.md. Post only after the blog is live.
- Checked on local next dev :3456 (headings, image, code block, links render). Awaiting Dan's approval to merge and push.

## Published, 20 October 2026

Blog: https://tech.dandiggas.com/posts/i-stopped-writing-rules-for-my-ai-agents

Site commit `e30196e` (`src/content/posts/i-stopped-writing-rules-for-my-ai-agents.md`) pushed to `origin/main` and verified live (HTTP 200, title `<title>I Typed &#x27;I Told You&#x27; 117 Times. Then I Stopped Writing Rules for My AI Agents. — Dan Diggas</title>`). LinkedIn companion draft at `~/Desktop/Inbox/2026-10-20-linkedin-post-code-guards.md` opened for Dan to post manually.

## Brim trial link, 17 October 2026

/brim now carries "No key yet? Start a free 7 day trial" under both Buy buttons. It goes through /brim/trial?from=hero|close (noindex pass-through, same GoToCheckout component as /brim/buy, now taking url/event/heading props) so a trial click is a counted pageview; `track("trial_click")` also fires for a future Pro plan. TRIAL_CHECKOUT_URL in src/app/brim/checkout.ts points at the LIVE Brim Trial product 1447910 since 35e96e1 (17 Oct 07:00, live: /brim/trial redirects to .../buy/884a537d...; the checkout shows "Brim Trial, FREE" with no test banner). Commit 9d30a93, pushed, deployed. PROVEN: live HTML carries the link; a Safari visit landed on the "Brim Trial, FREE" checkout; Vercel API reports /brim/trial 1 pageview.

## Brim page tracking, 16 October 2026

Vercel Web Analytics is on: `<Analytics />` in src/app/layout.tsx (site wide), and Web Analytics enabled on the Vercel project by CLI (`vercel project web-analytics dandiggas-site`; the project record showed an id before but the query API said "not enabled" until this). Team is on the Hobby plan: pageviews and referrers only, no custom events, no UTM breakdown. So both Buy buttons go through /brim/buy?from=hero|close (a pass-through page, noindex, hands over to Lemon Squeezy after 250 ms), and a Buy click is the pageview count of that path. `track("buy_click")` is also called and starts counting if the team ever moves to Pro. Checkout URL now lives in src/app/brim/checkout.ts. Commits 71f4e8f and 94ad1d0 (the pass-through waits for the analytics script to run before handing over), both deployed READY. PROVEN 16 Oct 23:40: the API reports /brim 2 pageviews and /brim/buy 1 pageview after a Safari visit. Gotcha: a DevTools-driven Chrome has navigator.webdriver = true and Vercel's script drops it, so automated clicks never count; test with a normal browser. Read counts with the REST API: `GET /v1/query/web-analytics/visits/aggregate?by=requestPath` with the CLI token (team_alPLvtRPHdLJsv8Sqrav7FhX, prj_Rcg42bU9iVLn2vBwj23M36yFIEMC). Ad plan: ~/Desktop/Inbox/2026-10-16-brim-ad-run-plan.md, Linear MUS-256.

## Published, 12 October 2026

Blog: https://tech.dandiggas.com/posts/what-my-ai-agents-could-reach
LinkedIn: https://www.linkedin.com/feed/update/urn:li:activity:7515450058922831872/

Dan approved publication of both pieces. The LinkedIn post includes the private-data route screenshot and the blog link. Read back the published post in Dia and visually inspected it. Fetched the live blog, checked the article text, matched all three image hashes, and visually inspected its rendered page. Site commit: `8c4286b`, pushed to `main`.

## Brim downloads live, 13 October 2026

/brim now offers Brim 0.1.4 as two notarised installers: Apple silicon and Intel, both macOS 12 Monterey or later. Files are served from public/brim/download (36 MB and 43 MB, committed to the repo). Commit d536cfb, pushed to main. Proof: both DMGs downloaded from https://tech.dandiggas.com/brim/download/ with SHA-256 matching brim/releases/0.1.4/SHA256SUMS.txt; live page screenshot inspected. Not verified: install on a physical Intel Mac or on macOS 12 (see brim/releases/README.md). Next release: replace both files and the VERSION/BUILDS constants in src/app/brim/page.tsx. If the repo size becomes a problem, move installers to Dropbox links.

## Brim buy link live, 16 October 2026

/brim keeps both free 0.1.5 downloads and adds "If Brim saves you time, you can buy it for £29." under the hero downloads and in the closing section. Link = Lemon Squeezy LIVE checkout https://brim.lemonsqueezy.com/checkout/buy/24e2a8d2-b617-4aa1-b6bb-413f439a774b (product 1444195, variant 2254617). Commit 40a0691, pushed to main. Proof: live page HTML carries the link; live page screenshot inspected; clicking the link opened the checkout (Brim, £29.00, card + PayPal, no test-mode banner), screenshot inspected. No real purchase made (Lemon Squeezy warns against own-card tests). Not verified: payouts (bank + 2FA on the Setup page).

## Brim paid only, 16 October 2026

Dan: "it's now a paid thing, take all the free stuff off". /brim now shows "Buy Brim · £29" (hero + close) and no download buttons or Free labels. Both 0.1.5 DMGs deleted from public/ (commit 2ce3b73, pushed); old URLs return 404. Installers attached to the live Lemon Squeezy product (files 781242 Apple silicon, 781243 Intel, published, read back via API) and delivered after payment with a licence key. Live page screenshots inspected in Dia. Caveat: the DMGs remain in git history and with past testers; the app does not check the licence key yet (option B).

## 2026-10-16 evening: free installers scrubbed from GitHub (option B)
- History rewritten with git filter-repo (no .dmg anywhere), force-pushed; main = 8109001.
- Repo deleted and recreated (new GitHub repo id 1422553659) so old commit links stop serving DMGs. Old raw/commit links (0b16fcc, d536cfb) now 404.
- Vercel reconnected via `vercel git connect` (link.repoId 1422553659, prod branch main). Production deploy dpl_68N5Z4zJtRQ383Z5ChbDegAihrSB from main READY; /brim checked live.
- Also c06206b: licence-key wording removed from the buy note.
- Backup of pre-scrub history: ~/Desktop/Archive/dandiggas-site-pre-scrub-2026-10-16.bundle

## Brim free download, 26 October 2026 (branch brim-free, commit 87cb3a4, NOT pushed)

- /brim: two download buttons (Apple silicon, Intel) through /brim/get, a counted pass-through, to public/brim/download/Brim-0.1.12-*.dmg. No price, buy or trial text.
- /brim/buy and /brim/trial redirect (307) to /brim, so older apps' licence screen links land on the free download. checkout.ts, buy and trial pages removed.
- Checked on a local next start: links, redirects, pass-through target. Not deployed: the 0.1.12 installers are not in public/ yet.

## Tech ledger reads like a blog index, 8 December 2026 (branch ledger-readability, NOT pushed)

Dan on /tech#ledger: words cut off, and too much information for a blog. Each ledger row now carries the date, the title with one line, and the read time. Removed from the ledger: the amber number column (`post.stat`, still in each post's frontmatter and on the Start here cards), the per-theme post count, and the explainer sentence under the heading. The title column went from 344px to 600px+ at 1440 wide, so 20+ of 28 titles sit on one line. The header is 96% solid (was 82%), so text under it no longer shows as half words. `/tech#ledger` lands with the heading 32px clear of the header. Regression test: tests/e2e/ledger-readability.spec.ts (failed on the old page, passes now). Proof: `.publication-proof/ledger-readability-2026-12-08/` in the main checkout (before and after, desktop and phone). Next: Dan reads the screenshots, then merge and push to deploy.

### Same branch, later on 8 December 2026: plain copy and the Now card

Dan: the copy read as AI-written; "it should look nice, but people should still get the point and not be overwhelmed". After reading the index pages of nine popular blogs (plain noun labels, no taglines), the small capitals labels above headings and the taglines are gone from /tech, the home "meet" section, About, Now, the post footer and the site footer. Headings are now Start here / All posts / Projects / Things I've built / Read next / Keep up. About bio lost two sentences ("The through-line is the same instinct..." and "The two halves feed each other."). Also fixed: the Now card on /tech ran its text past its right padding at desktop (grid with no column size); test tests/e2e/now-card.spec.ts. The email form wraps its button under the field when the box is narrow. Not touched: /music, /brim, post bodies and each post's one-line summary. Still NOT pushed.

### Same branch, 8 December 2026, after the Codex UI review

Codex drove the branch and took its own screenshots (report: `.publication-proof/ledger-readability-2026-12-08/codex-review/REPORT.md` in the main checkout). Fixed from it: solid header, phone email field height, balanced phone headings. Dan agreed rows 1 to 4 and said to leave /music alone (/brim also left). Done: the tech hero is the heading, the intro and a Now card with the newest item only (six counters, the five-item feed, follow pills and email form removed from the hero; follow and email stay in the Keep up band); Start here cards lead with the title (big numbers removed); each project has one plain line and one link (tech lists and extra links removed); 13 post summary lines (`line` in frontmatter) rewritten in plain words. Now unused but kept: `Stat`, `CountUp`, `site-stats`, `FEATURED.big/label`, `Project.tech`, extra project actions. Two e2e counter tests removed because no page counts up any more. Still NOT pushed.

### Pushed and live, 8 December 2026

Dan said "push it". `ledger-readability` pushed to `main` as 2c51c1e (fast-forward from af9b9c0). Live check on https://www.dandiggas.com/tech at 1440 and 390 wide: headings "Start here / All posts / Projects", 28 ledger rows, no number column, no counters, solid header. /, /about, /now, /music, /brim, a post and /feed.xml return 200. Live screenshots: `.publication-proof/ledger-readability-2026-12-08/live-*.png`. The main checkout at ~/Desktop/Projects/dandiggas-site is still on the old commit with an unsaved .gitignore edit; pull it before the next change.

## 2026-12-08 14:40 · Baseline UI pass (branch `baseline-ui`, NOT pushed)
- Ran the `baseline-ui` library skill as an audit, then fixed rows 1 to 3 that Dan approved.
- Shipped on the branch: `text-wrap: balance` on all headings and card titles, `pretty` on paragraphs (music and Brim opted out, footer included); ledger row hover moves by transform, not padding; reading bar grows by `scaleX`; hover transitions capped at 0.2s.
- Kept by Dan's choice: home split panel width animation, the custom easing curve, letter spacing, everything on /music.
- Proof: 104 unit, 131 browser tests, verify drive 232/232. New test file `tests/e2e/baseline-ui.spec.ts`. Codex reviewed commit dfbeb2c: 5 findings, all fixed in the next commit.
- Open: push `baseline-ui` to `main` needs Dan's word. Main checkout is still behind the remote.

## 2026-12-11 01:30 · Liquid Glass buttons on the home split (branch `feat/liquid-glass`, NOT pushed)
- Dan sent an X post about Liquid Glass UI (liquidglass.onemorethink.dev, MIT, github.com/bilalgursen/liquid-glass) and said "I want this used on my website". He was away, so the agent chose where.
- Shipped on the branch (commit 4f4e342): "Enter the tech" and "Enter the music" on the home page are now glass buttons (`GlassButton`, clear glass over the photos). The whole photo still clicks through. Nothing else on the site changed.
- Files copied as they are into `src/components/liquid-glass/` (4 files, about 300 KB of source; do not edit them). New packages, pinned: `@ui-sdk/core` and `@ui-sdk/react` 0.1.0-beta.13 (shadcn, vercel-labs). `tsconfig.json` target went ES2017 to ES2018 because the library uses a newer regex flag.
- Without WebGL2 the button is a plain dark pill (forced with `!` classes, because the library's own fallback is a light pill).
- Proof: 104 unit, 133 browser tests (1 new: `home.spec.ts` "each split panel has one glass link"), verify drive 244/244 with a new home journey. Screenshots: `.publication-proof/liquid-glass-2026-12-11/`.
- Not done: no clip (the hidden-browser recording did not show the hover clearly), no second-model review, no look on a real phone or real GPU (all shots used software WebGL).
- Open: Dan looks at it (`npm run dev`, hover and hold the buttons), then says push or drop. Other places it could go: the amber "Watch live sets" button on /music, the theme chips on /tech. To drop it: delete the branch.
