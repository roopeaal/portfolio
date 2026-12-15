import assert from "node:assert/strict";
import { chromium } from "playwright";

const root = new URL(process.env.BASE_URL ?? "http://127.0.0.1:3000/");
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });

// Compare the static export with the interactive grid, including a short
// landscape screen. Hold only external JS so first paint is deterministic.
async function checkInitialLayout(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
  const boxes = () => page.locator("button[data-device]").evaluateAll((buttons) =>
    buttons.flatMap((button) => {
      const { x, y, width, height } = button.getBoundingClientRect();
      return [x, y, width, height];
    }),
  );
  let release;
  const scripts = new Promise((resolve) => { release = resolve; });
  await page.route("**/_next/static/chunks/*.js", async (route) => {
    await scripts;
    await route.continue();
  });
  await page.goto(root.href, { waitUntil: "commit" });
  await page.locator("#phone-time").waitFor();
  const initial = await boxes();
  release();
  await page.waitForLoadState("load");
  await page.waitForSelector("[data-node][data-mobile]");
  const hydrated = await boxes();
  assert.equal(initial.length, 16);
  assert.equal(hydrated.length, initial.length);
  assert.ok(initial.every((v, i) => Math.abs(v - hydrated[i]) < 0.1), `Device moved at ${width} × ${height}`);
  await page.close();
}

try {
  for (const [width, height] of [[390, 844], [320, 568], [812, 375]]) {
    await checkInitialLayout(width, height);
  }
  console.log("Mobile device positions stable before and after hydration");

  for (const [width, height] of [[1366, 768], [390, 844]]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });

    // Never submit real mail, even if the form endpoint changes.
    let success = false;
    let attempts = 0;
    await page.route("**/*", (route) => {
      const request = route.request();
      if (request.method() === "POST" && new URL(request.url()).hostname === "formsubmit.co") {
        attempts++;
        return route.fulfill({
          headers: { "Access-Control-Allow-Origin": root.origin },
          json: { success: String(success) },
        });
      }
      if (!["GET", "HEAD"].includes(request.method())) return route.abort();
      return route.continue();
    });

    const dialog = page.getByRole("dialog");
    const control = (name) => dialog.getByRole("button", { name, exact: true });
    const go = (path) => page.goto(new URL(path, root).href);
    await go("/?ref=test");
    const opener = page.getByRole("button", { name: /About Me/ });
    await opener.press("Enter");
    await dialog.locator('a[href="/cv.pdf"]').waitFor();
    await control("Awards Cabinet").click();
    await dialog.locator('a[href$=".pdf"]').first().waitFor();
    assert.equal(await dialog.locator('a[href$=".pdf"]').count(), 9);
    await control("Tech Stack").click();
    await dialog.locator("#techstack-title").waitFor();
    assert.equal(await dialog.locator("canvas").count(), 0);

    await dialog.getByRole("link", { name: "Projects", exact: true }).click();
    const cards = dialog.locator('a[href*="&project="]');
    await cards.first().waitFor();
    const hrefs = await cards.evaluateAll((links) => [...new Set(links.map((link) => link.href))]);
    assert.ok(hrefs.some((url) => url.endsWith("project=keepitgreen")));
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert.equal(new URL(page.url()).search, "?ref=test");
    assert.ok(await opener.evaluate((button) => button === document.activeElement));

    for (const href of hrefs) {
      await page.goto(href);
      await dialog.locator("article h2").waitFor();
      await control("Overview").click();
      await cards.first().waitFor();
      assert.equal(new URL(page.url()).searchParams.has("project"), false);
    }

    await go("/contact/");
    const form = dialog.locator("form");
    await form.getByLabel("Name", { exact: true }).fill("Test");
    await form.getByLabel("Email", { exact: true }).fill("test@example.invalid");
    await form.getByLabel("Message", { exact: true }).fill("Local test");
    await control("Send").click();
    await form.getByRole("status").filter({ hasText: "Could not confirm" }).waitFor();
    assert.equal(await form.locator("textarea").inputValue(), "Local test");
    success = true;
    await control("Send").click();
    await form.getByRole("status").filter({ hasText: "submitted" }).waitFor();
    assert.equal(await form.locator("textarea").inputValue(), "");
    assert.equal(attempts, 2);
    assert.deepEqual(errors, []);
    console.log(`Passed at ${width} × ${height} with ${hrefs.length} projects`);
    await page.close();
  }
} finally {
  await browser.close();
}
