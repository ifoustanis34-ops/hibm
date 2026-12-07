import { notFound } from "next/navigation";

/** Toute adresse inconnue affiche la page 404 localisée (app/[lang]/not-found.tsx). */
export default function CatchAll() {
  notFound();
}
