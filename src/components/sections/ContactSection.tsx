"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import {
  LOCALISATION_OPTIONS,
  PRESTATION_TYPES,
  projectInquirySchema,
  type ProjectInquiryInput,
} from "@/lib/validations";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";
import { STUDIO } from "@/lib/studio";
import { INSTAGRAM_MEDIA } from "@/data/instagram";
import { ContactActions } from "@/components/ui/ContactActions";

interface ContactSectionProps {
  selectedPrestation?: ProjectInquiryInput["prestationType"];
}

const INSTAGRAM_PREVIEW = ["mustard-kitchen", "vienna", "color-lily", "flop-02", "flop-09", "flop-10"].map(id => INSTAGRAM_MEDIA.find(item => item.id === id)!);

export function ContactSection({ selectedPrestation }: ContactSectionProps) {
  const [submitStatus, setSubmitStatus] = useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectInquiryInput>({
    resolver: zodResolver(projectInquirySchema),
    defaultValues: {
      nomPrenom: "",
      email: "",
      telephone: "",
      prestationType: selectedPrestation ?? "Projection 3D",
      localisation: "Pays Basque — sur place",
      surfaceApprox: "",
      message: "",
    },
  });

  useEffect(() => {
    if (selectedPrestation) {
      setValue("prestationType", selectedPrestation, { shouldValidate: true });
    }
  }, [selectedPrestation, setValue]);

  const currentPrestation = watch("prestationType");
  const currentLocalisation = watch("localisation");

  const onSubmit = async (values: ProjectInquiryInput) => {
    setSubmitStatus({ type: "idle" });
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        setSubmitStatus({
          type: "error",
          message:
            data.error ||
            "Une erreur est survenue. Merci de vérifier vos informations.",
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        message:
          data.message ||
          "Merci pour votre confiance. Éloïse vous répondra sous 48 heures ouvrées.",
      });
      reset({
        nomPrenom: "",
        email: "",
        telephone: "",
        prestationType: values.prestationType,
        localisation: values.localisation,
        surfaceApprox: "",
        message: "",
      });
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          `Connexion impossible. Vous pouvez nous écrire directement à ${STUDIO.email}.`,
      });
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F3EFEA]/75 pt-20 pb-20 sm:pt-28 sm:pb-28 lg:pt-32"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Two-Column Contact Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Studio Info, Collaboration Flow & Pays Basque Map */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B69B74]">
                Contact &amp; Demande de Projet
              </p>
              <h2
                id="contact-heading"
                className="mt-4 font-serif text-4xl font-light leading-[1.12] tracking-[-0.02em] text-[#22201E] sm:text-5xl"
              >
                Parlons de votre{" "}
                <span className="italic">futur intérieur</span>
              </h2>
              <p className="mt-5 text-[15px] font-light leading-[1.8] text-[#6E685F]">
                Décrivez votre lieu, vos envies et votre calendrier via ce
                formulaire ou par courriel direct. Chaque demande reçoit une
                réponse personnelle et attentive.
              </p>

              <div className="mt-5"><ContactActions /></div>

              {/* Direct Coordinates */}
              <div className="mt-8 space-y-4 rounded-3xl border border-[#E8E2D9] bg-[#FFFFFF] p-6 shadow-luxury">
                <a
                  href={`mailto:${STUDIO.email}`}
                  className="group flex items-center justify-between border-b border-[#E8E2D9]/80 pb-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F5] text-[#B69B74]">
                      <Mail className="h-4 w-4" strokeWidth={1.25} />
                    </span>
                    <div>
                      <span className="block text-[10.5px] uppercase tracking-[0.18em] text-[#6E685F]">
                        Email direct
                      </span>
                      <span className="text-[14.5px] font-medium text-[#22201E] transition-colors group-hover:text-[#B69B74]">
                        {STUDIO.email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#6E685F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.25}
                  />
                </a>

                <div className="flex items-center gap-3.5 border-b border-[#E8E2D9]/80 pb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F5] text-[#B69B74]">
                    <Clock className="h-4 w-4" strokeWidth={1.25} />
                  </span>
                  <div>
                    <span className="block text-[10.5px] uppercase tracking-[0.18em] text-[#6E685F]">
                      Horaires &amp; Réponse
                    </span>
                    <span className="text-[13.5px] font-light text-[#22201E]">
                      Lundi – Vendredi · 9h00 – 19h00 · Réponse sous 48h
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F5] text-[#B69B74]">
                    <Globe className="h-4 w-4" strokeWidth={1.25} />
                  </span>
                  <div>
                    <span className="block text-[10.5px] uppercase tracking-[0.18em] text-[#6E685F]">
                      Rayon d&apos;intervention
                    </span>
                    <span className="text-[13.5px] font-light text-[#22201E]">
                      Pays Basque (sur place) &amp; Toute France (à distance)
                    </span>
                  </div>
                </div>
              </div>

              {/* Minimalist Architectural Pays Basque Service Map */}
              <div className="mt-6 overflow-hidden rounded-3xl border border-[#E8E2D9] bg-[#FFFFFF] p-6 shadow-luxury">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#B69B74]">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.25} />
                    Territoire Côte Basque
                  </span>
                  <span className="rounded-full bg-[#F3EFEA] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#22201E]">
                    + Visio France
                  </span>
                </div>

                <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#E8E2D9]/80 bg-[#FAF8F5]">
                  <svg
                    viewBox="0 0 420 220"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-full w-full"
                    role="img"
                    aria-label="Carte stylisée de la zone d'intervention au Pays Basque : Bayonne, Anglet, Biarritz, Guéthary et Saint-Jean-de-Luz"
                  >
                    {/* Ocean subtle wash */}
                    <path
                      d="M0 0H185C168 48 152 88 135 128C118 168 96 196 82 220H0V0Z"
                      fill="#F3EFEA"
                    />
                    {/* Coastline curve */}
                    <path
                      d="M185 0C168 48 152 88 135 128C118 168 96 196 82 220"
                      stroke="#D8CBB8"
                      strokeWidth="1.5"
                    />
                    {/* Fine topographic arcs */}
                    <path
                      d="M235 0C220 65 200 135 165 220"
                      stroke="#E8E2D9"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <path
                      d="M310 0C295 80 265 150 230 220"
                      stroke="#E8E2D9"
                      strokeWidth="1"
                    />

                    {/* Bayonne */}
                    <circle cx="222" cy="54" r="4" fill="#B69B74" />
                    <text
                      x="234"
                      y="58"
                      fill="#22201E"
                      fontSize="11"
                      fontFamily="sans-serif"
                      letterSpacing="0.08em"
                    >
                      BAYONNE
                    </text>

                    {/* Anglet */}
                    <circle cx="178" cy="74" r="3.5" fill="#B69B74" />
                    <text
                      x="188"
                      y="78"
                      fill="#6E685F"
                      fontSize="10"
                      fontFamily="sans-serif"
                      letterSpacing="0.06em"
                    >
                      ANGLET
                    </text>

                    {/* Biarritz (Primary Hub) */}
                    <circle
                      cx="154"
                      cy="96"
                      r="9"
                      fill="#B69B74"
                      fillOpacity="0.22"
                    />
                    <circle cx="154" cy="96" r="4.5" fill="#22201E" />
                    <text
                      x="167"
                      y="100"
                      fill="#22201E"
                      fontSize="12"
                      fontWeight="500"
                      fontFamily="sans-serif"
                      letterSpacing="0.1em"
                    >
                      BIARRITZ
                    </text>

                    {/* Guéthary */}
                    <circle cx="132" cy="138" r="3.5" fill="#B69B74" />
                    <text
                      x="144"
                      y="142"
                      fill="#6E685F"
                      fontSize="10"
                      fontFamily="sans-serif"
                      letterSpacing="0.06em"
                    >
                      GUÉTHARY
                    </text>

                    {/* Saint-Jean-de-Luz */}
                    <circle cx="110" cy="176" r="4" fill="#B69B74" />
                    <text
                      x="122"
                      y="180"
                      fill="#22201E"
                      fontSize="11"
                      fontFamily="sans-serif"
                      letterSpacing="0.08em"
                    >
                      SAINT-JEAN-DE-LUZ
                    </text>

                    {/* Ocean label */}
                    <text
                      x="24"
                      y="196"
                      fill="#B69B74"
                      fontSize="9.5"
                      fontFamily="serif"
                      fontStyle="italic"
                      letterSpacing="0.18em"
                    >
                      OCÉAN ATLANTIQUE
                    </text>
                  </svg>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Column: Interactive Project Inquiry Form */}
          <div className="lg:col-span-7">
            <EditorialReveal
              delay={0.1}
              className="rounded-3xl border border-[#E8E2D9] bg-[#FFFFFF] p-7 sm:p-10 lg:p-12 shadow-luxury"
            >
              {submitStatus.type === "success" ? (
                <div role="status" className="flex flex-col items-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EFEA] text-[#B69B74]">
                    <CheckCircle2 className="h-8 w-8" strokeWidth={1.25} />
                  </div>
                  <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.22em] text-[#B69B74]">
                    Demande enregistrée
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-light text-[#22201E] sm:text-4xl">
                    Merci pour votre message
                  </h3>
                  <p className="mt-4 max-w-md text-[15px] font-light leading-[1.75] text-[#6E685F]">
                    {submitStatus.message}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitStatus({ type: "idle" })}
                    className="mt-8 rounded-full border border-[#22201E]/25 px-7 py-3 text-[12.5px] font-medium tracking-[0.06em] text-[#22201E] transition-colors hover:border-[#B69B74] hover:bg-[#FAF8F5] cursor-pointer"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-6"
                >
                  <div className="border-b border-[#E8E2D9] pb-5">
                    <h3 className="font-serif text-3xl font-light text-[#22201E]">
                      Confier votre projet
                    </h3>
                    <p className="mt-1 text-xs font-light text-[#6E685F]">
                      Renseignez quelques détails pour préparer notre premier
                      échange.
                    </p>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="nomPrenom"
                        className="block text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#22201E]"
                      >
                        Nom &amp; Prénom *
                      </label>
                      <input
                        id="nomPrenom"
                        autoComplete="name" required maxLength={120}
                        aria-invalid={!!errors.nomPrenom} aria-describedby={errors.nomPrenom ? "err-nomPrenom" : undefined}
                        type="text"
                        placeholder="Ex. Camille Etcheverry"
                        {...register("nomPrenom")}
                        className={cn(
                          "mt-2 w-full rounded-2xl border bg-[#FAF8F5]/70 px-4 py-3.5 text-sm text-[#22201E] placeholder:text-[#6E685F]/60 transition-colors focus:border-[#B69B74] focus:bg-[#FFFFFF] focus:outline-none",
                          errors.nomPrenom
                            ? "border-red-400"
                            : "border-[#E8E2D9]"
                        )}
                      />
                      {errors.nomPrenom && (
                        <p id="err-nomPrenom" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.nomPrenom.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#22201E]"
                      >
                        Adresse Email *
                      </label>
                      <input
                        id="email"
                        autoComplete="email" required maxLength={254}
                        aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined}
                        type="email"
                        placeholder="camille@exemple.fr"
                        {...register("email")}
                        className={cn(
                          "mt-2 w-full rounded-2xl border bg-[#FAF8F5]/70 px-4 py-3.5 text-sm text-[#22201E] placeholder:text-[#6E685F]/60 transition-colors focus:border-[#B69B74] focus:bg-[#FFFFFF] focus:outline-none",
                          errors.email ? "border-red-400" : "border-[#E8E2D9]"
                        )}
                      />
                      {errors.email && (
                        <p id="err-email" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Telephone & Surface */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="telephone"
                        className="block text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#22201E]"
                      >
                        Téléphone *
                      </label>
                      <input
                        id="telephone"
                        autoComplete="tel" required maxLength={30}
                        aria-invalid={!!errors.telephone} aria-describedby={errors.telephone ? "err-telephone" : undefined}
                        type="tel"
                        placeholder="06 00 00 00 00"
                        {...register("telephone")}
                        className={cn(
                          "mt-2 w-full rounded-2xl border bg-[#FAF8F5]/70 px-4 py-3.5 text-sm text-[#22201E] placeholder:text-[#6E685F]/60 transition-colors focus:border-[#B69B74] focus:bg-[#FFFFFF] focus:outline-none",
                          errors.telephone
                            ? "border-red-400"
                            : "border-[#E8E2D9]"
                        )}
                      />
                      {errors.telephone && (
                        <p id="err-telephone" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.telephone.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="surfaceApprox"
                        className="block text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#22201E]"
                      >
                        Surface approximative
                      </label>
                      <input
                        id="surfaceApprox" maxLength={60}
                        type="text"
                        placeholder="Ex. 95 m² ou Salon + Cuisine"
                        {...register("surfaceApprox")}
                        className="mt-2 w-full rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5]/70 px-4 py-3.5 text-sm text-[#22201E] placeholder:text-[#6E685F]/60 transition-colors focus:border-[#B69B74] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Prestation Type Pills */}
                  <div>
                    <span className="block text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#22201E]">
                      Type de prestation *
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {PRESTATION_TYPES.map((type) => {
                        const selected = currentPrestation === type;
                        return (
                          <button
                            key={type}
                            aria-pressed={selected}
                            type="button"
                            onClick={() =>
                              setValue("prestationType", type, {
                                shouldValidate: true,
                              })
                            }
                            className={cn(
                              "rounded-full border px-3.5 py-2.5 text-xs font-medium transition-all duration-300 cursor-pointer",
                              selected
                                ? "border-[#22201E] bg-[#22201E] text-[#FAF8F5]"
                                : "border-[#E8E2D9] bg-[#FAF8F5]/60 text-[#6E685F] hover:border-[#B69B74] hover:text-[#22201E]"
                            )}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                    {errors.prestationType && (
                      <p className="mt-1.5 text-xs text-red-700">
                        {errors.prestationType.message}
                      </p>
                    )}
                  </div>

                  {/* Localisation Pills */}
                  <div>
                    <span className="block text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#22201E]">
                      Localisation du projet *
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {LOCALISATION_OPTIONS.map((loc) => {
                        const selected = currentLocalisation === loc;
                        return (
                          <button
                            key={loc}
                            aria-pressed={selected}
                            type="button"
                            onClick={() =>
                              setValue("localisation", loc, {
                                shouldValidate: true,
                              })
                            }
                            className={cn(
                              "rounded-2xl border px-4 py-3 text-left text-xs font-medium transition-all duration-300 cursor-pointer",
                              selected
                                ? "border-[#B69B74] bg-[#F3EFEA] text-[#22201E] shadow-sm"
                                : "border-[#E8E2D9] bg-[#FAF8F5]/60 text-[#6E685F] hover:border-[#B69B74]"
                            )}
                          >
                            {loc}
                          </button>
                        );
                      })}
                    </div>
                    {errors.localisation && (
                      <p className="mt-1.5 text-xs text-red-700">
                        {errors.localisation.message}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#22201E]"
                    >
                      Votre projet &amp; vos envies *
                    </label>
                    <textarea
                      id="message" required maxLength={2500} aria-invalid={!!errors.message} aria-describedby={errors.message ? "err-message" : undefined}
                      rows={4}
                      placeholder="Décrivez votre bien (maison, appartement, résidence secondaire...), les pièces concernées, votre ville et les délais envisagés..."
                      {...register("message")}
                      className={cn(
                        "mt-2 w-full rounded-2xl border bg-[#FAF8F5]/70 px-4 py-3.5 text-sm text-[#22201E] placeholder:text-[#6E685F]/60 transition-colors focus:border-[#B69B74] focus:bg-[#FFFFFF] focus:outline-none resize-none",
                        errors.message ? "border-red-400" : "border-[#E8E2D9]"
                      )}
                    />
                    {errors.message && (
                      <p id="err-message" role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {submitStatus.type === "error" && (
                    <div role="alert" className="rounded-2xl border border-red-200 bg-red-50/70 px-4 py-3 text-xs text-red-800">
                      {submitStatus.message}
                    </div>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="text-[11.5px] font-light text-[#6E685F]">
                      Vos coordonnées restent strictement confidentielles.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#22201E] px-8 py-3.5 text-[13px] font-medium tracking-[0.06em] text-[#FAF8F5] shadow-[0_14px_28px_-10px_rgba(34,32,30,0.3)] transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#3A3531] disabled:opacity-60 sm:w-auto cursor-pointer"
                    >
                      {isSubmitting ? (
                        "Envoi en cours..."
                      ) : (
                        <>
                          Envoyer ma demande
                          <Send className="h-3.5 w-3.5" strokeWidth={1.25} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </EditorialReveal>
          </div>
        </div>

        {/* Instagram Feed Preview / Direct Link Strip (@eloisebinterior) */}
        <EditorialReveal delay={0.15} className="mt-20 sm:mt-24">
          <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E8E2D9] pt-12 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B69B74]">
                Journal Visuel · Instagram
              </p>
              <h3 className="mt-2 font-serif text-3xl font-light text-[#22201E]">
                Suivre l&apos;atelier{" "}
                <span className="italic">@eloisebinterior</span>
              </h3>
            </div>
            <a
              href="https://www.instagram.com/eloisebinterior/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#E8E2D9] bg-[#FFFFFF] px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#22201E] transition-colors hover:border-[#B69B74]"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[#B69B74]" />
              Rejoindre @eloisebinterior
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
            </a>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {INSTAGRAM_PREVIEW.map((item) => (
              <a
                key={item.src}
                href={item.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-2xl border border-[#E8E2D9] bg-[#FAF8F5]"
                aria-label={item.alt}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#22201E]/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <InstagramIcon className="h-5 w-5 text-[#FAF8F5]" />
                </div>
              </a>
            ))}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
