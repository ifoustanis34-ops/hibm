# Architecture et feuille de route backend

## Principe

Le frontend lit toutes ses données via `src/lib/repository.ts`.
- `API_URL` vide → contenus locaux (`src/content/*`).
- `API_URL` défini → appels à l'API Spring Boot (cache 5 min, étiquettes par ressource),
  avec repli automatique sur le contenu local en cas d'erreur.

Les types de `src/content/types.ts` **sont** le contrat JSON : le backend renvoie ces formes à l'identique.
Brancher le backend ne demande donc aucune modification des pages.

## API publique attendue (lecture seule, sans authentification)

| Méthode | Endpoint | Réponse |
|---|---|---|
| GET | `/api/public/poles` | `Pole[]` (avec `specialties`) |
| GET | `/api/public/articles` | `Article[]` |
| GET | `/api/public/fees` | `Fees` |
| GET | `/api/public/teachers` | `Person[]` |
| GET | `/api/public/key-figures` | `KeyFigure[]` |
| POST | `/api/public/contact` | 201 — corps : `{ name, email, phone, subject, message }` |
| POST | `/api/public/inscriptions` | 201 — corps : `InscriptionData` (`src/lib/inscription.ts`) + `reference`, `submittedAt` |

**Langues** : chaque requête GET reçoit `?lang=fr` ou `?lang=en`. L'API renvoie les textes dans la langue demandée
(mêmes identifiants et slugs dans les deux langues ; les slugs restent en français). Les POST contiennent un champ
`locale` (`fr` | `en`) ; les valeurs de liste (sexe, rythme, diplôme, objet) restent en français.

Images : champ `image`/`cover` = URL absolue Cloudinary/S3 (domaine à ajouter dans `next.config.ts` → `images.remotePatterns`).

## Backend cible

- Spring Boot 3, Java 21 (installé sur la machine), Spring Security, Spring Data JPA, PostgreSQL, Flyway.
- Médias : Cloudinary ou stockage compatible S3 (URL signées pour l'envoi depuis l'administration).
- Authentification de l'administration : sessions sécurisées ou JWT courte durée + refresh, mots de passe BCrypt,
  limitation des tentatives, journal d'audit des modifications.

### Rôles et permissions

| Rôle | Droits |
|---|---|
| `SUPER_ADMIN` | Tout, gestion des comptes et des rôles |
| `ADMIN` | Informations institutionnelles, coordonnées, formations, frais |
| `EDITEUR` | Actualités, événements, galerie photo |
| `SCOLARITE` | Formations, frais, conditions d'admission, pré-inscriptions reçues (suivi, export), messages de contact |

### Fonctions de l'administration

Informations institutionnelles · formations et spécialités · frais · actualités · photographies ·
profils enseignants · événements · coordonnées · lecture des messages de contact.

Après chaque publication, le backend appelle une route de revalidation Next.js (à ajouter : `POST /api/revalidate`
protégée par secret, qui exécute `revalidateTag(<ressource>, "max")`) pour mettre le site à jour sans rebuild.

## Ordre de réalisation conseillé

1. Intégrer la brochure et le logo dans `src/content` (aucun backend requis).
2. API publique en lecture + `POST /contact` (notification e-mail du secrétariat).
3. Administration (interface Next.js sous `/admin`, protégée, consommant l'API privée `/api/admin/*`).
4. Médias Cloudinary/S3, puis revalidation à la demande.
