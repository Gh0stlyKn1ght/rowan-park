import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({timeout:10000});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", r => {if (r.status() >= 400) errors.push(r.url())});
  page.setDefaultTimeout(8000);
  const base = process.argv[2] || "http://127.0.0.1:4077/";
  const links = new Set([base,new URL("404.html",base).href]);
  for(const url of links){
    await page.goto(url);
    assert.equal(await page.locator("main h1").count(),1,url);
    for(const href of await page.locator("a:not([download])").evaluateAll(nodes=>nodes.map(n=>n.href.split("#")[0]))) {
      assert(href.startsWith(base),href);
      links.add(href);
    }
    for(const width of [1366,375,320]) {
      await page.setViewportSize({width,height:900});
      if(url.endsWith("/studio/")) {
        await page.locator(".cm-editor").waitFor();
        await page.frameLocator("iframe").getByText("Trail rover").waitFor();
      }
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),url+" at "+width);
      if(width===1366 || width===375)
        {
        const route=url.slice(base.length);
        const shot=width===375 ? (route==="" ? "mobile" : null) :
          ({"":"home","studio/":"editor","journal/":"journal","blog/grid/":"tutorial","projects/":"projects"})[route];
        if(shot) await page.screenshot({path:"screenshots/"+shot+".png",fullPage:width===1366});
      }
    }
  }
  console.log(links.size,"pages checked");
  await page.goto(base);
  await page.locator("#theme").click();
  await page.getByText("Open IDE").click();
  await page.locator(".cm-editor").waitFor(); assert.equal(await page.locator("#theme").getAttribute("aria-pressed"),"true");
  const frame=page.frameLocator("iframe");
  await frame.getByText("Test results").click();
  await frame.getByText("4 of 5 laps complete").waitFor();
  await page.locator(".cm-content").click();
  await page.keyboard.press("Control+a");
  await page.keyboard.insertText("<h1>Changed heading</h1>");
  await frame.getByText("Changed heading").waitFor();
  await page.getByText("Reset code").click();
  await frame.getByText("Trail rover").waitFor();
  for(const name of ["CSS","JavaScript"]) await page.getByRole("button",{name,exact:true}).click();
  assert.deepEqual(errors,[]);
  console.log("Theme, script, edit, preview, reset and tabs passed");
} finally { await browser.close(); }
