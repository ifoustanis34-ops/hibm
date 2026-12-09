# Site institutionnel — Institut Universitaire HIBM

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Copiez `.env.example` en `.env.local` et renseignez au minimum `NEXT_PUBLIC_SITE_URL` (domaine définitif).

## ⚠️ Éléments à fournir par l'établissement

Le logo officiel (fourni dans `log/`) est intégré : `public/images/logo/logo.jpg`. Il est utilisé dans la
navigation, le pied de page et le favicon, et la palette du site en est extraite.
La brochure `Presentation_HIBM_2026_2027.docx` n'est **pas présente** : rien n'a été inventé, les emplacements
concernés affichent un espace réservé ou une mention « contenu à transmettre ».

| À fournir | Où le placer |
|---|---|
| Logo haute définition (SVG ou PNG ≥ 1000 px, fond transparent) — l'actuel fait 231 × 252 px | remplacer `public/images/logo/logo.jpg` par `logo.svg`/`logo.png` |
| Logo pour fond sombre (facultatif) | `public/images/logo/logo-blanc.png` |
| Icônes du site (onglet, Google, téléphones) | `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png` |
| Présentation, objectifs et débouchés de chaque spécialité (la liste des 52 spécialités est intégrée) | `src/content/poles.ts` |
| Frais de scolarité Licence et Master (seule la grille BTS / HND est publiée) | `src/content/fees.ts` |
| Historique, vision, mission, valeurs, objectifs, message et nom du Promoteur | `src/content/site.ts` → `institution` |
| Coordonnées GPS exactes du campus (active la carte Google Maps) | `src/content/site.ts` → `address.coordinates` |
| Enseignants | `src/content/media.ts` → `teachers` |
| Chiffres (étudiants, enseignants, partenaires) | `src/content/site.ts` → `keyFigures` (`null` = masqué) |
| Numéro WhatsApp à confirmer | `src/content/site.ts` → `whatsapp` |

Dès qu'une spécialité est ajoutée, sa fiche détaillée (`/formations/<pôle>/<spécialité>`), la recherche,
les filtres par cycle, le compteur « Spécialités » et le sitemap se mettent à jour automatiquement.

## Photographies

Chaque emplacement attend un fichier au nom précis (sans modifier le code) :
déposez par ex. `public/images/campus/hero.jpg` et la photo remplace l'espace réservé.
Formats acceptés : `.avif .webp .jpg .jpeg .png`. En développement, chaque espace réservé affiche le chemin attendu.
Après dépôt, relancez `npm run build` en production (les pages sont générées statiquement).

Dossiers : `campus/`, `enseignants/`, `etudiants/`, `direction/`, `evenements/`, `formations/`, `partenaires/`, `actualites/`.
Liste complète des emplacements : `src/content/media.ts`, `src/content/poles.ts` (`image`), `src/content/site.ts`.

**Règle :** uniquement de vraies photographies de HIBM — jamais d'images générées par IA présentées comme
les étudiants, enseignants ou locaux de l'Institut. Logos des universités/partenaires : fichiers officiels uniquement.

Recommandé : photos ≥ 2000 px de large pour le Hero, ≥ 1200 px ailleurs ; Next.js génère AVIF/WebP aux bonnes tailles.

## Identité visuelle

Palette extraite du logo : bleu marine `#00306c` (fonds : `#03214a`), orange doré `#e58a00`, bleu ciel `#90cce4`.
L'orange sert aux aplats avec texte bleu marine (contraste) ; une teinte assombrie (`#a35d00`) est utilisée pour le
texte orange sur fond clair. Tout se règle via les variables `--brand-*` de `src/app/globals.css`.
Devise du logo reprise comme valeurs : Innovation · Intégrité · Succès. Typographies : EB Garamond (titres) + Manrope (textes).

## Structure

```
src/
  proxy.ts             routage bilingue (français sans préfixe, anglais sous /en)
  i18n/                langues, dictionnaires d'interface (fr.ts, en.ts), utilitaires serveur/client
  app/
    [lang]/            pages (accueil, institut, formations, admissions, vie-universitaire, actualites, contact), une seule fois pour les deux langues
    api/contact/       réception du formulaire (validation, anti-robots, limitation de débit)
    sitemap.ts robots.ts manifest.ts favicon.ico icon.png apple-icon.png
  components/
    layout/            Navbar, Footer, Logo, PageHero
    home/              Hero + sections de l'accueil
    sections/          blocs partagés (tutelles, CTA admissions, carte, galerie, formulaire…)
    ui/                primitives (Photo, Reveal, Counter, Gallery, Button…)
  content/             CONTENUS (source unique tant que le backend n'existe pas)
  lib/repository.ts    accès aux données : contenu local OU API Spring Boot si API_URL est défini
```

## Site bilingue (français / anglais)

- **Adresses** : français sans préfixe (`/formations`), anglais sous `/en` (`/en/formations`). `/fr/...` redirige vers
  l'adresse sans préfixe. Chaque page déclare son équivalent dans l'autre langue (hreflang) et figure deux fois dans le sitemap.
- **Sélecteur FR / EN** dans la barre de navigation (et dans le menu mobile) : changement instantané, sans rechargement,
  sur la même page. Le choix est mémorisé dans le navigateur (cookie `hibm-lang` + localStorage) : à la visite suivante,
  le visiteur retrouve sa langue. Sans choix préalable, la langue du navigateur est utilisée.
- **Où modifier les textes** :
  - textes d'interface (menus, boutons, titres, formulaires, messages d'erreur) : `src/i18n/dictionaries/fr.ts` et `en.ts`
    (mêmes clés ; une clé manquante en anglais fait échouer la compilation) ;
  - contenus officiels (pôles, spécialités, cycles, frais, pièces à fournir, actualités…) : source française dans
    `src/content/*.ts`, traduction anglaise dans `src/content/en.ts`, indexée par identifiant (slug, id). Toute
    spécialité, ligne de frais ou pièce sans traduction fait échouer le build : rien ne peut être oublié en anglais.
- Les noms officiels (arrêtés, Capacité en Droit, BTS / HND, Collège M.C.D.…), téléphones, e-mail et montants FCFA ne
  sont pas traduits. Les montants s'affichent `25 000 FCFA` en français et `25,000 FCFA` en anglais.
- Les fiches de pré-inscription et de contact sont transmises au secrétariat avec des valeurs en français (sexe, rythme,
  diplôme, objet), quelle que soit la langue du formulaire ; le champ `locale` indique la langue du candidat.

## WhatsApp

Un bouton WhatsApp flottant est présent sur toutes les pages (message prérempli selon la page).
Numéro : `whatsapp` dans `src/content/site.ts`.

## Contenus de la brochure 2026-2027

Pôles et spécialités, cycles (admission, durée) : `src/content/poles.ts`. Frais (inscription 25 000 FCFA, grille BTS / HND) :
`src/content/fees.ts`. Règles d'admission et pièces à fournir : `src/content/admissions.ts`.

## Pré-inscription en ligne

Selon la brochure, la fiche d'inscription officielle est à retirer au secrétariat du campus. La page
`/admissions/inscription` est donc une **pré-inscription** : formulaire en 4 étapes (identité, coordonnées, parcours,
cycle + trois spécialités par ordre de préférence), brouillon conservé sur l'appareil, validation côté navigateur et
serveur, numéro de dossier.
Sans backend : le candidat envoie la fiche déjà rédigée par WhatsApp ou e-mail et l'imprime / l'enregistre en PDF.
Avec `API_URL` : la fiche est transmise à `POST /api/public/inscriptions`.
L'inscription se fait au secrétariat (fiche officielle, pièces, frais). Champs à aligner sur la fiche officielle : `src/lib/inscription.ts`.

## Formulaire de contact

Sans backend, le formulaire valide la demande puis propose de l'envoyer, déjà rédigée, par e-mail ou WhatsApp.
Avec `API_URL`, il la transmet à `POST /api/public/contact` (voir `docs/ARCHITECTURE.md`).

## SEO

Métadonnées par page, Open Graph, `sitemap.xml`, `robots.txt`, données structurées (CollegeOrUniversity, WebSite,
BreadcrumbList, NewsArticle, Course), URL propres, versions française et anglaise liées (hreflang).
Guide complet (règles à respecter, Search Console, Google Business Profile, liens entrants) : `docs/SEO.md`.

Production derrière Nginx : `src/proxy.ts` réécrit les adresses françaises vers le serveur Next local
(`127.0.0.1:<port>`, ou `INTERNAL_ORIGIN` s'il est défini) et redirige `/fr/...` vers l'adresse sans préfixe.

## Backend et administration

Voir `docs/ARCHITECTURE.md` : API Spring Boot, rôles, et branchement sans modification des pages.
