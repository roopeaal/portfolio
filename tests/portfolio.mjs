import assert from "node:assert/strict";
import { chromium } from "playwright";

const root = new URL(process.env.BASE_URL ?? "http://127.0.0.1:3000/");
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });

// Compare the homepage, window tabs and About Me content independently.
// Keep the saved previews usable without exposing them to search engines.
async function checkHomeThemes() {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const appearance = async (path) => {
    const url = new URL(path, root);
    const response = await page.goto(url.href);
    assert.equal(response.status(), 200, path);
    assert.equal(page.url(), url.href);
    const robots = await page.locator('meta[name="robots"]').evaluateAll(tags => tags.map(tag => tag.content).join(","));
    assert.equal(robots.includes("noindex"), path !== "/", path);
    assert.equal(await page.locator("button[data-device]").count(), 4);
    const palette = await page.locator(".pt-ui").evaluate(el => {
      const rail = getComputedStyle(el);
      return [rail.backgroundColor, rail.color, getComputedStyle(el.querySelector(".topology-wire")).stroke];
    });
    await page.getByRole("button", { name: /About Me/ }).press("Enter");
    const dialog = page.getByRole("dialog");
    const tab = dialog.locator('[aria-current="page"]');
    const intro = dialog.getByText(/Greetings, Dear Reader/);
    await tab.waitFor();
    await intro.waitFor();
    const projectLink = dialog.getByRole("link", { name: "Projects", exact: true });
    assert.equal(await projectLink.evaluate(link => link.href), new URL("?panel=projects", url).href);
    const tabColor = await tab.evaluate(el => getComputedStyle(el).backgroundColor);
    const textColor = await intro.evaluate(el => getComputedStyle(el).color);
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert.equal(page.url(), url.href);
    return { palette, tabColor, textColor };
  };

  const home = await appearance("/");
  const windows = await appearance("/studio/windows/");
  const light = await appearance("/studio/light/");
  const dark = await appearance("/studio/");
  const original = await appearance("/studio/original/");
  assert.deepEqual(home.palette, windows.palette);
  assert.deepEqual(home.palette, light.palette);
  assert.notDeepEqual(home.palette, dark.palette);
  assert.notDeepEqual(home.palette, original.palette);
  assert.notDeepEqual(dark.palette, original.palette);
  assert.equal(home.tabColor, windows.tabColor);
  assert.notEqual(home.tabColor, light.tabColor);
  assert.equal(light.tabColor, dark.tabColor);
  assert.equal(light.tabColor, original.tabColor);
  assert.notEqual(home.textColor, windows.textColor);
  for (const classic of [light, dark, original]) {
    assert.equal(classic.textColor, home.textColor);
  }
  await page.close();
}

// Compare the static export with the interactive grid, including a short
// landscape screen. Hold only external JS so first paint is deterministic.
async function checkInitialLayout(width, height) {
  const page = await browser.newPage({
    viewport: { width, height }, reducedMotion: "reduce", timezoneId: "Europe/Helsinki",
  });
  await page.clock.setFixedTime(new Date("2026-01-01T22:15:00Z"));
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
  // A text node can already be visible while the render-blocking CSS is loading.
  await page.waitForFunction(() => {
    const sheets = document.querySelectorAll('link[rel="stylesheet"]');
    return sheets.length > 0 && [...sheets].every((link) => link.sheet);
  });
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const checkClock = async () => {
    assert.equal(await page.locator("#phone-time").textContent(), "00.15");
    assert.equal(await page.locator("#phone-date").textContent(), "Friday, January 2");
  };
  await checkClock();
  const initial = await boxes();
  release();
  await page.waitForLoadState("load");
  await page.waitForSelector("[data-node][data-mobile]");
  const hydrated = await boxes();
  await checkClock();
  // Check that shared SVG parts (keys and ports) resolve to visible shapes.
  const shapes = page.locator("button[data-device] svg use");
  assert.ok(await shapes.count() > 0);
  assert.ok(await shapes.evaluateAll((elements) => elements.every((el) => {
    const { width, height } = el.getBoundingClientRect();
    return width > 0 && height > 0 && document.getElementById(el.href.baseVal.slice(1));
  })));
  assert.equal(initial.length, 16);
  assert.equal(hydrated.length, initial.length);
  assert.ok(initial.every((v, i) => Math.abs(v - hydrated[i]) < 0.1), `Device moved at ${width} × ${height}`);
  await page.close();
}

// A touch-only visit can use the clock before the window code arrives. Hold
// the first import to exercise cancellation and opening a different window.
async function checkTouchStartup() {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce",
  });
  await page.clock.setFixedTime(new Date("2026-01-01T22:15:00Z"));
  await page.goto(root.href);
  await page.waitForSelector("[data-node][data-mobile]");
  const timer = page.locator(".topology-transport span").first();
  await page.getByLabel("Add 30 seconds").tap();
  assert.match(await timer.innerText(), /00:00:30$/);
  await page.getByLabel("Reset timer").tap();
  assert.match(await timer.innerText(), /00:00:00$/);

  let release;
  const scripts = new Promise((resolve) => { release = resolve; });
  await page.route("**/_next/static/chunks/*.js", async (route) => {
    await scripts;
    await route.continue();
  });
  const dialog = page.getByRole("dialog");
  try {
    await page.locator('[data-device="projects"]').tap();
    await page.locator('.pt-ui[aria-busy="true"]').waitFor({ timeout: 5000 });
    assert.equal(await dialog.count(), 0);
    await page.keyboard.press("Escape");
    await page.waitForURL(root.href);
    await page.locator('[data-device="about"]').tap();
    await page.waitForURL(new URL("?panel=about", root).href);
  } finally {
    release();
  }
  await dialog.getByText(/Greetings, Dear Reader/).waitFor();
  await page.goBack();
  await dialog.waitFor({ state: "hidden" });
  await page.close();
}

// A throw should move the selected sphere without activating its link. The
// DOM interaction also works on devices that fall back to CSS rendering.
async function checkSpheres() {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, reducedMotion: "no-preference" });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto(new URL("/?panel=about&section=stack", root).href);
  const stack = page.locator('[aria-labelledby="techstack-title"]');
  const control = name => stack.getByRole("button", { name, exact: true });
  const label = stack.locator("#skill-example h3");
  const python = control("Python");
  await stack.locator("canvas").waitFor();
  await python.click({ trial: true });
  const before = await python.boundingBox();
  const x = before.x + before.width / 2;
  const y = before.y + before.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 70, y + 100, { steps: 8 });
  await page.waitForFunction(top => {
    const sphere = Array.from(document.querySelectorAll('ul[aria-label="Technology examples"] button'))
      .find(button => button.textContent === "Python");
    return sphere && sphere.getBoundingClientRect().top > top + 55;
  }, before.y);
  await page.mouse.up();
  assert.equal(await label.textContent(), "Linux");
  await control("List view").click();
  assert.equal(await stack.locator("canvas").count(), 0);
  await python.click();
  assert.equal(await label.textContent(), "Python");
  await control("Spheres").click();
  await stack.locator("canvas").waitFor();
  assert.equal(await label.textContent(), "Python");
  assert.deepEqual(errors, []);
  await page.close();
}

async function checkProjectMenu() {
  const page = await browser.newPage({ viewport: { width: 820, height: 720 }, reducedMotion: "reduce" });
  await page.goto(new URL("/?panel=projects", root).href);
  const menu = page.getByRole("navigation", { name: "Project navigation" });
  const control = name => menu.getByRole("button", { name, exact: true });
  const row = control("Overview").locator("..");
  await row.waitFor();
  const box = await row.boundingBox();
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  const handle = await row.elementHandle();
  await page.mouse.move(x, y);
  await page.mouse.wheel(0, 150);
  await page.waitForFunction(row => row.scrollLeft > 100, handle);
  const before = await row.evaluate(row => row.scrollLeft);
  await page.mouse.down();
  await page.mouse.move(x - 64, y, { steps: 6 });
  await page.mouse.up();
  assert.ok(await row.evaluate(row => row.scrollLeft) > before + 50);
  assert.equal(new URL(page.url()).search, "?panel=projects");
  await page.mouse.wheel(0, -500);
  await page.waitForFunction(row => row.scrollLeft === 0, handle);

  // The arrows must expose every complete title, including at the narrowest size.
  await page.setViewportSize({ width: 320, height: 568 });
  const next = control("Scroll projects right");
  const previous = control("Scroll projects left");
  const visible = new Set();
  const count = await row.getByRole("button").count();
  for (let i = 0; i < count; i++) {
    const labels = await row.evaluate(row => Array.from(row.children)
      .filter(el => el.offsetLeft >= row.scrollLeft - 1 &&
        el.offsetLeft + el.offsetWidth <= row.scrollLeft + row.clientWidth + 1)
      .map(el => el.textContent));
    labels.forEach(label => visible.add(label));
    if (await row.evaluate(row => row.scrollLeft + row.clientWidth >= row.scrollWidth - 1)) break;
    const start = await row.evaluate(row => row.scrollLeft);
    await next.click();
    await page.waitForFunction(([row, start]) => row.scrollLeft > start, [handle, start]);
  }
  assert.equal(visible.size, count);
  await page.waitForFunction(button => button.disabled, await next.elementHandle());
  await previous.click();
  await page.waitForFunction(row => row.scrollLeft + row.clientWidth < row.scrollWidth - 1, handle);
  await page.close();
}

async function checkProjectScrolling() {
  const page = await browser.newPage({ viewport: { width: 1440, height: 840 }, reducedMotion: "no-preference" });
  await page.goto(new URL("/?panel=projects", root).href);
  const lanes = page.getByRole("dialog").locator("[data-project-lane]");
  const positions = () => lanes.evaluateAll(elements => elements.map(el => el.scrollTop));
  const waitForMotion = async () => {
    const start = await positions();
    await page.waitForFunction(([left, right]) => {
      const [a, b] = document.querySelectorAll('[role="dialog"] [data-project-lane]');
      return a.scrollTop < left - 5 && b.scrollTop > right + 5;
    }, start, { timeout: 5000 });
  };
  await lanes.nth(1).waitFor();
  await waitForMotion();
  for (const lane of await lanes.all()) {
    const box = await lane.boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + 100);
    const top = await lane.evaluate(el => el.scrollTop);
    await page.mouse.wheel(0, 170);
    await page.waitForFunction(([el, top]) => el.scrollTop > top + 110, [await lane.elementHandle(), top]);
    await page.mouse.wheel(0, -170);
    await page.waitForFunction(([el, top]) => Math.abs(el.scrollTop - top) < 40, [await lane.elementHandle(), top]);
  }
  await waitForMotion();

  // Drag across the join between runs. The visible repeated card must remain
  // clickable, while only one copy of each link belongs in the tab order.
  const box = await lanes.first().boundingBox();
  const x = box.x + box.width / 2;
  await page.mouse.move(x, box.y + 60);
  await page.mouse.down();
  await page.mouse.move(x, box.y + 220, { steps: 8 });
  await page.mouse.up();
  const y = box.y + 70;
  const href = await page.evaluate(([x, y]) =>
    document.elementFromPoint(x, y)?.closest('a[tabindex="-1"]')?.href, [x, y]);
  assert.ok(href, "The repeated project card should be clickable after dragging");
  await page.mouse.click(x, y);
  await page.waitForURL(href);
  await page.getByRole("dialog").locator("article h2").waitFor();
  await page.close();
}

try {
  for (const [width, height] of [[390, 844], [320, 568], [812, 375]]) {
    await checkInitialLayout(width, height);
  }
  console.log("Mobile device positions stable before and after hydration");
  await checkTouchStartup();
  console.log("Touch startup, timer controls and pending window navigation passed");
  await checkHomeThemes();
  console.log("Homepage, window designs, preview links and indexing passed");
  await checkProjectMenu();
  console.log("Narrow project menu wheel, drag and arrow controls passed");
  await checkProjectScrolling();
  console.log("Desktop project animation, wheel, drag and repeated links passed");
  await checkSpheres();
  console.log("Sphere drag and list navigation passed");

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
    const about = await dialog.innerText();
    assert.match(about, /Greetings, Dear Reader/);
    assert.match(about, /My interests lie chiefly in networks/);
    assert.match(about, /Student of Technology/);
    await dialog.getByRole("link", { name: "LinkedIn", exact: true }).click();
    const card = dialog.getByRole("article");
    await card.waitFor();
    assert.match(await card.innerText(), /Industry Experience at Kuori/);
    assert.equal(await card.getByRole("link", { name: /View on LinkedIn/ }).getAttribute("href"), "https://www.linkedin.com/in/roope-aaltonen/");
    assert.equal(await card.locator("img").count(), 2);
    await card.locator("img").evaluateAll(images => Promise.all(images.map(image => image.decode())));
    await dialog.getByRole("link", { name: "About Me", exact: true }).click();
    await control("Awards Cabinet").click();
    await dialog.locator("#awards-cabinet-title").waitFor();
    assert.equal(await dialog.locator('a[href^="/certifications/certificates/"][href$=".pdf"]').count(), 9);
    assert.equal(new URL(page.url()).searchParams.get("section"), "awards");
    const badges = dialog.getByRole("group", { name: "Course certificates" }).getByRole("button");
    assert.equal(await badges.count(), 9);
    const files = new Set();
    const verifications = new Set();
    for (const badge of await badges.all()) {
      await badge.press("Enter");
      assert.equal(await badge.getAttribute("aria-pressed"), "true");
      const pdf = dialog.getByRole("link", { name: /Open certificate/ });
      files.add(await pdf.getAttribute("href"));
      const link = dialog.getByRole("link", { name: /on Credly/ });
      const url = await link.getAttribute("href");
      assert.match(url, /^https:\/\/www\.credly\.com\/badges\/[a-f0-9-]{36}$/);
      verifications.add(url);
    }
    assert.equal(files.size, 9);
    assert.equal(verifications.size, 9);
    await control("Tech Stack").click();
    await dialog.locator("#techstack-title").waitFor();
    assert.equal(await dialog.locator("canvas").count(), 0);
    assert.equal(new URL(page.url()).searchParams.get("section"), "stack");
    await control("Python").press("Enter");
    const example = dialog.locator("#skill-example");
    assert.equal(await example.locator("h3").textContent(), "Python");
    assert.match(await example.locator("a").getAttribute("href"), /project=aircraft-game-python-react$/);

    await dialog.getByRole("link", { name: "Projects", exact: true }).click();
    const cards = dialog.locator('a[href*="&project="]');
    await cards.first().waitFor();
    const hrefs = await cards.evaluateAll((links) => [...new Set(links.map((link) => link.href))]);
    assert.ok(hrefs.some((url) => url.endsWith("project=keepitgreen")));
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert.equal(new URL(page.url()).search, "?ref=test");
    assert.ok(await opener.evaluate((button) => button === document.activeElement));

    await go("/?panel=about&section=stack");
    await control("Linux").click();
    await dialog.locator("#skill-example a").click();
    await dialog.locator("article h2").waitFor();
    assert.equal(new URL(page.url()).searchParams.get("project"), "multi-platform-iot-security-lab");
    assert.equal(new URL(page.url()).searchParams.has("section"), false);
    await control("Explore my tech stack").click();
    await dialog.locator("#techstack-title").waitFor();
    assert.equal(new URL(page.url()).search, "?panel=about&section=stack");
    for (const [skill, slug] of [
      ["Android", "keepitgreen"],
      ["Azure", "azure-speech-evaluation"],
      ["Docker", "multi-platform-iot-security-lab"],
    ]) {
      await control(skill).press("Enter");
      assert.equal(await example.locator("h3").textContent(), skill);
      assert.equal(await example.locator("a").evaluate(link => link.href), new URL("/?panel=projects&project=" + slug, root).href);
      await example.locator("a").click();
      const article = dialog.locator("article");
      await article.locator("h2").waitFor();
      assert.equal(new URL(page.url()).searchParams.get("project"), slug);
      assert.ok((await article.innerText()).includes(skill));
      if (slug === "keepitgreen") {
        const links = article.locator("header a");
        assert.deepEqual(await links.allTextContents(), ["Demonstration video", "View on GitHub", "Android code", "Barcode tests", "Test results"]);
        assert.equal(await links.evaluateAll(items => new Set(items.map(item => item.href)).size), 5);
        const demo = article.getByRole("link", { name: "Demonstration video", exact: true });
        assert.equal(await demo.count(), 2);
        for (const link of await demo.all()) {
          assert.equal(await link.getAttribute("href"), "/portfolio/keepitgreen-demonstration.mp4");
          assert.equal(await link.getAttribute("target"), "_blank");
        }
      }
      if (skill === "Azure") {
        assert.equal(await article.locator('a[href*="microsoft.com/"]').count(), 4);
        await article.locator('img[src$="project-azure-speech.svg"]').waitFor();
      }
      await control("Explore my tech stack").click();
    }
    await go("/?panel=about&section=awards");
    await dialog.locator("#awards-cabinet-title").waitFor();
    await control("Summary").click();
    await control("Get in touch").click();
    await dialog.locator("form").waitFor();
    assert.equal(new URL(page.url()).search, "?panel=contact");

    for (const href of hrefs) {
      await page.goto(href);
      await dialog.locator("article h2").waitFor();
      if (width < 1024) {
        const selected = dialog.locator('nav [aria-current="true"]');
        assert.ok(await selected.evaluate(item => {
          const row = item.parentElement;
          return item.offsetLeft >= row.scrollLeft - 1 &&
            item.offsetLeft + item.offsetWidth <= row.scrollLeft + row.clientWidth + 1;
        }), "Direct links must reveal the active project");
      }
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
