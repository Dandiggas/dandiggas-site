import { test, expect } from "@playwright/test";

// Regression: the ledger read like a data table, not a blog index. Each row
// carried five things (date, title, line, an amber number, read time), the
// number column took 260px from the title, and titles broke after one word.
// Text that scrolled under the see-through header also showed as half words.

test("a ledger row carries the date, the title, the line and the read time", async ({ page }, info) => {
  await page.goto("/tech");
  const row = page.locator("#ledger a.ledger-row").first();
  await expect(row.locator(".date")).toBeVisible();
  await expect(row.locator(".title")).toBeVisible();
  await expect(row.locator(".sub")).toBeVisible();
  // The phone layout drops the read time; the desktop row ends with it.
  if (info.project.name === "mobile") await expect(row.locator(".rt")).toBeHidden();
  else await expect(row.locator(".rt")).toContainText(/\d+ min/);
  await expect(page.locator("#ledger .section-head p")).toHaveCount(0);
  await expect(page.locator("#ledger .theme-block .label p")).toHaveCount(0);
  await expect(page.locator("#ledger a.ledger-row .num")).toHaveCount(0);
  await expect(page.locator("#ledger .theme-block .label .n")).toHaveCount(0);
});

test("titles get the wide column and stay on at most two lines at desktop", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "the phone layout stacks the row");
  await page.goto("/tech");
  const titles = await page.locator("#ledger a.ledger-row .title").evaluateAll((els) =>
    els.map((el) => {
      const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
      return {
        text: el.textContent,
        column: el.parentElement!.getBoundingClientRect().width,
        lines: Math.round(el.getBoundingClientRect().height / lineHeight),
      };
    }),
  );
  expect(titles.length).toBeGreaterThanOrEqual(28);
  for (const t of titles) {
    expect(t.column, `column for "${t.text}"`).toBeGreaterThanOrEqual(560);
    expect(t.lines, `lines for "${t.text}"`).toBeLessThanOrEqual(2);
  }
  // Most titles fit on one line once the number column is gone.
  expect(titles.filter((t) => t.lines === 1).length / titles.length).toBeGreaterThanOrEqual(0.7);
});

test("the header hides the text that scrolls under it", async ({ page }) => {
  await page.goto("/tech");
  const alpha = await page.locator(".site-header").evaluate((el) => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = getComputedStyle(el).backgroundColor;
    ctx.fillRect(0, 0, 1, 1);
    return ctx.getImageData(0, 0, 1, 1).data[3] / 255;
  });
  expect(alpha).toBeGreaterThanOrEqual(0.95);
});

test("the #ledger link lands with the heading clear of the header", async ({ page }) => {
  await page.goto("/tech#ledger");
  const gap = () =>
    page.evaluate(
      () =>
        document.querySelector("#ledger h2")!.getBoundingClientRect().top -
        document.querySelector(".site-header")!.getBoundingClientRect().bottom,
    );
  // Wait for the scroll to settle: the heading sits just under the header,
  // neither tucked against it nor still far down the page.
  await expect.poll(gap, { timeout: 10_000 }).toBeLessThanOrEqual(120);
  await page.waitForTimeout(500);
  const settled = await gap();
  expect(settled).toBeGreaterThanOrEqual(24);
  expect(settled).toBeLessThanOrEqual(120);
});
