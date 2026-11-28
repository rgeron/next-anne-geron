import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";
import nodemailer from "nodemailer";

// Node runs the TypeScript actions directly. Resolve their Next.js alias in tests.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/lib/")) {
      const url = new URL(`../${specifier.slice(2)}.ts`, import.meta.url);
      return nextResolve(url.href, context);
    }
    return nextResolve(specifier, context);
  },
});

process.env.MAIL_DELIVERY = "preview";

const { sendEmail } = await import("../app/actions/send-email.action.ts");
const { sendConsultationEmail } = await import("../app/actions/send-consultation-email.action.ts");
const { sendDevisRequest } = await import("../app/actions/send-devis-request.action.ts");

const contact = {
  name: "Camille & Alex",
  email: "camille@example.invalid",
  phone: "0600000000",
};

const quote = {
  ...contact,
  organization: "Organisation <exemple>",
  location: "Ville fictive",
  requirements: "Première ligne\r\nDeuxième ligne",
};

function formData(fields) {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
}

function observePreview(testContext, { fail = false } = {}) {
  const messages = [];
  const createTransport = nodemailer.createTransport.bind(nodemailer);

  const creation = testContext.mock.method(nodemailer, "createTransport", (options) => {
    assert.deepEqual(options, { jsonTransport: true }, "seul le transport sans réseau est autorisé");
    const preview = createTransport(options);
    return {
      async sendMail(message) {
        if (fail) throw new Error("Détail interne simulé");
        const result = await preview.sendMail(message);
        messages.push(JSON.parse(result.message));
      },
    };
  });

  return { messages, creation };
}

test("les quatre intentions produisent un courrier local avec texte et HTML cohérents", async (t) => {
  const { messages } = observePreview(t);
  const cases = [
    [sendEmail, { ...contact, message: "Contact de démonstration." }],
    [sendConsultationEmail, { ...contact, problematique: "Demande de rappel." }],
    [sendDevisRequest, { ...quote, type: "formation", formationType: "aidants" }],
    [sendDevisRequest, { ...quote, type: "conference", audienceSize: "medium" }],
  ];

  for (const [send, fields] of cases) {
    assert.deepEqual(await send(formData(fields)), { success: true, simulated: true });
  }

  assert.equal(messages.length, 4);
  for (const message of messages) {
    assert.equal(message.to[0].address, "preview@example.invalid");
    assert.ok(message.text.includes("Camille & Alex"));
    assert.ok(message.html.includes("Camille &amp; Alex"));
  }
  assert.ok(messages[0].text.includes("Contact de démonstration."));
  assert.ok(messages[0].html.includes("Contact de démonstration."));
  assert.ok(messages[1].text.includes("Demande de rappel."));
  assert.ok(messages[1].html.includes("Demande de rappel."));
  assert.ok(!messages[1].html.includes("Message complémentaire"));
  assert.ok(messages[2].text.includes("Public visé : Aidants et familles"));
  assert.ok(messages[2].html.includes("Aidants et familles"));
  assert.ok(messages[3].text.includes("50 à 200 personnes"));
  assert.ok(messages[3].html.includes("50 à 200 personnes"));
  assert.ok(messages[3].html.includes("Organisation &lt;exemple&gt;"));
  assert.ok(messages[3].html.includes("Première ligne<br>Deuxième ligne"));
});

test("la validation signale le champ concerné sans préparer de courrier", async (t) => {
  const { creation } = observePreview(t);

  const message = await sendEmail(formData({ ...contact, email: "invalide", message: "  " }));
  assert.equal(message.success, false);
  assert.ok(message.fieldErrors.email);
  assert.ok(message.fieldErrors.message);

  for (const fields of [
    { ...quote, type: "formation", formationType: "inconnu" },
    { ...quote, type: "conference", audienceSize: "aidants" },
    { ...quote, type: "diagnostic" },
  ]) {
    const result = await sendDevisRequest(formData(fields));
    assert.equal(result.success, false);
    const field = fields.type === "formation" ? "formationType" : fields.type === "conference" ? "audienceSize" : "type";
    assert.ok(result.fieldErrors[field]);
  }

  assert.equal(creation.mock.callCount(), 0);
});

test("un échec du transport renvoie un message utilisable et garde le détail interne côté serveur", async (t) => {
  const { creation } = observePreview(t, { fail: true });
  const report = t.mock.method(console, "error", () => {});

  const result = await sendEmail(formData({ ...contact, message: "Demande de démonstration." }));

  assert.equal(result.success, false);
  assert.match(result.error, /Veuillez réessayer/);
  assert.doesNotMatch(result.error, /Détail interne/);
  assert.equal(creation.mock.callCount(), 1);
  assert.equal(report.mock.callCount(), 1);
});
