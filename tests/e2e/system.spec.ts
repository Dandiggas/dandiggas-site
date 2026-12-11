import { test, expect } from "@playwright/test";

test("Press header shows the home mark and London time on wide screens", async ({page},info)=>{
  await page.goto("/tech");
  await expect(page.locator(".press-header .brand img")).toBeVisible();
  const time=page.locator(".press-time");
  if(info.project.name==="mobile") await expect(time).toBeHidden();
  else await expect(time).toContainText(/London, UK .*\d\d:\d\d/);
});

test("footer has five columns and the bottom line", async ({ page }) => {
  await page.goto("/tech");
  const footer = page.locator("footer.site-footer");
  await expect(footer.locator("h4")).toHaveText(["Tech", "Music", "Follow", "Elsewhere"]);
  await expect(footer.locator(".cols > div")).toHaveCount(5);
  await expect(footer).not.toContainText("Keys open doors");
  await expect(footer).toContainText("Producer, keys player and engineer.");
});

test("header background is not pure white on /tech", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/tech");
  const bg = await page.locator(".site-header").evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bg).not.toBe("rgb(255, 255, 255)");
  expect(bg).not.toBe("rgba(255, 255, 255, 0.8)");
});

test("/brim footer links use Brim's ink colour", async ({ page }) => {
  await page.goto("/brim");
  const colour = await page.locator("footer.site-footer ul a").first().evaluate((el) => getComputedStyle(el).color);
  expect(colour).toBe("rgb(236, 238, 231)");
  const h4 = await page.locator("footer.site-footer h4").first().evaluate((el) => getComputedStyle(el).color);
  expect(h4).toBe("rgb(236, 238, 231)");
});

test("music anchors exist for the footer links", async ({ page }) => {
  await page.goto("/music");
  for (const id of ["credits", "live", "bookings"]) await expect(page.locator(`#${id}`)).toHaveCount(1);
  await page.goto("/brim");
  await expect(page.locator("#download")).toHaveCount(1);
});

test("ink on paper for the new front page and music cover",async ({page})=>{
  for(const path of ["/","/music"]){
    await page.goto(path);
    const colour=await page.locator(".press-cover h1").evaluate(el=>getComputedStyle(el).color);
    expect(colour).toBe("rgb(22, 23, 25)");
  }
});
