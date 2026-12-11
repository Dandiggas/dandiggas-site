import { test, expect } from "@playwright/test";

test("seam bar on mobile, seam pill on desktop", async ({ page }, info) => {
  await page.goto("/");
  const bar = page.getByTestId("seam-bar");
  if (info.project.name === "mobile") {
    await expect(bar).toBeVisible();
    await expect(bar).toContainText("Dan Diggas");
    await expect(bar).toContainText("Keys open doors");
    // Between the two panels (after the panels' rise-in has settled).
    await page.evaluate(() =>
      Promise.all(
        document.getAnimations()
          .filter((x) => (x as CSSAnimation).animationName === "rise-in")
          .map((x) => x.finished),
      ),
    );
    const panels = page.locator(".split-panel");
    const a = await panels.nth(0).boundingBox();
    const b = await bar.boundingBox();
    const c = await panels.nth(1).boundingBox();
    expect(b!.y).toBeGreaterThanOrEqual(a!.y + a!.height - 1);
    expect(c!.y).toBeGreaterThanOrEqual(b!.y + b!.height - 1);
  } else {
    await expect(bar).toBeHidden();
    await expect(page.locator(".split-panels >> text=Keys open doors").last()).toBeVisible();
  }
});

test("now strip has three links and the meet section three cards", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".now-strip a.cell")).toHaveCount(3);
  await expect(page.locator(".now-strip")).toContainText("Brim · 0.1.12");
  await expect(page.locator(".meet .card")).toHaveCount(3);
});

test("each split panel has one glass link, and the photo still clicks through", async ({ page }) => {
  await page.goto("/");
  // The glass buttons are the links that keyboards and screen readers get.
  for (const [name, href] of [["Enter the tech", "/tech"], ["Enter the music", "/music"]]) {
    const link = page.getByRole("link", { name, exact: true });
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("data-glass-host", "");
  }
  // One tab stop per panel: the whole-photo link is out of the tab order.
  const tabStops = await page.locator(".split-panels a").evaluateAll((links) =>
    links.filter((a) => (a as HTMLAnchorElement).tabIndex >= 0).map((a) => a.textContent),
  );
  expect(tabStops).toEqual(["Enter the tech", "Enter the music"]);

  // The glass button takes the click itself (it sits above the photo link).
  await page.getByRole("link", { name: "Enter the tech", exact: true }).click();
  await expect(page).toHaveURL(/\/tech$/);

  // A click on the photo, away from the button, still opens that side.
  await page.goto("/");
  const panel = (await page.locator(".split-panel").nth(1).boundingBox())!;
  await page.mouse.click(panel.x + panel.width - 30, panel.y + 40);
  await expect(page).toHaveURL(/\/music$/);
});
