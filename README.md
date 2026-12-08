# Éloïse Bergerou Décoration

Site éditorial français réalisé avec Next.js App Router, TypeScript et PostgreSQL / Drizzle.

## Une vitrine statique, des formulaires actifs

La route `/` est générée au build (`force-static`). Le premier visuel, les textes et les cartes du portfolio sont dans le HTML initial, sans diaporama ni apparition conditionnée au défilement. Les filtres, dialogues et formulaires sont interactifs après hydratation. Les polices et les images sont locales. Les recadrages éditoriaux viennent des publications Instagram conservées dans `public/images/instagram/` ; les fiches renvoient aux publications originales.

Le serveur Next.js reste nécessaire pour les API et l’optimisation des images : il ne s’agit pas d’un export sur un hébergement HTML sans serveur.

## Mise en service des contacts

Les valeurs publiques optionnelles sont décrites dans `.env.example`. Les renseigner dans l’environnement de déploiement, puis reconstruire le site. Ne pas mettre de jeton ou de secret dans une variable `NEXT_PUBLIC_*`.

- `NEXT_PUBLIC_STUDIO_PHONE` : véritable numéro professionnel au format international. Active le lien `tel:`. À défaut, le bouton ouvre une demande de rappel au studio.
- `NEXT_PUBLIC_STUDIO_WHATSAPP` : numéro WhatsApp professionnel au même format. Active le lien de conversation `wa.me`. À défaut, le visiteur peut demander à être contacté sur WhatsApp.
- `NEXT_PUBLIC_STUDIO_EMAIL` : adresse destinataire pour ouvrir un brouillon dans Gmail ou la messagerie habituelle. Par défaut : l’adresse déjà utilisée sur le site.
- `NEXT_PUBLIC_CAL_URL` : surcharge optionnelle de l’URL publique Cal.com. Par défaut, le site utilise le lien fourni par le studio : `https://cal.com/eloise-bergerou/30min?overlayCalendar=true`. Aucune clé API ni connexion au compte du studio n’est nécessaire. Le composant React officiel `@calcom/embed-react` affiche l’événement en conservant `overlayCalendar=true`. Le calendrier externe ne charge ses ressources qu’après un clic sur « Afficher le calendrier » ; « Ouvrir Cal.com » reste disponible même sans JavaScript.

## Demander conseil

Le parcours principal affiche l’agenda réel de 30 minutes sur Cal.com : disponibilités, choix du fuseau horaire, coordonnées et confirmation sont gérés par Cal.com. Le site ne crée pas de copie de ces réservations dans PostgreSQL.

En alternative, « Préférer une demande au studio » (et les demandes de rappel) ouvre un agenda local qui permet de proposer une date et une heure, de choisir téléphone, WhatsApp ou visio, puis d’enregistrer ses coordonnées. Les créneaux proposés sont des jours ouvrés sur les 60 prochains jours calendaires, à partir du lendemain, en heure de Paris. Ce calendrier ne prétend pas être synchronisé avec l’agenda personnel d’Éloïse.

`GET /api/consultations` ne renvoie que les dates et heures encore proposées. `POST /api/consultations` valide les champs, la date et l’horaire, puis enregistre une demande à confirmer. Une contrainte unique sur le créneau évite les doubles demandes simultanées. Aucun nom, e-mail, téléphone ou message n’est exposé par l’API de disponibilités. La confirmation est manuelle : aucune invitation ni notification e-mail/WhatsApp n’est envoyée par cette voie. Les réservations faites dans le widget sont gérées séparément par Cal.com.

## Base de données et validation

Après le bootstrap du service PostgreSQL et l’installation des dépendances, appliquer `npx drizzle-kit push`. Les tables sont `project_inquiries`, `newsletter_subscribers` et `consultation_requests`.

Validation : `npx next typegen`, `npm exec tsc -- --noEmit --pretty false`, puis `npm run build`. Le point de contrôle `/api/health` vérifie PostgreSQL. Les tests qui écrivent en base sont optionnels : `E2E_WRITE_TESTS=1 npx playwright test` les active sur l’instance locale de test. Le nettoyage cible uniquement les adresses de test uniques générées pour chaque scénario. Les tests Playwright s’exécutent contre la prévisualisation en cours sur localhost:3000 avec `npx playwright test` (installer au préalable le navigateur Chromium et ses dépendances système).
