import { chromium, expect } from "@playwright/test";
import { mkdirSync, readFileSync, readdirSync } from "node:fs";

const base = process.env.VERIFY_URL || "http://localhost:3466";
const out = process.env.VERIFY_OUT || ".agent/proof/ship";
const tracks = JSON.parse(readFileSync("src/components/press/records.json", "utf8"));
mkdirSync(out, {recursive:true});
const browser = await chromium.launch({channel:"chrome", args:["--autoplay-policy=user-gesture-required"]});
async function check(width) {
  const page = await browser.newPage({viewport:{width,height:width>760?1000:844}});
  const errors = [];
  page.on("pageerror", e=>errors.push(e.message));
  await page.route("**/*", r=>new URL(r.request().url()).origin===new URL(base).origin ? r.continue() : r.abort());
  const bar = page.locator("#on-record figcaption");
  const sound = page.locator("audio");
  const hear = async id => {
    await expect(sound).toHaveCount(1);
    await expect.poll(()=>sound.evaluate(a=>!a.paused && a.currentTime>0 && !a.muted && a.volume>0 && Math.round(a.duration)===16 && a.currentSrc.split("/").pop())).toBe(id+".mp3");
  };
  const shot = async name=>{
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.screenshot({path:out+"/"+name+"-"+width+".png"});
  };
  await page.goto(base+"/music");
  const next = bar.getByRole("button",{name:"Next record"});
  await expect(sound).toHaveAttribute("src",/aura.mp3/);
  await expect(sound).toHaveJSProperty("paused",true);
  await expect(bar.getByRole("button",{name:"Play Aura",exact:true})).toBeVisible();
  await page.route("**/clips/lil-bro.mp3", async r=>{
    await new Promise(resolve=>setTimeout(resolve,1000));
    await r.continue();
  },{times:1});
  await next.click();
  await expect(bar.getByRole("button",{name:"Pause Lil Bro",exact:true})).toBeVisible({timeout:650});
  await bar.getByRole("button",{name:"Pause Lil Bro",exact:true}).click();
  await expect(sound).toHaveJSProperty("paused",true);
  await bar.getByRole("button",{name:"Play Lil Bro",exact:true}).click();
  await expect(bar).toContainText("Lil Bro");
  await hear("lil-bro");
  await expect(bar.locator("button")).toHaveCount(4);
  await expect(page.locator("audio[controls]")).toHaveCount(0);
  await next.press("Shift+ArrowLeft");
  await expect(bar).toContainText("Lil Bro");
  await next.press("ArrowLeft");
  await hear("aura");
  await shot("record");
  for (const [i,t] of tracks.entries()) {
    await expect(bar).toContainText(t.title);
    await expect(page.locator("#on-record img").first()).toHaveAttribute("src",t.cover);
    await hear(t.id);
    await sound.evaluate(a=>{a.currentTime=a.duration-.18});
    await expect(bar).toContainText(tracks[(i+1)%tracks.length].title);
  }
  await bar.getByRole("button",{name:"Show photographs"}).click();
  expect(await sound.evaluate(a=>a.paused)).toBe(true);
  await expect(page.locator("[data-preview]")).toHaveCount(15);
  await expect(page.locator("#credits").getByRole("button",{name:/Play Karma/})).toHaveCount(0);
  for(const file of readdirSync("public/press/clips").filter(f=>f.endsWith(".mp3"))) {
    const id=file.slice(0,-4);
    await page.locator('[data-preview="'+id+'"]').click();
    await hear(id);
    await expect(bar).toBeInViewport();
  }
  await page.keyboard.press("Escape");
  expect(await sound.evaluate(a=>a.paused)).toBe(true);
  await page.goto(base);
  await expect(page.locator(".press-contents h3").first()).toHaveText("I Wish I Missed My Ex");
  await page.locator(".album button").click();
  await hear("i-wish");
  await page.locator(".press-contents").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await shot("work");
  await page.locator(".album button").click();
  expect(await sound.evaluate(a=>a.paused)).toBe(true);
  await page.getByRole("link",{name:"Explore music"}).click();
  await expect(bar).toContainText("Aura");
  await hear("aura");
  await page.locator("#live button").first().click();
  expect(await sound.evaluate(a=>a.paused)).toBe(true);
  expect(errors).toEqual([]);
  console.log(width,"OK: one caption, 7 audio endings, all covers, controls, Home and live handoff");
  await page.close();
}
try { await Promise.all([1440,390,320].map(check)); } finally {await browser.close()}
