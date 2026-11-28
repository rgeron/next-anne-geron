"use client";

import { sendEmail } from "@/app/actions/send-email.action";
import { emailField, nameField, phoneField, RequestForm } from "@/components/request-form";

export function ContactForm() {
  return (
    <RequestForm
      id="contact-form"
      fields={[
        nameField,
        emailField,
        phoneField,
        { name: "message", label: "Votre message", type: "textarea", rows: 5, wide: true },
      ]}
      send={sendEmail}
      submitLabel="Envoyer le message"
      successMessage="Votre message a bien été envoyé."
    />
  );
}
