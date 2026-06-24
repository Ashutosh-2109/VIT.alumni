/** University email domain suffix (without @) */
export const UNIVERSITY_EMAIL_DOMAIN = "vitstudent.ac.in";

export function isUniversityEmail(email: string): boolean {
  const domain = email.split("@")[1]?.toLowerCase();
  return domain === UNIVERSITY_EMAIL_DOMAIN.toLowerCase();
}
