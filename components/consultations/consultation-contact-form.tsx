"use client";

import { sendConsultationEmail } from "@/app/actions/send-consultation-email.action";
import { emailField, nameField, phoneField, RequestForm } from "@/components/request-form";

export function ConsultationContactForm() {
  return (
    <RequestForm
      id="consultation-form"
      fields={[
        nameField,
        emailField,
        phoneField,
        {
          name: "problematique",
          label: "Votre situation",
          hint: "Par exemple, un besoin de soutien comme aidant ou des questions sur le lieu de vie d’un proche.",
          wide: true,
        },
        {
          name: "message",
          label: "Message complémentaire",
          type: "textarea",
          rows: 4,
          optional: true,
          wide: true,
        },
      ]}
      send={sendConsultationEmail}
      submitLabel="Demander un rappel"
      successMessage="Votre demande de rappel a bien été envoyée."
    />
  );
}
