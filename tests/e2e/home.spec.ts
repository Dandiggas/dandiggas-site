import { test, expect } from "@playwright/test";

test("the front page opens both sections and preserves the work index", async ({page}) => {
  await page.goto("/");
  await expect(page.locator(".press-stamp")).toBeVisible();
  await expect(page.locator(".press-contents a")).toHaveCount(4);
  await expect(page.locator(".now-strip a.cell")).toHaveCount(3);
  await expect(page.locator(".meet .card")).toHaveCount(3);
  for(const name of ["tech","music"]){
    await page.getByRole("link",{name:"Explore "+name,exact:true}).click();
    await expect(page).toHaveURL(new RegExp("/"+name+"$"));
    await page.locator(".press-header .brand").click();
    await expect(page.locator(".press-stamp")).toBeVisible();
  }
});

for (const path of ["/","/music","/tech","/about"]) {
  test("cover photo and keyboard controls on "+path, async ({page})=>{
    await page.goto(path);
    await expect(page.locator("main h1")).toHaveCount(1);
    if (path === "/music") await page.getByRole("button",{name:"Show photographs"}).click();
    if (path === "/tech" || path === "/about") await expect(page.locator("figure figcaption span")).toHaveCSS("font-size","13px");
    const photo=page.locator(".press-photo");
    const next=page.getByRole("button",{name:"Next photograph"});
    const src=await photo.getAttribute("src");
    await next.click();
    await expect(photo).not.toHaveAttribute("src",src!);
    await next.press("ArrowLeft");
    await expect(photo).toHaveAttribute("src",src!);
    await page.getByRole("button",{name:"Previous photograph"}).click();
    await next.press("ArrowRight");
    await expect(photo).toHaveAttribute("src",src!);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  });
}

test("title search and topic filter combine and reset", async ({page})=>{
  await page.goto("/tech");
  const rows=page.locator("#ledger .ledger-row:visible");
  const search=page.getByRole("searchbox");
  await page.getByRole("button",{name:"Proof",exact:true}).click();
  await expect(rows).toHaveCount(5);
  const title=await rows.first().locator(".title").innerText();
  await search.fill(title);
  await expect(rows).toHaveCount(1);
  await search.fill("abc123xyz");
  await expect(rows).toHaveCount(0);
  await page.getByRole("button",{name:"Reset",exact:true}).click();
  await expect(rows).toHaveCount(28);
});
