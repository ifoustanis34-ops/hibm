import { NextResponse, type NextRequest } from "next/server";

/**
 * Routage bilingue.
 * - Français : adresses sans préfixe (/formations), réécrites en interne vers /fr/formations (app/[lang]).
 * - Anglais : /en/formations, servi tel quel.
 * - /fr/... est redirigé vers l'adresse sans préfixe (une seule URL par page).
 * - Préférence : cookie « hibm-lang » (posé par le sélecteur de langue). Sans cookie, première visite :
 *   langue du navigateur (Accept-Language). Appliquée uniquement aux chargements de page complets.
 * Valeurs dupliquées volontairement (le proxy ne doit pas dépendre du code applicatif).
 */
const COOKIE = "hibm-lang";
/** Marque les requêtes de réécriture interne (sans effet si un visiteur l'ajoute : il voit la même page). */
const INTERNAL_HEADER = "x-hibm-internal";

function preferred(request: NextRequest): "fr" | "en" | null {
  const c = request.cookies.get(COOKIE)?.value;
  if (c === "fr" || c === "en") return c;
  const al = request.headers.get("accept-language");
  if (!al) return null;
  // Première langue reconnue dans l'ordre de préférence du navigateur.
  for (const part of al.split(",")) {
    const code = part.trim().slice(0, 2).toLowerCase();
    if (code === "fr" || code === "en") return code;
  }
  return null;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  // Fichiers (robots.txt, sitemap.xml, images…) et routes techniques : jamais réécrits.
  if (/\.[a-zA-Z0-9]+$/.test(pathname) || /^\/(api|_next|icon|apple-icon)(\/|$)/.test(pathname)) return NextResponse.next();
  const isDocument = request.headers.get("sec-fetch-dest") === "document" || (request.headers.get("accept") ?? "").includes("text/html");
  const isRsc = request.headers.has("rsc") || request.headers.has("next-router-prefetch");

  // /fr ou /fr/... → adresse canonique sans préfixe (évite le contenu dupliqué).
  // Seuls les chargements de page sont redirigés (c'est ce que Google explore).
  if (pathname === "/fr" || pathname.startsWith("/fr/")) {
    // Navigation côté client (RSC) : Next.js renvoie lui-même vers /fr/... et retire ses en-têtes RSC avant ce
    // proxy ; ces requêtes ne sont pas des chargements de page (pas d'Accept: text/html) — ne pas boucler.
    if (isInternal(request) || !isDocument || isRsc) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  // Adresse française : l'anglais est-il préféré ?
  if (isDocument && !isRsc && preferred(request) === "en") {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
    return NextResponse.redirect(url, 307);
  }

  // Réécriture interne vers /fr/..., adressée directement au serveur Next local (127.0.0.1:<port>) :
  // derrière Nginx, l'hôte public (hibm-university.com) ferait sortir la requête du serveur.
  // INTERNAL_ORIGIN (ex. http://127.0.0.1:3020) permet de forcer l'adresse si besoin.
  const origin = process.env.INTERNAL_ORIGIN ?? `http://127.0.0.1:${request.nextUrl.port || "3000"}`;
  const headers = new Headers(request.headers);
  headers.set(INTERNAL_HEADER, "1");
  return NextResponse.rewrite(new URL(`/fr${pathname === "/" ? "" : pathname}${search}`, origin), { request: { headers } });
}

/** Requête émise par le serveur lui-même (réécriture interne ci-dessus), et non par un visiteur. */
function isInternal(request: NextRequest): boolean {
  return request.headers.get(INTERNAL_HEADER) === "1";
}
