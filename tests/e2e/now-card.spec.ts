import { test, expect } from "@playwright/test";

// Regression: the Now card on /tech is a grid with no column size, so the
// email form set the column width and pushed every row past the card's right
// padding. "updated 20 Nov" and the post titles touched the card edge.
test("nothing inside the Now card runs past its padding", async ({ page }) => {
  await page.goto("/tech");
  const over = await page.locator(".now-card").evaluate((card) => {
    const inner = card.getBoundingClientRect().right - parseFloat(getComputedStyle(card).paddingRight);
    return [...card.querySelectorAll("*")]
      .filter((el) => el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().right > inner + 1)
      .map((el) => `${el.tagName}.${el.className}`);
  });
  expect(over).toEqual([]);
});

// Regression: on a phone the email form stacks, and the field's 170px
// preferred width became its height.
for (const path of ["/tech", "/now", "/posts/my-agents-say-done"]) {
  test(`the email field keeps a normal height on ${path}`, async ({ page }) => {
    await page.goto(path);
    const heights = await page.locator(".subscribe input").evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
    expect(heights.length).toBeGreaterThan(0);
    for (const h of heights) expect(h).toBeLessThanOrEqual(56);
  });
}
