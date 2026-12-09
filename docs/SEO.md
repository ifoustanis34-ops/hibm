# Référencement (SEO) — hibm-university.com

Guide de maintenance du référencement du site de l'Institut Universitaire HIBM.

## Ce qui est en place

| Élément | Où | Notes |
| --- | --- | --- |
| Titres et descriptions | `src/i18n/dictionaries/fr.ts` et `en.ts` (`metaTitle`, `metaDescription`, `meta.titleTemplate`) | Modèle « `%s \| HIBM Yaoundé` ». Les descriptions sont coupées à 158 caractères (`clipDescription`, `src/lib/seo.ts`). |
| Canonical + hreflang FR/EN + x-default | `pageMetadata()` dans `src/lib/seo.ts` | Français sans préfixe (`/formations`), anglais sous `/en`. |
| Image de partage (Open Graph / Twitter) | `pageMetadata()` | Par défaut : façade du campus (`/images/campus/batiment-principal.jpg`). |
| Données structurées | `src/lib/seo.ts`, pages spécialité et article | `CollegeOrUniversity` (sous-type d'`EducationalOrganization`) sur toutes les pages, `WebSite` sur l'accueil, `BreadcrumbList`, `Course` (spécialités), `NewsArticle` (actualités). |
| Sitemap | `src/app/sitemap.ts` → `/sitemap.xml` | Généré à partir du contenu : toute nouvelle spécialité ou actualité y apparaît automatiquement. |
| robots.txt | `src/app/robots.ts` | Tout est indexable sauf `/api/`. |
| Adresse unique par page | `src/proxy.ts` | `/fr/...` → redirection 308 vers l'adresse sans préfixe (chargements de page uniquement). |
| Vérification Search Console (balise meta) | variable `GOOGLE_SITE_VERIFICATION` | Facultatif si la vérification se fait par DNS (recommandé). |

## Règles à respecter lors d'une modification

- **Nouvelle page** : utiliser `pageMetadata({ locale, title, description, path })` dans `generateMetadata`, avec un titre et une description uniques dans les deux langues, et l'ajouter au tableau `pages` de `src/app/sitemap.ts` si elle n'est pas générée à partir du contenu.
- **Contenu modifié** : avancer la date `CONTENT_UPDATED` dans `src/app/sitemap.ts`.
- **Une seule balise H1 par page.** Sur l'accueil, le H1 contient le nom de l'établissement.
- **Images** : toujours un texte alternatif descriptif (lieu, activité), via `next/image` (AVIF/WebP et chargement différé automatiques).
- **Données structurées** : uniquement des informations visibles sur le site (pas de note, d'avis, de prix ou de date inventés).
- **Coordonnées** : le nom, l'adresse et les téléphones doivent être identiques sur le site et sur la fiche Google Business Profile.

## Google Search Console — à faire par l'établissement

1. Ouvrir https://search.google.com/search-console avec le compte Google de l'établissement.
2. Ajouter une propriété **Domaine** : `hibm-university.com`.
3. Google fournit un enregistrement **TXT** (`google-site-verification=…`) : l'ajouter dans la zone DNS du domaine chez LWS (type TXT, nom `@`), puis cliquer sur « Valider » (la propagation peut prendre quelques heures).
   - Variante : propriété « Préfixe d'URL » `https://hibm-university.com/` avec la méthode « Balise HTML » ; copier uniquement le code `content="…"` dans `GOOGLE_SITE_VERIFICATION=…` du fichier `.env.production` du serveur, puis reconstruire.
4. Menu **Sitemaps** : soumettre `https://hibm-university.com/sitemap.xml`.
5. **Inspection d'URL** : inspecter `https://hibm-university.com/` puis « Demander une indexation » ; faire de même pour `/en`, `/formations` et `/admissions`.
6. Suivre ensuite les rapports **Pages** (indexation) et **Performances** (requêtes « HIBM », « Institut Universitaire HIBM »…).

Faire de même dans **Bing Webmaster Tools** (https://www.bing.com/webmasters), qui peut importer la propriété depuis Search Console.

## Google Business Profile

- Ne pas créer de seconde fiche si une fiche HIBM existe : la revendiquer.
- Site web de la fiche : `https://hibm-university.com/`.
- Nom, adresse (Mendong, derrière le Camp SIC — Carrefour du Chef, juste derrière le Collège M.C.D., Yaoundé) et téléphone principal (+237 696 64 32 25) identiques à ceux du site.
- Catégorie : « Établissement d'enseignement supérieur » / « Université » ; ajouter des photos réelles du campus.
- Une fois le point GPS exact de la fiche confirmé, le renseigner dans `site.address.coordinates` (`src/content/site.ts`).

## Autorité du domaine (liens entrants)

Uniquement des liens réels et mérités, jamais achetés ni automatisés :

- **Tutelles et institutions** : demander un lien vers le site depuis les pages des établissements partenaires des universités de Yaoundé I, Yaoundé II, Buéa et Dschang, et depuis le MINESUP si une liste des IPES agréées est publiée.
- **Partenaires** : MCD S.A., Collège M.C.D., entreprises d'accueil des stagiaires.
- **Annuaires sérieux** : annuaires d'établissements d'enseignement supérieur au Cameroun, pages Jaunes / annuaires locaux, Google Business Profile, Bing Places.
- **Presse et médias** : articles sur la rentrée, les cérémonies, les partenariats (avec lien vers le site).
- **Réseaux sociaux officiels** : créer ou renseigner les pages Facebook, LinkedIn, Instagram ou YouTube avec le lien du site ; les ajouter ensuite dans `site.social` (`src/content/site.ts`) — elles apparaîtront dans le pied de page.
- **Publications régulières** : publier dans « Actualités » (rentrée, résultats, événements, travaux pratiques) avec des photos réelles.
