import { z } from "zod";
import type { RequestResult } from "@/lib/request-result";

export function requiredText(error: string) {
  return z.string({ error }).trim().min(1, { error });
}

const invalidEmail = "Saisissez une adresse e-mail valide.";

export const contactDetails = {
  name: requiredText("Saisissez votre nom."),
  email: z.string({ error: invalidEmail }).trim().pipe(z.email({ error: invalidEmail })),
  phone: requiredText("Saisissez votre numéro de téléphone."),
};

export function invalidRequest(error: z.ZodError): RequestResult {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string") fieldErrors[field] ??= issue.message;
  }

  return {
    success: false,
    error: "Vérifiez les champs indiqués avant de renvoyer le formulaire.",
    fieldErrors,
  };
}
