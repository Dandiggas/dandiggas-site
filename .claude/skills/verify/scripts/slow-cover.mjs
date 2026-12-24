import {chromium,expect} from "@playwright/test";
const base="http://localhost:"+(process.env.VERIFY_PORT||3466);
const b=await chromium.launch({channel:"chrome"});
try {
  const p=await b.newPage();
  const session=await p.context().newCDPSession(p);
  await session.send("Network.enable");
  await session.send("Network.emulateNetworkConditionsByRule",{offline:false,matchedNetworkConditions:[{urlPattern:base+"/press/two-keyboards.mp4",latency:0,downloadThroughput:270000,uploadThroughput:-1}]});
  await p.goto(base,{waitUntil:"domcontentloaded"});
  await p.waitForTimeout(3300);
  const state=await p.locator("video").evaluate(v=>[v.currentTime,v.paused,v.dataset.playing]);
  console.log("Three seconds into slow download",state);
  await p.waitForFunction(()=>document.querySelector("video").currentTime>0);
  const start=Date.now();
  await p.waitForFunction(()=>document.querySelector("video").ended);
  const elapsed=Date.now()-start;
  console.log("Uninterrupted playback in ms",elapsed);
  await p.route("**/press/sleeve-2.jpg",async route=>{
    await new Promise(resolve=>setTimeout(resolve,9000));
    await route.continue();
  });
  await p.goto(base+"/music",{waitUntil:"domcontentloaded"});
  const caption=p.locator("figure figcaption a");
  const play=p.getByRole("button",{name:"Play Aura",exact:true});
  await expect(p.locator("audio")).toHaveAttribute("src",/aura.mp3/);
  if(await play.isVisible()) await play.click();
  await p.waitForFunction(()=>document.querySelector("audio").currentTime>0);
  await p.waitForTimeout(7450);
  console.log("Waiting for sleeve",await caption.innerText());
  await expect(caption).toContainText("Aura",{timeout:600});
  await expect(caption).toContainText("Lil Bro",{timeout:12000});
  expect(elapsed).toBeLessThan(3900);
  expect(state).toEqual([0,true,"false"]);
} finally {await b.close()}
