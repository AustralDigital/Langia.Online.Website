// Usage: node scripts/verify-redesign.mjs http://localhost:3000
// Run against a local build. No requests are submitted to WhatsApp.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || undefined,
});
const errors = [];
const checks = [];
const widths = [320, 360, 390, 430, 576, 740, 768, 820, 940, 1024, 1080, 1280, 1440, 1920, 2560];
const routes = [
  "", "/corporate", "/contact", "/programs", "/programs/langia-online",
  "/programs/test-prep", "/programs/talkin-club", "/programs/langia-4-kids-n-teens",
  "/about", "/blog", "/legal", "/test-your-english-level", "/work-with-us",
];

async function run(language) {
  const page = await browser.newPage({viewport:{width:320,height:820},reducedMotion:"reduce"});
  page.setDefaultTimeout(8000);
  page.on("pageerror", e => errors.push([page.url(), e.message]));
  page.on("console", m => {
    if (m.type() === "error") errors.push([page.url(), m.text().slice(0,200)]);
  });
  const url = path => base + "/" + language + path;
  async function visit(path) {
    const res = await page.goto(url(path), {waitUntil:"load",timeout:50000});
    assert.equal(res.status(), 200, path);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(()=>getComputedStyle(document.querySelector(".l-header")).position==="sticky");
  }
  async function resize(width) {
    await page.setViewportSize({width, height:width<600 ? 820 : 940});
    await page.waitForFunction(w => {
      const hero = document.querySelector(".l-hero");
      return innerWidth === w && (!hero || getComputedStyle(hero).display === (w <= 760 ? "flex" : "block"));
    }, width);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    // Reduced motion still enables brief transitions when crossing a breakpoint.
    await page.waitForFunction(() => !document.getAnimations().some(
      animation => animation instanceof CSSTransition && animation.playState === "running"
    ));
  }

  for (const route of routes) {
    await visit(route);
    const checksHere = !route || route === "/corporate" ? widths : [320, 390, 768, 1024, 1440];
    for (const width of checksHere) {
      await resize(width);
      const issues = await page.evaluate(() => {
        const problems = [];
        if (document.documentElement.scrollWidth > innerWidth+1)
          problems.push("document width "+document.documentElement.scrollWidth);
        if (document.querySelectorAll("h1").length !== 1) problems.push("h1 count");
        for (const node of document.querySelectorAll("h1, h2, h3, .l-headrow > *, .l-bubble, .l-languages, .l-actions, .l-page-facts li, form, .l-track, .l-lesson")) {
          if (node.closest(".l-track a") || node.closest("dialog:not([open])") || !node.offsetWidth) continue;
          const box = node.getBoundingClientRect();
          if (box.left < -2 || box.right > innerWidth+2 || (node.scrollWidth > node.clientWidth+3 && !node.matches(".l-track")))
            problems.push(node.tagName+" "+node.className+" "+node.textContent.slice(0,28)+" at "+[box.left, box.right,node.scrollWidth].map(Math.round).join("/"));
        }
        const headline = document.querySelector(".l-hero h1");
        if (headline) {
          const em = headline.querySelector("em").getBoundingClientRect();
          const bubble = document.querySelector(".l-hello").getBoundingClientRect();
          if(em.right > bubble.left && em.bottom > bubble.top && em.top < bubble.bottom)
            problems.push("greeting collision");
          const font = parseFloat(getComputedStyle(headline).fontSize);
          if(headline.clientHeight/font > 2.7) problems.push("wrapped title");
          const actions = [...document.querySelectorAll(".l-hero .l-actions a")];
          const [learners, companies] = actions.map(a => a.getBoundingClientRect());
          if (actions.length !== 2 || learners.top !== companies.top ||
              Math.abs(learners.width - companies.width) > 1 || learners.height !== companies.height)
            problems.push("unequal audience buttons");
          if (actions.some(a => a.scrollWidth > a.clientWidth + 1 || a.clientHeight < 44))
            problems.push("clipped or undersized audience button");
        }
        return problems;
      });
      if (issues.length) errors.push([language+route,width,issues]);
      checks.push([language+route,width]);
    }
  }

  await resize(1440);
  await visit("");
  await page.waitForLoadState("networkidle");
  const programs = page.locator('[aria-controls="program-options"]');
  await programs.click();
  await page.locator("#program-options").waitFor({state:"visible"});
  await page.keyboard.press("Escape");
  assert.equal(await programs.getAttribute("aria-expanded"), "false");
  await page.locator('.l-hero a[href="#programs"]').click();
  await page.waitForURL(url("#programs"));
  await page.locator("#programs").waitFor({state:"visible"});
  assert.equal(await page.locator("#programs .l-track > a").count(), 4);
  await page.locator(".l-questions summary").first().click();
  await page.locator(".l-questions details[open] p").waitFor();
  const answers = page.locator(".l-lesson [role=group] button");
  for (const index of [0,2,1]) {
    await answers.nth(index).click();
    assert.equal(await answers.nth(index).getAttribute("aria-pressed"),"true");
    await page.locator(".l-response p").waitFor();
  }
  await page.locator(".l-response button").click();
  assert.equal(await page.locator(".l-lesson [aria-pressed=true]").count(),0);

  await resize(390);
  await page.locator(".l-headrow > .l-utilities > .l-menu").click();
  await page.locator("dialog[open]").waitFor();
  await page.locator("dialog summary").first().click();
  await page.locator('dialog a[href$="/programs/langia-online"]').waitFor({state:"visible"});
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({state:"hidden"});
  await page.locator(".l-slide-actions button").last().click();
  await page.waitForFunction(() => document.querySelector(".l-track").scrollLeft > 0);
  await page.locator('.l-hero a[href$="/corporate"]').click();
  await page.waitForURL(url("/corporate"));
  const services = ["corporate", "translation", "localization", "interpreting"];
  for (const [index, service] of services.entries()) {
    const item = page.locator(".l-selector button").nth(index);
    await item.click();
    const proposal = page.locator(".l-service a");
    assert.equal(await proposal.getAttribute("href"), "/"+language+"/contact?interest="+service+"#contact-form");
  }
  await page.locator(".l-service a").click();
  await page.waitForURL(url("/contact?interest=interpreting#contact-form"));
  await page.locator("#interest").waitFor();
  assert.equal(await page.inputValue("#interest"),"8");
  await page.locator("#contact-form button[type=submit]").click();
  await page.waitForFunction(()=>document.activeElement?.id==="name");
  assert.equal(await page.locator("#name").getAttribute("aria-invalid"), "true");
  await visit("/contact?interest=corporate#contact-form");
  assert.equal(await page.inputValue("#interest"), "5");
  await page.waitForLoadState("networkidle");
  await resize(1280);
  await page.locator('[aria-controls="languages"]').click();
  const to = language === "es" ? "pt" : "es";
  await page.locator('#languages [lang="'+to+'"]').click();
  await page.waitForURL(u=>u.pathname==="/"+to+"/contact");
  await page.close();
}
try {
  const result = await Promise.allSettled(["en","es","pt"].map(run));
  for(const item of result) if (item.status==="rejected") errors.push(item.reason.stack);
  console.log(JSON.stringify({viewportChecks:checks.length, errors},null,2));
  assert.equal(errors.length,0);
} finally {
  await browser.close();
}
