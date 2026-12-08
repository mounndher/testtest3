// Public business contact destinations only; no API keys are needed for the embed.
function internationalNumber(value?: string) {
  const number = value?.replace(/[\s().-]/g, "").replace(/^00/, "+");
  return number && /^\+[1-9]\d{7,14}$/.test(number) ? number : null;
}

const DEFAULT_CAL_URL = "https://cal.com/eloise-bergerou/30min?overlayCalendar=true";
function eventUrl(value?: string) {
  try {
    const url = new URL(value?.trim() || DEFAULT_CAL_URL);
    if (url.protocol !== "https:" || url.hostname !== "cal.com" || url.port || url.pathname.split("/").filter(Boolean).length < 2 || url.username || url.password) return DEFAULT_CAL_URL;
    return url.href;
  } catch { return DEFAULT_CAL_URL; }
}

export const STUDIO = {
  email: process.env.NEXT_PUBLIC_STUDIO_EMAIL || "bonjour@eloisebergerou.fr",
  phone: internationalNumber(process.env.NEXT_PUBLIC_STUDIO_PHONE),
  whatsapp: internationalNumber(process.env.NEXT_PUBLIC_STUDIO_WHATSAPP),
  calcom: eventUrl(process.env.NEXT_PUBLIC_CAL_URL),
  instagram: "https://www.instagram.com/eloisebinterior/",
};

export type ConsultationChannel = "Téléphone" | "WhatsApp" | "Visioconférence";
export const CHANNEL_EVENT = "studio:consultation-channel";
