# Graph Report - hibm  (2026-12-07)

## Corpus Check
- 77 files · ~2,631,775 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: .example 1, (none) 1, .css 1)

## Summary
- 393 nodes · 1466 edges · 14 communities (13 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f89c304c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Sections.tsx
- config.ts
- format
- [slug]/page.tsx
- package.json
- repository.ts
- compilerOptions
- Site institutionnel — Institut Universitaire HIBM
- Architecture et feuille de route backend
- InscriptionForm.tsx
- layout.tsx
- content/en.ts
- proxy.ts

## God Nodes (most connected - your core abstractions)
1. `getI18n()` - 67 edges
2. `getContent()` - 51 edges
3. `cn()` - 44 edges
4. `Reveal()` - 39 edges
5. `format()` - 35 edges
6. `next` - 34 edges
7. `pageMetadata()` - 27 edges
8. `lucide-react` - 24 edges
9. `useI18n()` - 24 edges
10. `resolveImage()` - 23 edges

## Surprising Connections (you probably didn't know these)
- `API publique attendue (lecture seule, sans authentification)` --references--> `InscriptionData`  [INFERRED]
  docs/ARCHITECTURE.md → src/lib/inscription.ts
- `API publique attendue (lecture seule, sans authentification)` --references--> `specialties()`  [INFERRED]
  docs/ARCHITECTURE.md → src/content/poles.ts
- `API publique attendue (lecture seule, sans authentification)` --references--> `Fees`  [INFERRED]
  docs/ARCHITECTURE.md → src/content/types.ts
- `generateStaticParams()` --calls--> `getArticles()`  [EXTRACTED]
  src/app/[lang]/actualites/[slug]/page.tsx → src/lib/repository.ts
- `generateMetadata()` --calls--> `getI18n()`  [EXTRACTED]
  src/app/[lang]/actualites/[slug]/page.tsx → src/i18n/server.ts

## Import Cycles
- None detected.

## Communities (14 total, 1 thin omitted)

### Community 25 - "Sections.tsx"
Cohesion: 0.18
Nodes (40): ActualitesPage(), generateMetadata(), InstitutPage(), NotFound(), generateMetadata(), HomePage(), generateMetadata(), VieUniversitairePage() (+32 more)

### Community 30 - "config.ts"
Cohesion: 0.11
Nodes (32): framer-motion, react, ContactPage(), generateMetadata(), ease, LanguageSwitcher(), remember(), ease (+24 more)

### Community 36 - "format"
Cohesion: 0.16
Nodes (30): generateMetadata(), InscriptionPage(), AdmissionsPage(), generateMetadata(), FormationsPage(), generateMetadata(), generateStaticParams(), PolePage() (+22 more)

### Community 42 - "[slug]/page.tsx"
Cohesion: 0.11
Nodes (29): nextConfig, lucide-react, next, generateMetadata(), ArticlePage(), dynamicParams, generateMetadata(), generateStaticParams() (+21 more)

### Community 43 - "package.json"
Cohesion: 0.05
Nodes (37): dependencies, framer-motion, lucide-react, next, react, react-dom, server-only, devDependencies (+29 more)

### Community 45 - "repository.ts"
Cohesion: 0.07
Nodes (39): API publique attendue (lecture seule, sans authentification), FormationsExplorer(), normalize(), admissions, articleCategories, articles, fees, buildEnglish() (+31 more)

### Community 55 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 76 - "Site institutionnel — Institut Universitaire HIBM"
Cohesion: 0.15
Nodes (12): Backend et administration, Contenus de la brochure 2026-2027, Formulaire de contact, Identité visuelle, Photographies, Pré-inscription en ligne, SEO, Site bilingue (français / anglais) (+4 more)

### Community 77 - "Architecture et feuille de route backend"
Cohesion: 0.29
Nodes (6): Architecture et feuille de route backend, Backend cible, Fonctions de l'administration, Ordre de réalisation conseillé, Principe, Rôles et permissions

### Community 78 - "InscriptionForm.tsx"
Cohesion: 0.13
Nodes (22): hits, POST(), ease, FieldError(), InscriptionForm(), submit(), Option, Result (+14 more)

### Community 79 - "layout.tsx"
Cohesion: 0.13
Nodes (19): hits, POST(), dynamicParams, garamond, generateMetadata(), manrope, RootLayout(), viewport (+11 more)

### Community 94 - "content/en.ts"
Cohesion: 0.12
Nodes (16): Block, enAdmissions, enAdvantages, enArticleCategories, enArticles, enCycles, enDecreeDates, enFees (+8 more)

### Community 96 - "proxy.ts"
Cohesion: 0.67
Nodes (3): config, preferred(), proxy()

## Knowledge Gaps
- **7 isolated node(s):** `react-dom`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 135 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `[slug]/page.tsx` to `proxy.ts`, `format`, `package.json`, `repository.ts`, `InscriptionForm.tsx`, `layout.tsx`, `Sections.tsx`, `config.ts`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **What connects `react-dom`, `@tailwindcss/postcss`, `@types/node` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10531400966183575 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `[slug]/page.tsx` to `format`, `package.json`, `repository.ts`, `InscriptionForm.tsx`, `layout.tsx`, `Sections.tsx`, `config.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `[slug]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11058823529411765 - nodes in this community are weakly interconnected._
- **Why does `getI18n()` connect `Sections.tsx` to `[slug]/page.tsx`, `format`, `config.ts`, `layout.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.047619047619047616 - nodes in this community are weakly interconnected._