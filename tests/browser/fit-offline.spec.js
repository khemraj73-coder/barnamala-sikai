import {test,expect} from "@playwright/test";
const sizes=[[360,740],[412,915],[768,1024],[1366,768]];
for(const [w,h] of sizes){
  test("no horizontal overflow on home, modules, About at "+w+"x"+h,async({page})=>{
    const errors=[];page.on("pageerror",e=>errors.push(e.message));
    await page.setViewportSize({width:w,height:h});
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
    const fits=async()=>expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
    await fits();
    for(const view of ["alphabet","typing","tracing"]){
      await page.locator('.module-card[data-view="'+view+'"]').first().click();
      await fits();
      await page.locator("#back-home").click();
    }
    await page.locator("#about-open").click();
    await expect(page.locator("#about-dialog .about-card")).toBeVisible();
    const box=await page.locator("#about-dialog .about-card").boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(w+1);
    await fits();
    await page.locator("#about-done").click();
    expect(errors).toEqual([]);
  });
}
test("About shows branding and version; update popup offers direct installer and skip persists",async({page})=>{
  await page.route("https://api.github.com/**",route=>route.fulfill({status:200,contentType:"application/json",headers:{"access-control-allow-origin":"*"},body:JSON.stringify({tag_name:"v9.9.9",body:"Test notes",html_url:"https://github.com/khemraj73-coder/barnamala-sikai/releases/tag/v9.9.9",assets:[{name:"Barnamala-Sikai-9.9.9-mac-x64.zip",browser_download_url:"https://github.com/z.zip",size:1},{name:"Barnamala-Sikai-9.9.9-linux-x86_64.AppImage",browser_download_url:"https://github.com/s.AppImage",size:2}]})}));
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
  await expect(page.locator("#update-dialog")).toContainText("9.9.9",{timeout:10000});
  await page.locator("#update-later").click();
  await page.locator("#about-open").click();
  await expect(page.locator("#about-dialog")).toContainText("Developer • Builder • Innovator");
  await expect(page.locator("#about-dialog")).toContainText("Khemraj73@gmail.com");
  await expect(page.locator("#about-ver")).toHaveText("0.6.0");
  await page.locator("#about-update").click();
  await expect(page.locator("#update-dialog")).toContainText("9.9.9");
  await expect(page.locator("#update-now")).toHaveAttribute("href","https://github.com/s.AppImage");
  await page.locator("#update-skip").click();
  await expect(page.locator("#update-dialog")).toHaveCount(0);
  const skipped=await page.evaluate(()=>localStorage.getItem("barnamala-sikai:skipUpdate"));
  expect(JSON.parse(skipped)).toBe("9.9.9");
});
test("works offline after first load and update check fails quietly",async({page,context})=>{
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
  await page.evaluate(()=>navigator.serviceWorker.ready);
  await page.reload();
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
  await expect(page.locator(".module-card")).toHaveCount(7);
  await expect(page.locator("#update-dialog")).toHaveCount(0);
  await page.locator('[data-view="typing"]').first().click();
  await expect(page.locator("#roman-input")).toBeVisible();
  await context.setOffline(false);
  expect(errors).toEqual([]);
});
