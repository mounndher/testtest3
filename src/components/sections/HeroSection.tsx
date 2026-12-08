import Image from "next/image";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { AtelierSeal } from "@/components/ui/StudioBrand";
import { ContactActions } from "@/components/ui/ContactActions";
import { InstagramIcon } from "@/components/ui/BrandIcons";

export function HeroSection() {
  return <>
    <section id="accueil" className="studio-hero" aria-labelledby="intro-heading">
      <div className="studio-shell hero-grid">
        <div className="hero-intro">
          <p className="eyebrow lined-label">Studio de décoration d’intérieur</p>
          <h1 id="intro-heading" className="hero-heading"><span>Sublimer vos espaces</span>{" "}<span>avec justesse,</span>{" "}<em>lumière et émotion.</em></h1>
          <p className="hero-lead">Décoration sur mesure, conception d’espace et projection 3D. Un regard singulier pour un intérieur qui vous ressemble.</p>
          <div className="hero-links"><a className="studio-button" href="#realisations">Découvrir les projets <ArrowUpRight aria-hidden="true"/></a><a className="studio-text-link" href="#prestations">Les prestations <ArrowRight aria-hidden="true"/></a></div>
          <p className="hero-location"><MapPin aria-hidden="true"/><span>Pays Basque</span><i aria-hidden="true"/><span>Chez vous & à distance</span></p>
        </div>
        <div className="hero-media">
          <a href="https://www.instagram.com/p/DgLFp6kESG0/?img_index=2" target="_blank" rel="noopener noreferrer" className="hero-plate" aria-label="Nuances d’olive : voir le carrousel original sur Instagram (nouvel onglet)">
            <Image src="/images/instagram/cuisine-olive.webp" alt="Cuisine aux façades olive, îlot de marbre et verrière rose, sélection du journal @eloisebinterior" fill priority sizes="(max-width: 760px) 94vw, 54vw" className="hero-photograph"/>
            <div className="hero-photo-shade"/>
            <span className="photo-handle"><InstagramIcon className="size-3.5"/> @eloisebinterior</span>
            <div className="plate-caption"><div><span className="plate-kicker">N° 01 <b/> Carnet d’intérieur</span><p>Nuances d’olive</p></div><span className="plate-arrow"><ArrowUpRight aria-hidden="true"/></span></div>
          </a>
          <AtelierSeal />
        </div>
      </div>
    </section>
    <aside className="studio-contact-bar" aria-label="Contacts directs">
      <div className="studio-shell contact-bar-inner">
        <div className="contact-invitation"><Image src="/images/instagram/portrait.jpg" alt="" width={50} height={50} className="contact-portrait"/><div><span className="eyebrow">Un contact direct</span><p>Échangeons sur votre projet.</p></div></div>
        <span aria-hidden="true" className="contact-rule"/>
        <ContactActions />
      </div>
    </aside>
  </>;
}
