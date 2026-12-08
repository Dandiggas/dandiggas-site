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
      for (const el of document.querySelectorAll("main p")) {
        const want = el.classList.contains("card-title") ? "balance" : "pretty";
        if (!style(el).includes(want)) out.push(`P "${el.textContent?.slice(0, 40)}" = ${style(el)}`);
      }
      return out;
    });
    expect(bad).toEqual([]);
  });
}

const rowParts = (row: import("@playwright/test").Locator) =>
  row.evaluate((el) => {
    const x = (sel: string) => el.querySelector(sel)!.getBoundingClientRect().left;
    return { date: x(".date"), title: x(".title"), rt: x(".rt"), pad: getComputedStyle(el).paddingLeft };
  });

for (const motion of ["no-preference", "reduce"] as const) {
  test.describe(`row hover, motion ${motion}`, () => {
    test.use({ reducedMotion: motion });
    test("date and title move, read time and layout do not", async ({ page }, info) => {
      test.skip(info.project.name === "mobile", "hover needs a mouse");
      await page.goto("/tech");
      const row = page.locator("#ledger a.ledger-row").first();
      await row.scrollIntoViewIfNeeded();
      expect(await row.evaluate((el) => getComputedStyle(el).transitionProperty)).not.toContain("padding");
      const before = await rowParts(row);
      await row.hover();
      await page.waitForTimeout(400);
      const after = await rowParts(row);
      const shift = motion === "reduce" ? 0 : 8;
      expect(after.date - before.date).toBeCloseTo(shift, 0);
      expect(after.title - before.title).toBeCloseTo(shift, 0);
      expect(after.rt - before.rt).toBeCloseTo(0, 0);
      expect(after.pad).toBe("0px");
    });
  });
}

test("the reading bar grows by scale, not by width, and tracks the scroll", async ({ page }) => {
  await page.goto("/posts/my-agents-say-done");
  const bar = page.locator(".progress");
  const read = () =>
    bar.evaluate((el) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return {
        inlineWidth: (el as HTMLElement).style.width,
        layoutWidth: (el as HTMLElement).offsetWidth,
        painted: el.getBoundingClientRect().width,
        viewport: document.documentElement.clientWidth,
        share: window.scrollY / max,
      };
    });
  await page.evaluate(() => window.scrollTo(0, (document.documentElement.scrollHeight - window.innerHeight) / 2));
  await expect.poll(async () => (await read()).painted).toBeGreaterThan(50);
  await page.waitForTimeout(700); // smooth scroll settles
  const r = await read();
  expect(r.inlineWidth).toBe("");
  expect(r.layoutWidth).toBe(r.viewport);
  expect(r.share).toBeGreaterThan(0.4);
  expect(r.share).toBeLessThan(0.6);
  expect(Math.abs(r.painted - r.viewport * r.share)).toBeLessThanOrEqual(1.5);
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

test("hover feedback on a post takes 200ms or less", async ({ page }) => {
  await page.goto("/posts/my-agents-say-done");
  const slow = await page.evaluate(() => {
    const sels = [".crumbs a", ".rail ol a", ".rail ol li", ".rail .share a", ".rail .share button", ".proof .frame", ".next .card", ".subscribe input"];
    const out: string[] = [];
    for (const sel of sels) {
      const el = document.querySelector(sel);
      if (!el) { out.push(`${sel}: not on the page`); continue; }
      for (const pseudo of [undefined, "::before", "::after"]) {
        const max = Math.max(...getComputedStyle(el, pseudo).transitionDuration.split(",").map((x) => parseFloat(x)));
        if (max > 0.2) out.push(`${sel}${pseudo ?? ""}: ${max}s`);
      }
    }
    return out;
  });
  expect(slow).toEqual([]);
});

test("the slow card image zoom keeps its timing", async ({ page }) => {
  await page.goto("/tech");
  const d = await page.locator(".card .shot img").first().evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(parseFloat(d)).toBe(1);
});

// Dan asked for the music page to be left alone; Brim has its own look.
for (const path of ["/music", "/brim"]) {
  test(`${path} keeps its own text wrapping, footer included`, async ({ page }) => {
    await page.goto(path);
    const changed = await page.evaluate(() =>
      [...document.querySelectorAll("h1, h2, h3, p")]
        .map((el) => {
          const s = getComputedStyle(el) as CSSStyleDeclaration & { textWrapStyle?: string };
          return `${el.tagName} ${s.textWrapStyle}`;
        })
        .filter((x) => /balance|pretty/.test(x)),
    );
    expect(changed).toEqual([]);
  });
}
