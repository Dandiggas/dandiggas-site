import { test, expect } from "@playwright/test";

// Regression (baseline-ui audit, 8 Dec 2026): headings and paragraphs wrapped
// with one-word last lines outside five hand-picked rules; a post row animated
// its left padding and the reading bar animated its width (both force a layout
// pass per frame); and hover feedback took 250ms to 600ms.

test.use({ reducedMotion: "no-preference" });


for (const path of ["/tech", "/about", "/now", "/posts/my-agents-say-done"]) {
  test(`headings balance and body text avoids orphans on ${path}`, async ({ page }) => {
    await page.goto(path);
    const bad = await page.evaluate(() => {
      const style = (el: Element) => {
        const s = getComputedStyle(el) as CSSStyleDeclaration & { textWrapStyle?: string; textWrap?: string };
        return s.textWrapStyle || s.textWrap || "";
      };
      const out: string[] = [];
      for (const el of document.querySelectorAll("main h1, main h2, main h3"))
        if (!style(el).includes("balance")) out.push(`${el.tagName} "${el.textContent?.slice(0, 40)}" = ${style(el)}`);
      // A paragraph used as a title (a card title) balances instead.
      for (const el of document.querySelectorAll("main p"))
        if (!/pretty|balance/.test(style(el))) out.push(`P "${el.textContent?.slice(0, 40)}" = ${style(el)}`);
      return out;
    });
    expect(bad).toEqual([]);
  });
}

test("a post row moves on hover without changing its layout", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "hover needs a mouse");
  await page.goto("/tech");
  const row = page.locator("#ledger a.ledger-row").first();
  await row.scrollIntoViewIfNeeded();
  const props = await row.evaluate((el) => getComputedStyle(el).transitionProperty);
  expect(props).not.toContain("padding");
  await row.hover();
  await page.waitForTimeout(400);
  expect(await row.evaluate((el) => getComputedStyle(el).paddingLeft)).toBe("0px");
  expect(await row.locator(".date").evaluate((el) => getComputedStyle(el).transform)).not.toBe("none");
  // The read time stays on the right edge.
  expect(await row.locator(".rt").evaluate((el) => getComputedStyle(el).transform)).toBe("none");
});

test("the reading bar grows by scale, not by width", async ({ page }) => {
  await page.goto("/posts/my-agents-say-done");
  const bar = page.locator(".progress");
  await page.mouse.wheel(0, 2500);
  await expect.poll(() => bar.evaluate((el) => el.getBoundingClientRect().width)).toBeGreaterThan(50);
  const read = await bar.evaluate((el) => ({
    inlineWidth: (el as HTMLElement).style.width,
    layoutWidth: (el as HTMLElement).offsetWidth,
    viewport: document.documentElement.clientWidth,
    transform: getComputedStyle(el).transform,
  }));
  expect(read.inlineWidth).toBe("");
  expect(read.layoutWidth).toBe(read.viewport);
  expect(read.transform).toContain("matrix");
});

test("hover feedback takes 200ms or less", async ({ page }) => {
  await page.goto("/tech");
  const slow = await page.evaluate(() => {
    const sels = [
      ".brand", ".nav-link", ".toggle", ".site-footer ul a", ".btn", ".link", ".chip", ".card",
      ".card .card-title", ".follow-a", ".follow-list a", ".subscribe input", ".ledger-row",
      ".ledger-row .date", ".ledger-row .title", ".ledger-row .rt .arr",
    ];
    const out: string[] = [];
    for (const sel of sels) {
      const el = document.querySelector(sel);
      if (!el) { out.push(`${sel}: not on the page`); continue; }
      for (const pseudo of [undefined, "::before", "::after"]) {
        const d = getComputedStyle(el, pseudo).transitionDuration.split(",").map((x) => parseFloat(x));
        const max = Math.max(...d);
        if (max > 0.2) out.push(`${sel}${pseudo ?? ""}: ${max}s`);
      }
    }
    return out;
  });
  expect(slow).toEqual([]);
});
