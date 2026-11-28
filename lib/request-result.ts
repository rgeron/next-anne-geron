export type RequestResult =
  | { success: true; simulated: boolean }
  | { success: false; error: string; fieldErrors?: Record<string, string> };

export const requestUnavailable = {
  success: false,
  error: "L’envoi a échoué. Vos réponses ont été conservées. Veuillez réessayer.",
} satisfies RequestResult;
