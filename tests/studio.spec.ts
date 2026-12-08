import "dotenv/config";
import { test, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { db, pool } from "@/db";
import { consultationRequests, projectInquiries, newsletterSubscribers } from "@/db/schema";
import { STUDIO } from "@/lib/studio";
import type { AvailableDay } from "@/lib/consultations";

test.afterAll(async () => { await pool.end(); });

test("Le projet et les contenus sont lisibles sans JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled:false });
  try {
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3000");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator(".hero-photograph")).toBeVisible();
    await expect(page.locator(".project-preview")).toHaveCount(3);
    await expect(page.locator(".project-preview").first()).toHaveCSS("opacity","1");
    await expect(page.locator(".desktop-nav a")).toHaveCount(3);
    await expect(page.locator("#prestations h2")).toBeVisible();
  } finally { await context.close(); }
});

for (const width of [320,375,390,768,1024,1440]) {
  test(`La page tient dans un écran de ${width} px`, async ({ page }) => {
    await page.setViewportSize({width,height:844}); await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => Array.from(document.querySelectorAll("header a,main a, main button, main input, main textarea, main select")).filter(el => {
      const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.left < -2 || r.right > innerWidth+2);
    }).map(el => el.textContent?.slice(0,36) || el.id));
    expect(overflow).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBeTruthy();
    const gmail = new URL((await page.locator(".studio-contact-bar").getByRole("link",{name:/avec Gmail/}).getAttribute("href"))!);
    expect(gmail.hostname).toBe("mail.google.com"); expect(gmail.searchParams.get("to")).toBe(STUDIO.email);
    await expect(page.locator(".header-appointment")).toHaveAttribute("href","#conseil");
  });
}

test("Menu mobile : focus, fermeture et accès au conseil", async ({ page }) => {
  await page.setViewportSize({width:375,height:667}); await page.goto("/");
  const toggle=page.getByRole("button",{name:"Ouvrir le menu"}); await toggle.click();
  const dialog=page.getByRole("dialog"); await expect(dialog).toBeVisible();
  await page.keyboard.press("Tab"); expect(await dialog.evaluate(d=>d.contains(document.activeElement))).toBe(true);
  await page.keyboard.press("Escape"); await expect(dialog).toHaveCount(0); await expect(toggle).toBeFocused();
  await toggle.click(); await dialog.getByRole("link",{name:"Demander conseil",exact:true}).click();
  await expect(page).toHaveURL(/#conseil$/); await expect(dialog).toHaveCount(0);
});

test("Filtrage des projets et comparaison au clavier", async ({ page }) => {
  await page.goto("/#realisations");const p=page.locator("#realisations");
  await p.getByRole("button",{name:"Voir toutes les inspirations"}).click();await expect(p.locator(".project-preview")).toHaveCount(6);
  await p.getByRole("button",{name:"Carnets",exact:true}).click();await expect(p.locator(".project-preview")).toHaveCount(2);
  await p.locator(".project-preview").first().click();const dialog=page.getByRole("dialog");
  await expect(dialog.getByRole("heading")).toHaveText("La couleur dans la nature");
  await dialog.getByRole("button",{name:"Comparer les palettes"}).click();const slider=dialog.getByRole("slider");await slider.focus();await page.keyboard.press("ArrowRight");await expect(slider).toHaveValue("51");
  await dialog.getByRole("button",{name:"Inspiration suivante"}).click();await expect(dialog.getByRole("heading")).toHaveText("Les lumières de Vienne");await page.keyboard.press("Escape");await expect(dialog).toHaveCount(0);
});

test("Journal et mentions légales restent utilisables en mode paysage", async ({ page }) => {
  await page.setViewportSize({width:667,height:375});await page.goto("/#instagram");
  await page.locator("#instagram").getByRole("button",{name:"Carrousel",exact:true}).click();
  await page.getByRole("button",{name:"Ouvrir Cuisine ouverte",exact:true}).click();
  const dialog=page.getByRole("dialog");await expect(dialog).toBeVisible();await expect(dialog.getByRole("link",{name:"Voir la publication"})).toHaveAttribute("href",/DgLFp6kESG0\/\?img_index=2/);expect((await dialog.boundingBox())!.height).toBeLessThanOrEqual(375);
  await page.keyboard.press("Escape");await page.getByRole("button",{name:"Mentions légales",exact:true}).click();await expect(dialog.getByRole("heading")).toHaveText("Mentions Légales");await page.keyboard.press("Escape");await expect(dialog).toHaveCount(0);
});

test("Les contacts sans numéro proposent le bon canal", async ({ page }) => {
  await page.goto("/");const bar=page.locator(".studio-contact-bar");
  const phone=bar.locator(".contact-actions a").nth(0);const wa=bar.locator(".contact-actions a").nth(2);
  if(STUDIO.phone) await expect(phone).toHaveAttribute("href",`tel:${STUDIO.phone}`);
  else { await phone.click();await expect(page.locator(".calendar-fineprint")).toContainText("Rappel téléphonique"); }
  if(STUDIO.whatsapp) await expect(wa).toHaveAttribute("href",/^https:\/\/wa.me\/\d+/);
  else { await wa.click();await expect(page.locator(".calendar-fineprint")).toContainText("WhatsApp"); }
});

test("Changement de mois, sélection d’heure et modification", async ({ page }) => {
  await page.goto("/#conseil");const b=page.locator("#conseil");await b.getByRole("button",{name:"Préférer une demande au studio"}).click();
  const month=b.locator(".month-controls strong");await expect(month).toBeVisible();const start=await month.textContent();
  await b.getByRole("button",{name:"Mois suivant",exact:true}).click();await expect(month).not.toHaveText(start!);
  await b.getByRole("button",{name:"Mois précédent",exact:true}).click();await expect(month).toHaveText(start!);
  await expect(b.getByRole("button",{name:"Continuer",exact:true})).toBeDisabled();
  await b.locator(".time-options button").first().click();await b.getByRole("button",{name:"Continuer",exact:true}).click();await expect(b.getByLabel("Nom et prénom")).toBeFocused();
  await b.getByRole("button",{name:"Modifier la date et l’heure"}).click();await expect(month).toBeVisible();
});

test("Le formulaire propose une reprise après une indisponibilité réseau", async ({ page }) => {
  let fail=true;
  await page.route("**/api/consultations", route => { if(fail) return route.fulfill({status:503,contentType:"application/json",body:'{"error":"Indisponible"}'}); return route.continue(); });
  await page.goto("/#conseil");await page.getByRole("button",{name:"Préférer une demande au studio"}).click();await expect(page.locator("#conseil").getByRole("alert")).toBeVisible();fail=false;
  await page.locator("#conseil").getByRole("button",{name:"Réessayer"}).click();await expect(page.locator(".time-options button").first()).toBeVisible();
});

test("Demande WhatsApp mobile conservée en base et sans double créneau", async ({ page, request }) => {
  test.skip(process.env.E2E_WRITE_TESTS !== "1" || !!STUDIO.whatsapp);
  const email=`studio-qa-${randomUUID()}@example.invalid`;
  try {
    await page.setViewportSize({width:320,height:640});await page.goto("/");await page.locator(".studio-contact-bar").getByRole("link",{name:"Demander à être contacté sur WhatsApp"}).click();
    const b=page.locator("#conseil");await b.locator(".time-options button").first().click();await b.getByRole("button",{name:"Continuer",exact:true}).click();
    await b.getByLabel("Nom et prénom").fill("Test Studio");await b.getByLabel("Adresse e-mail").fill(email);await b.getByLabel("Votre numéro").fill("+33 6 00 00 00 00");await expect(b.getByLabel("Mode d’échange")).toHaveValue("WhatsApp");await b.getByRole("button",{name:"Envoyer ma demande",exact:true}).click();await expect(b.getByRole("status")).toContainText("Demande enregistrée");
    const [row]=await db.select().from(consultationRequests).where(eq(consultationRequests.email,email));expect(row.channel).toBe("WhatsApp");expect(row.status).toBe("à confirmer");
    const [date,time]=row.slot.split(" ");const again=await request.post("/api/consultations",{data:{name:"Test Studio",email,phone:"0600000000",date,time,channel:"WhatsApp"}});expect(again.status()).toBe(409);
    const response=await (await request.get("/api/consultations")).json();expect(JSON.stringify(response)).not.toContain(email);expect((response.days as AvailableDay[]).find(d => d.date === date)?.times).not.toContain(time);
  } finally { await db.delete(consultationRequests).where(eq(consultationRequests.email,email)); }
});

test("Les données invalides ne réservent pas de créneau", async ({ request }) => {
  const invalid=await request.post("/api/consultations",{data:{}});expect(invalid.status()).toBe(400);
  const past=await request.post("/api/consultations",{data:{name:"Test Studio",email:"test@example.invalid",phone:"0600000000",date:"2000-01-03",time:"09:30",channel:"Téléphone"}});expect(past.status()).toBe(409);
});

test("Contact et lettre du studio restent opérationnels", async ({ page }) => {
  test.skip(process.env.E2E_WRITE_TESTS !== "1"); const email=`studio-qa-${randomUUID()}@example.invalid`;
  try {
    await page.goto("/#tarifs");await page.getByRole("link",{name:"Demander un devis 3D"}).click();const f=page.locator("#contact form");
    await f.getByLabel(/Nom & Prénom/).fill("Test Studio");await f.getByLabel(/Adresse Email/).fill(email);await f.getByLabel(/Téléphone/).fill("0600000000");await f.getByLabel(/Votre projet & vos envies/).fill("Test du formulaire de contact du studio.");await expect(f.getByRole("button",{name:"Projection 3D",exact:true})).toHaveAttribute("aria-pressed","true");await f.getByRole("button",{name:"Envoyer ma demande",exact:true}).click();await expect(page.locator("#contact").getByRole("status")).toContainText("Merci pour votre message");
    const footer=page.locator("footer");await footer.getByLabel("Votre adresse email").fill(email);await footer.getByRole("button",{name:"S'inscrire à la lettre confidentielle"}).click();await expect(footer.getByRole("status")).toContainText("Merci");
  } finally { await db.delete(projectInquiries).where(eq(projectInquiries.email,email));await db.delete(newsletterSubscribers).where(eq(newsletterSubscribers.email,email)); }
});
