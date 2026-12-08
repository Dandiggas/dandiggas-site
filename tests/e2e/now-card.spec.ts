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
