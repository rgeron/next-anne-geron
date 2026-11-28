"use client";

import { emailField, nameField, phoneField, RequestForm } from "@/components/request-form";
import { conferenceAudiences, formationAudiences } from "@/lib/devis-options";
import type { RequestResult } from "@/lib/request-result";

type DevisFormProps = {
  type: "formation" | "conference";
  onSubmit: (formData: FormData) => Promise<RequestResult>;
};

export function DevisForm({ type, onSubmit }: DevisFormProps) {
  return (
    <div className="w-full max-w-3xl rounded-2xl border border-site-line bg-site-cream p-4 sm:p-7">
      <RequestForm
        id="devis-form"
        fields={[
          nameField,
          { name: "organization", label: "Organisation", autoComplete: "organization" },
          emailField,
          phoneField,
          type === "formation"
            ? { name: "formationType", label: "Public visé", type: "select", options: formationAudiences }
            : {
                name: "audienceSize",
                label: "Taille estimée de l’audience",
                type: "select",
                options: conferenceAudiences,
              },
          { name: "location", label: "Lieu de la prestation" },
          {
            name: "requirements",
            label: "Besoins spécifiques",
            hint: "Indiquez le sujet, le contexte ou les contraintes utiles à la préparation du devis.",
            type: "textarea",
            rows: 5,
            wide: true,
          },
        ]}
        send={onSubmit}
        submitLabel="Envoyer la demande de devis"
        successMessage="Votre demande de devis a bien été envoyée."
      >
        <input type="hidden" name="type" value={type} />
      </RequestForm>
    </div>
  );
}
