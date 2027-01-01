import {test,expect} from "@playwright/test";

test("home renders, language and theme controls work, and keyboard practice converts documented keys",async({page})=>{
  const external=[],fontLoads=[];
  page.on("request",req=>{if(new URL(req.url()).origin!=="http://127.0.0.1:4173"&&new URL(req.url()).origin!=="https://api.github.com")external.push(req.url());});
  page.on("response",res=>{if(res.url().includes("NotoSansDevanagari"))fontLoads.push(res.status());});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
  await expect(page.locator("#brand")).toContainText("वर्णमाला सिकाइ");
  await expect(page.locator("#review-notice")).toContainText("समीक्षा पूरा भएको छ");
  await expect.poll(()=>fontLoads.length).toBe(1);
  expect(fontLoads).toEqual([200]);
  await expect(page.locator(".module-card")).toHaveCount(7);
  await page.locator("#language").selectOption("en");
  await expect(page.locator("#brand")).toContainText("Barnamala Sikai");
  await page.locator("#theme").selectOption("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
  await page.locator('[data-view="typing"]').click();
  await expect(page.locator("[data-roman-key]:visible")).toHaveCount(11);
  await page.locator("#roman-input").fill("asdfgh");
  await expect(page.locator("#roman-output")).toHaveText("ासदउगह");
  await page.locator("#roman-clear").click();
  await page.locator("#roman-shift").click();
  for(const key of ["a","s","d","f","g","h"])await page.locator('[data-roman-key="'+key+'"]').click();
  await expect(page.locator("#roman-output")).toHaveText("आशधऊघअ");
  await page.locator("#roman-clear").click();
  await expect(page.locator("#roman-output")).toBeEmpty();
  await page.locator("#roman-shift").click();
  await page.locator("#roman-input").press("Shift+A");
  await expect(page.locator("#roman-output")).toHaveText("आ");
  await page.locator("#roman-clear").click();
  await page.locator("#roman-input").fill("asdfghjkl;\u0027");
  await page.locator("#roman-check").click();
  await expect(page.locator("#roman-feedback")).toContainText("Lesson complete");
  await expect(page.locator("#roman-lesson option")).toHaveCount(2);
  await page.locator("#roman-next").click();
  await expect(page.locator("#roman-target")).toHaveText("qwertyuiop[]\\");
  await expect(page.locator("[data-roman-key]:visible")).toHaveCount(13);
  await page.locator("#back-home").click();
  await page.locator('.module-card[data-view="alphabet"]').click();
  await expect(page.locator(".learn-card")).toHaveCount(49);
  await expect(page.locator(".learn-card").first()).toContainText("अ");
  await page.locator("#back-home").click();
  await page.locator('.module-card[data-view="words"]').click();
  await page.locator("#content-search").fill("आमा");
  await expect(page.locator(".learn-card")).toHaveCount(1);
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});

test("all module views remain navigable with reviewed seed content available",async({page})=>{
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
  for(const view of ["alphabet","numbers","words","games","tracing","typing","worksheets"]){
    await page.locator('.module-card[data-view="'+view+'"]').click();
    await expect(page.locator("#activity-view")).toHaveClass(/active/);
    await expect(page.locator("#activity-title")).not.toBeEmpty();
    await page.locator("#back-home").click();
  }
});

test("deployed privacy notice is reachable and readable",async({page})=>{
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
  await page.locator('footer a[href="./privacy.html"]').click();
  await expect(page).toHaveURL(/privacy\.html$/);
  await expect(page.getByRole("heading",{name:"गोपनीयता सूचना"})).toBeVisible();
  await expect(page.locator("body")).toContainText("ट्र्याकिङ");
});

test("Continue resumes the last completed learning module",async({page})=>{
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
  await page.locator('.module-card[data-view="alphabet"]').click();
  await page.locator(".learn-card").first().click();
  await page.locator("#done").click();
  await page.locator("#back-home").click();
  await page.locator("#continue-btn").click();
  await expect(page.locator("#activity-view")).toHaveClass(/active/);
  await expect(page.locator("#activity-title")).toContainText("वर्णमाला");
});

test("progressive game levels and parent weekly report work locally",async({page})=>{
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
  await page.evaluate(()=>localStorage.setItem("barnamala-sikai:gameStats",JSON.stringify({correct:6,wrong:2,streak:2,bestStreak:4})));
  await page.locator('.module-card[data-view="games"]').click();
  await page.locator("#quiz-start").click();
  await expect(page.locator("#game-level option")).toHaveCount(3);
  await expect(page.locator("#game-level")).toHaveValue("letters");
  await expect(page.locator("#quiz-listen")).toBeVisible();
  const target=await page.locator(".quiz-target").textContent();
  await page.locator(".answer").filter({hasText:target}).first().click();
  await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem("barnamala-sikai:gameStats")).correct)).toBe(7);
  await expect(page.locator(".answer.is-right")).toHaveCount(1);
  await page.screenshot({path:"test-results/quiz-right.png"});
  await page.locator("#back-home").click();
  await page.locator("#parent-open").click();
  const question=await page.locator("#gate-form label").textContent();
  const [a,b]=question.match(/\d+/g).map(Number);
  await page.locator("#gate-answer").fill(String(a+b));
  await page.locator("#gate-form button").click();
  await expect(page.locator(".weekly-report .report-day")).toHaveCount(7);
  await expect(page.locator("#daily-goal")).toHaveValue("5");
  await page.locator("#daily-goal").fill("7");
  await page.locator("#nickname-form button").click();
  await expect(page.locator("#daily-goal")).toHaveValue("7");
  await expect(page.locator("#print-report")).toBeVisible();
});

test("speech button falls back to device speech when bundled audio cannot play",async({page})=>{
  await page.addInitScript(()=>{
    class MockAudio{addEventListener(){} pause(){} play(){return Promise.reject(new Error("audio unavailable"));}}
    Object.defineProperty(window,"Audio",{value:MockAudio});
    class MockUtterance{constructor(text){this.text=text;}}
    Object.defineProperty(window,"SpeechSynthesisUtterance",{value:MockUtterance});
    Object.defineProperty(window,"speechSynthesis",{value:{
      getVoices:()=>[],cancel:()=>{},speak:(utterance)=>{window.__spokenText=utterance.text;utterance.onstart?.();}
    }});
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
  await page.locator('.module-card[data-view="alphabet"]').click();
  await page.locator(".learn-card").first().click();
  const value=await page.locator(".flash-letter").textContent();
  await page.locator("#speak").click();
  await expect.poll(()=>page.evaluate(()=>window.__spokenText)).toBe(value);
  await expect(page.locator("#voice-note")).toContainText("आवाजबाट पढ्ने प्रयास");
});


test("learning cards prefer bundled Nepali audio clips",async({page})=>{
  await page.addInitScript(()=>{
    class MockAudio{constructor(src){window.__audioSource=src;}addEventListener(name,callback){if(name==="playing")callback();}pause(){}play(){return Promise.resolve();}}
    Object.defineProperty(window,"Audio",{value:MockAudio});
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
  await page.locator('.module-card[data-view="alphabet"]').click();
  await page.locator(".learn-card").first().click();
  await page.locator("#speak").click();
  await expect.poll(()=>page.evaluate(()=>window.__audioSource)).toContain("swar-1.wav");
  await expect(page.locator("#voice-note")).toContainText("नेपाली अडियो चल्दैछ");
});

test("both pages ship a same-origin content security policy",async({page})=>{
  await page.goto("/");
  const appCsp=await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute("content");
  expect(appCsp).toContain("default-src 'self'");
  expect(appCsp).toContain("script-src 'self'");
  expect(appCsp).toContain("connect-src 'self'");
  await page.goto("/privacy.html");
  const privacyCsp=await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute("content");
  expect(privacyCsp).toContain("default-src 'self'");
  expect(privacyCsp).toContain("script-src 'self'");
});

test("letter of the day, KRB branding and 3D tilt work without console errors",async({page})=>{
  const errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
  await expect(page.locator("#daily-card")).toBeVisible();
  await expect(page.locator(".daily-letter span")).not.toBeEmpty();
  await expect(page.locator("#credit")).toContainText("KRB");
  await expect(page.locator(".brand-logo")).toBeVisible();
  const card=page.locator(".module-card").first();
  await card.scrollIntoViewIfNeeded();const box=await card.boundingBox();
  await page.mouse.move(box.x+box.width*0.9,box.y+box.height*0.2);
  await expect(card).toHaveClass(/is-tilting/);
  expect(await card.evaluate(el=>el.style.getPropertyValue("--ry"))).not.toBe("");
  const letter=await page.locator(".daily-letter span").textContent();
  await page.locator("#daily-practice").click();
  await expect(page.locator(".flash-letter")).toHaveText(letter);
  expect(errors).toEqual([]);
});

test("reduced motion disables tilt",async({browser})=>{
  const ctx=await browser.newContext({reducedMotion:"reduce",baseURL:"http://127.0.0.1:4173"});const page=await ctx.newPage();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready","true");
  const card=page.locator(".module-card").first();await card.scrollIntoViewIfNeeded();const box=await card.boundingBox();
  await page.mouse.move(box.x+box.width*0.9,box.y+box.height*0.2);
  await expect(card).not.toHaveClass(/is-tilting/);
  await ctx.close();
});
