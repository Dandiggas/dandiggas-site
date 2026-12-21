import {chromium,expect} from "@playwright/test";
import {mkdirSync,readFileSync} from "node:fs";

const base = process.env.VERIFY_URL || "http://localhost:3466";
const out = process.env.VERIFY_OUT || ".agent/proof/picks";
const tracks = JSON.parse(readFileSync("src/components/press/records.json","utf8"));
mkdirSync(out,{recursive:true});
const browser = await chromium.launch({channel:"chrome"});
async function visit(width,reduce) {
  const mobile = width < 760;
  const viewport = {width,height:mobile?844:980};
  const record = width===1440 && !reduce && !!process.env.VERIFY_CLIP;
  const ctx = await browser.newContext({viewport, isMobile:mobile,hasTouch:mobile,deviceScaleFactor:mobile?2:1,
    reducedMotion:reduce?"reduce":"no-preference",recordVideo:record?{dir:out,size:viewport}:undefined});
  const page = await ctx.newPage();
  const errors=[];
  page.on("pageerror", e=>errors.push(e.message));
  const button=name=>page.getByRole("button",{name,exact:true});
  const shot=async name=>{
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.screenshot({path:out+"/"+name+"-"+width+(reduce?"-reduce":"")+".png"});
  };
  const external=async(link,url)=>{
    await expect(link).toHaveAttribute("href",url);
    await expect(link).toHaveAttribute("target","_blank");
    const opened=ctx.waitForEvent("page");
    const request=ctx.waitForEvent("request",r=>r.url()===url);
    await link.click();
    const popup=await opened;
    await request;
    await popup.close();
  };
  await ctx.route(/https:\/\/(open\.spotify\.com|www\.youtube\.com)\//,r=>r.abort());
  await page.goto(base,{waitUntil:"domcontentloaded"});
  const film=page.locator("video");
  if(!reduce) {
    await expect(button("Skip intro")).toBeVisible({timeout:15000});
    await page.waitForTimeout(410);
    await shot("Intro");
    await expect(button("Replay intro")).toBeVisible({timeout:7000});
    expect(await film.evaluate(v=>[v.videoWidth,v.videoHeight,v.duration,v.muted,v.ended])).toEqual([1920,1080,3,true,true]);
  } else {
    await page.waitForTimeout(600);
    expect(await film.evaluate(v=>v.paused && !v.currentTime)).toBeTruthy();
  }
  await button("Replay intro").click();
  await button("Skip intro").click();
  await expect(button("Replay intro")).toBeVisible();
  await page.waitForTimeout(320);
  await shot("Home");
  console.log(width,reduce,"intro and photos OK");
  await page.getByRole("link",{name:"Explore music"}).click();
  const caption=page.locator('figure[aria-label="On record"] figcaption a');
  await expect(caption).toContainText("Aura");
  await page.waitForTimeout(1550);
  await shot("Records");
  if(!reduce) {
    await expect(caption).toContainText("Lil Bro",{timeout:8500});
    await button("Pause records").click();
    await button("Previous record").click();
  } else {
    await expect(button("Play records")).toBeVisible();
    expect(await caption.evaluate(a=>a.closest('figure').getAnimations({subtree:true}).length)).toBe(0);
  }
  console.log(width,reduce,"record start and motion OK");
  for (const t of tracks) {
    await expect(caption).toContainText(t.title);
    await external(caption,t.url);
    await button("Next record").click();
  }
  await expect(caption).toContainText("Aura");
  await button("Play records").click();
  await button("Pause the record display").click();
  await button("Play the record display").click();
  await caption.focus();
  const recordAnimations = page.locator('figure[aria-label="On record"] button').first();
  await expect.poll(()=>recordAnimations.evaluate(el=>el.getAnimations({subtree:true}).map(anim=>anim.playState))).toEqual(Array(5).fill("paused"));
  await button("Show photographs").press("Enter");
  await expect(button("On record")).toBeFocused();
  await button("Next photograph").click();
  await button("Previous photograph").click();
  await button("On record").press("Enter");
  await expect(button("Show photographs")).toBeFocused();
  await page.locator('.press-index a[href="#karma"]').click();
  await page.waitForTimeout(850);
  const pair=page.locator("#karma");
  await pair.locator("img").evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
  const size = await pair.locator("h2").evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
  expect(size).toBeGreaterThan(mobile?60:110);
  await shot("Karma");
  await external(pair.getByRole("link",{name:/Listen on Spotify/}),"https://open.spotify.com/track/45L5R01QrCXNDrQIHUSWoz");
  await external(pair.getByRole("link",{name:/Watch live/}),"https://www.youtube.com/watch?v=QbtNtsyNfEk&autoplay=1");
  await pair.getByText("Browse On record").click();
  await expect(page).toHaveURL(base+"/music#on-record");
  await expect(caption).toBeVisible();
  await button("Show photographs").click();
  await pair.getByText("Browse On record").click();
  await expect(caption).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>document.querySelector("main h1").getBoundingClientRect().top >= document.querySelector(".press-header").getBoundingClientRect().bottom)).toBe(true);
  await shot("Return");
  expect(errors).toEqual([]);
  console.log(width,reduce,"7 Spotify tabs, controls, gallery, Karma and return OK");
  await ctx.close();
  if(record) await page.video().saveAs(out+"/walkthrough.webm");
}
try {
  for(const reduce of [false,true]) await Promise.all([1440,390].map(w=>visit(w,reduce)));
} finally { await browser.close(); }
