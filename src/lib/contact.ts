export const contactSubjects = [
  "Admissions et inscriptions",
  "Formations",
  "Frais de scolarité et financement",
  "Visite de l’établissement",
  "Autre demande",
] as const;

export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

/** Messages d'erreur (dictionnaire contactForm.errors). */
export type ContactErrors = { name: string; email: string; phone: string; subject: string; message: string };

/** Les objets sont enregistrés en français (pour le secrétariat) ; leur affichage est traduit. */
export function validateContact(input: Record<string, unknown>, m: ContactErrors): { data?: ContactPayload; errors?: Record<string, string> } {
  const str = (k: string, max: number) => (typeof input[k] === "string" ? (input[k] as string).trim().slice(0, max) : "");
  const data: ContactPayload = {
    name: str("name", 120),
    email: str("email", 160),
    phone: str("phone", 40),
    subject: str("subject", 80),
    message: str("message", 4000),
  };
  const errors: Record<string, string> = {};
  if (data.name.length < 2) errors.name = m.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = m.email;
  if (data.phone && !/^[+\d\s().-]{6,}$/.test(data.phone)) errors.phone = m.phone;
  if (!contactSubjects.includes(data.subject as (typeof contactSubjects)[number])) errors.subject = m.subject;
  if (data.message.length < 10) errors.message = m.message;
  return Object.keys(errors).length ? { errors } : { data };
}
