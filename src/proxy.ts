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
  const isDocument = request.headers.get("sec-fetch-dest") === "document" || (request.headers.get("accept") ?? "").includes("text/html");
  const isRsc = request.headers.has("rsc") || request.headers.has("next-router-prefetch");

  // /fr ou /fr/... → adresse canonique sans préfixe
  if (pathname === "/fr" || pathname.startsWith("/fr/")) {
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

  const url = request.nextUrl.clone();
  url.pathname = `/fr${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // Exclut l'API, les fichiers internes de Next, les fichiers publics et les fichiers de métadonnées.
  matcher: ["/((?!api|_next|images|icon|apple-icon|favicon|manifest\\.webmanifest|robots\\.txt|sitemap\\.xml|.*\\.[a-zA-Z0-9]+$).*)"],
};
