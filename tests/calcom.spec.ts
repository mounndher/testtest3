import { test, expect } from "@playwright/test";
import { STUDIO } from "@/lib/studio";

test("L’événement Cal.com fourni est le calendrier principal", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", req => { if (/^https:\/\/(?:app\.)?cal\.com\//.test(req.url())) requests.push(req.url()); });
  await page.goto("/#conseil");
  const section = page.locator("#conseil");
  await expect(section.getByText("Agenda Cal.com", {exact:true})).toBeVisible();
  await expect(section.getByRole("link", {name:"Ouvrir Cal.com"})).toHaveAttribute("href", STUDIO.calcom);
  await expect(section.getByRole("link", {name:"Ouvrir Cal.com"})).toHaveAttribute("target", "_blank");
  expect(new URL(STUDIO.calcom).searchParams.get("overlayCalendar")).toBe("true");
  await expect(page.locator(".month-controls")).toHaveCount(0);
  expect(requests).toEqual([]);
});

test("Le lien direct est utilisable sur mobile sans JavaScript", async ({ browser }) => {
  const context = await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:720}});
  try {
    const page = await context.newPage(); await page.goto("http://127.0.0.1:3000/#conseil");
    const link = page.getByRole("link",{name:"Ouvrir Cal.com"});
    await expect(link).toHaveAttribute("href",STUDIO.calcom);await expect(link).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  } finally { await context.close(); }
});

test("Si le script externe est bloqué, les alternatives restent accessibles", async ({ page }) => {
  await page.clock.install();
  await page.route("https://app.cal.com/embed/**", route => route.abort());
  await page.goto("/#conseil");
  const section=page.locator("#conseil");
  await section.getByRole("button",{name:"Afficher le calendrier"}).click();
  await expect(section.getByRole("status")).toContainText("Chargement");
  await page.clock.fastForward(16_000);
  await expect(section.getByRole("status")).toContainText("plus de temps");
  await expect(section.getByRole("link",{name:"Ouvrir Cal.com"})).toHaveAttribute("href",STUDIO.calcom);
  await section.getByRole("button",{name:"Préférer une demande au studio"}).click();
  await expect(section.locator(".month-controls")).toBeVisible();
  await section.getByRole("button",{name:"Voir les disponibilités sur Cal.com"}).click();
  await expect(section.getByRole("button",{name:"Afficher le calendrier"})).toBeVisible();
});
