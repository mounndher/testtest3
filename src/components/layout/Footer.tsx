"use client";

import { useState } from "react";
import { STUDIO } from "@/lib/studio";
import { StudioDialog } from "@/components/ui/StudioDialog";
import { ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { MonogramMark } from "@/components/layout/Navbar";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { newsletterSchema } from "@/lib/validations";

const FOOTER_NAV = [
  { label: "Accueil", href: "#accueil" },
  { label: "Prestations", href: "#prestations" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Approche", href: "#approche" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Demander conseil", href: "#conseil" },
  { label: "Instagram", href: "#instagram" },
  { label: "Contact", href: "#contact" },
];

const SERVICE_ZONES = [
  "Biarritz",
  "Anglet",
  "Bayonne",
  "Saint-Jean-de-Luz",
  "Guéthary & Bidart",
  "À distance partout en France",
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [newsletterState, setNewsletterState] = useState<{
    status: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({ status: "idle" });
  const [legalModal, setLegalModal] = useState<"mentions" | "privacy" | null>(
    null
  );

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setNewsletterState({
        status: "error",
        message: "Veuillez saisir une adresse email valide.",
      });
      return;
    }

    setNewsletterState({ status: "loading" });
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: parsed.data.email }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setNewsletterState({
          status: "error",
          message: data.error || "Inscription impossible pour le moment.",
        });
        return;
      }
      setNewsletterState({
        status: "success",
        message: data.message,
      });
      setEmail("");
    } catch {
      setNewsletterState({
        status: "error",
        message: "Erreur réseau. Merci de réessayer.",
      });
    }
  };

  return (
    <footer className="border-t border-[#E8E2D9] bg-[#FAF8F5] pt-20 pb-12 sm:pt-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Signature */}
          <div className="lg:col-span-4">
            <a
              href="#accueil"
              className="inline-flex items-center gap-3.5"
              aria-label="Éloïse Bergerou Décoration"
            >
              <MonogramMark className="h-9 w-9" />
              <div className="flex flex-col leading-none">
                <span className="font-serif text-lg font-medium tracking-[0.14em] text-[#22201E]">
                  ÉLOÏSE BERGEROU
                </span>
                <span className="mt-1 text-[9.5px] font-medium uppercase tracking-[0.24em] text-[#6E685F]">
                  Décoration d&apos;Intérieur
                </span>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-[14px] font-light leading-[1.8] text-[#6E685F]">
              Décoration • Conception • Projection 3D. Des intérieurs apaisés et
              lumineux dessinés sur-mesure au Pays Basque, chez vous et à
              distance.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="https://www.instagram.com/eloisebinterior/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E8E2D9] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#22201E] transition-colors hover:border-[#B69B74]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#B69B74]" />
                @eloisebinterior
                <ArrowUpRight className="h-3 w-3 opacity-60" strokeWidth={1.25} />
              </a>
              <a
                href={`mailto:${STUDIO.email}`}
                className="text-xs font-light text-[#6E685F] underline decoration-[#D8CBB8] underline-offset-4 transition-colors hover:text-[#22201E]"
              >
                {STUDIO.email}
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#B69B74]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[13.5px] font-light text-[#22201E]/80 transition-colors hover:text-[#B69B74]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Zones */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#B69B74]">
              Zones d&apos;intervention
            </h3>
            <ul className="mt-5 space-y-2.5 text-[13.5px] font-light text-[#6E685F]">
              {SERVICE_ZONES.map((zone) => (
                <li key={zone}>{zone}</li>
              ))}
            </ul>
          </div>

          {/* Column 4: Discreet Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#B69B74]">
              Lettre Confidentielle
            </h3>
            <p className="mt-4 text-[13.5px] font-light leading-[1.7] text-[#6E685F]">
              Inspirations architecturales, carnets matières et réalisations
              inédites, à rythme doux.
            </p>

            {newsletterState.status === "success" ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#E8E2D9] bg-[#F3EFEA] p-4 text-xs text-[#22201E]">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B69B74]"
                  strokeWidth={1.5}
                />
                <span role="status">{newsletterState.message}</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="mt-4">
                <div className="flex items-center overflow-hidden rounded-full border border-[#E8E2D9] bg-[#FFFFFF] p-1 transition-colors focus-within:border-[#B69B74]">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Votre adresse email
                  </label>
                  <input
                    id="footer-newsletter-email" required autoComplete="email" maxLength={254}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Votre adresse email"
                    className="w-full bg-transparent px-4 py-2 text-xs text-[#22201E] placeholder:text-[#6E685F]/70 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={newsletterState.status === "loading"}
                    aria-label="S'inscrire à la lettre confidentielle"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#22201E] text-[#FAF8F5] transition-colors hover:bg-[#3A3531] disabled:opacity-50 cursor-pointer"
                  >
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                  </button>
                </div>
                {newsletterState.status === "error" && (
                  <p className="mt-2 text-[11px] text-red-700">
                    {newsletterState.message}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#E8E2D9] pt-8 text-xs font-light text-[#6E685F] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Éloïse Bergerou Décoration · Tous
            droits réservés.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal("mentions")}
              className="transition-colors hover:text-[#22201E] cursor-pointer"
            >
              Mentions légales
            </button>
            <button
              type="button"
              onClick={() => setLegalModal("privacy")}
              className="transition-colors hover:text-[#22201E] cursor-pointer"
            >
              Politique de confidentialité
            </button>
          </div>
        </div>
      </div>

      <StudioDialog open={!!legalModal} onClose={() => setLegalModal(null)} titleId="legal-heading" className="legal-dialog">
            <div className="relative max-w-lg p-7 sm:p-9">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Fermer"
                className="absolute top-5 right-5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E8E2D9] bg-[#FFFFFF] text-[#22201E] cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.25} />
              </button>

              <p className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#B69B74]">
                Informations Réglementaires
              </p>
              <h4 id="legal-heading" className="mt-2 font-serif text-3xl font-light text-[#22201E]">
                {legalModal === "mentions"
                  ? "Mentions Légales"
                  : "Politique de Confidentialité"}
              </h4>

              {legalModal === "mentions" ? (
                <div className="mt-5 space-y-3 text-sm font-light leading-[1.75] text-[#6E685F]">
                  <p>
                    <strong className="font-medium text-[#22201E]">
                      Éditeur du site :
                    </strong>{" "}
                    Éloïse Bergerou Décoration — Studio d&apos;architecture et
                    de décoration d&apos;intérieur (@eloisebinterior).
                  </p>
                  <p>
                    <strong className="font-medium text-[#22201E]">
                      Zone d&apos;activité :
                    </strong>{" "}
                    Pays Basque (Biarritz, Bayonne, Saint-Jean-de-Luz, Anglet)
                    et prestations de conception &amp; modélisation 3D à
                    distance.
                  </p>
                  <p>
                    <strong className="font-medium text-[#22201E]">
                      Contact :
                    </strong>{" "}
                    {STUDIO.email}
                  </p>
                  <p>
                    L&apos;ensemble des photographies, visuels 3D et textes
                    présentés sur ce site sont protégés au titre de la propriété
                    intellectuelle.
                  </p>
                </div>
              ) : (
                <div className="mt-5 space-y-3 text-sm font-light leading-[1.75] text-[#6E685F]">
                  <p>
                    Les données recueillies via le formulaire de demande de
                    projet, la demande de rendez-vous ou la lettre confidentielle (nom, coordonnées,
                    détails de votre espace) sont uniquement utilisées pour
                    étudier votre projet et échanger avec vous.
                  </p>
                  <p>
                    Le calendrier externe Cal.com se charge uniquement à votre demande et traite les réservations dans l’agenda d’Éloïse. Si vous préférez une demande de rappel enregistrée sur ce site, celle-ci reste à confirmer par le studio et ne crée pas de réservation sur Cal.com.
                    Conformément au RGPD, vous pouvez demander l&apos;accès, la
                    rectification ou la suppression de vos données à tout moment
                    en écrivant à{" "}
                    <span className="text-[#22201E]">
                      {STUDIO.email}
                    </span>
                    .
                  </p>
                </div>
              )}
            </div>
      </StudioDialog>
    </footer>
  );
}
