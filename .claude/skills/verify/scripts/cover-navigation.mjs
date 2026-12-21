import {chromium,expect} from "@playwright/test";
const base="http://localhost:"+(process.env.VERIFY_PORT||3466);
const b=await chromium.launch({channel:"chrome"});
try {
  const p=await b.newPage({viewport:{width:390,height:844}});
  await p.route("**/press/two-keyboards.mp4",route=>route.abort());
  await p.goto(base);
  await expect(p.getByRole("button",{name:"Replay intro"})).toBeVisible();
  await p.unroute("**/press/two-keyboards.mp4");
  await p.route("**/press/two-keyboards.mp4",async route=>{
    await new Promise(r=>setTimeout(r,1500));
    await route.continue();
  });
  await p.reload({waitUntil:"domcontentloaded"});
  await p.getByRole("button",{name:"Cancel intro"}).click();
  await p.waitForTimeout(1650);
  await expect(p.getByRole("button",{name:"Replay intro"})).toBeVisible();
  console.log("Cancel and network failure keep the photograph");
  await p.route("**/press/sleeve-2.jpg",async route=>{
    await new Promise(r=>setTimeout(r,4500));
    await route.continue();
  });
  await p.goto(base+"/music",{waitUntil:"domcontentloaded"});
  await p.getByRole("button",{name:"Pause records"}).click();
  await p.getByRole("button",{name:"Next record"}).click();
  await p.waitForTimeout(300);
  const record=p.getByRole("button",{name:"Play the record display"});
  const cover=record.locator("img").first();
  expect(await cover.evaluate(el=>el.naturalWidth)).toBe(0);
  await p.screenshot({path:process.env.VERIFY_OUT+"/loading-sleeve.png"});
  await expect(record.getByText("Lil Bro",{exact:true})).toBeVisible({timeout:500});
  await expect.poll(()=>cover.evaluate(el=>el.naturalWidth),{timeout:8000}).toBe(1200);
  console.log("Manual skip shows the title until the 1200px cover arrives.");
} finally {await b.close()}
