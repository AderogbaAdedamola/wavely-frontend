import type { Metadata } from "next";

import { LegalDraftNotice } from "@/components/legal/legal-draft-notice";

export const metadata: Metadata = {
  title: "Privacy Policy — Draft",
  description:
    "Draft privacy information about account, WhatsApp, broadcast, and schedule data used by Wavely.",
  robots: { index: false, follow: false },
};

const SECTIONS = [
  {
    title: "1. Who is responsible",
    paragraphs: [
      "The service operator is responsible for deciding how personal information is handled through Wavely. The operator's legal name, address, privacy contact, and applicable jurisdiction must be added after review and before launch.",
    ],
  },
  {
    title: "2. Information processed",
    paragraphs: [
      "Account information includes your name, email address, password credentials, verification status, and account preferences. Passwords must not be stored or displayed in readable form.",
      "When you connect WhatsApp, Wavely processes the account/session information needed to maintain that connection and the contacts and groups made available by the connected session. Contact selection uses the connected session's locally known contacts; it is not a read of the phone's full address book.",
      "When you create lists, messages, or schedules, Wavely processes list names and members, message text or media references, recipient details, scheduled times, and delivery status needed to provide those features.",
      "The service may process technical and operational information such as connection status, request activity, errors, and service health to operate and troubleshoot the product. The exact logs and retention periods must be confirmed by the operator.",
    ],
  },
  {
    title: "3. How information is used",
    paragraphs: [
      "Information is used to create and secure accounts, verify email addresses, connect WhatsApp sessions, manage lists, send or schedule messages at your request, display delivery status, provide support, prevent misuse, and maintain the service.",
      "If you separately opt in, your email address and subscription status may be used for occasional product updates. This choice is optional and can be changed in Settings. Verification, password-reset, and other essential account messages are not product-update emails.",
    ],
  },
  {
    title: "4. When information is shared",
    paragraphs: [
      "Information may be processed by infrastructure and service providers needed to run Wavely, such as hosting, database, queue, email-delivery, or message-delivery providers. The final policy must name or describe the providers actually used and link to their privacy information.",
      "Messages and recipient details are sent through WhatsApp when you request delivery. Administrators may see limited account and operational data for service support. Admin reporting excludes message contents, WhatsApp credentials, and recipient JIDs from its listed account/schedule views; this does not mean the underlying product never processes those data to provide messaging.",
      "Information may also be disclosed where required by law or where needed to protect the service and its users. The operator must review and define this process.",
    ],
  },
  {
    title: "5. Retention and deletion",
    paragraphs: [
      "The service retains information for as long as needed to provide the features, meet legal obligations, resolve disputes, and protect the service. Exact account, WhatsApp-session, message, schedule, log, and backup retention periods need to be documented by the operator before publication.",
      "Deleting a broadcast list removes its members and saved content, but a list cannot be deleted while a pending or in-progress schedule uses it. The final policy should explain how to request account deletion and what data can or must remain afterward.",
    ],
  },
  {
    title: "6. Security",
    paragraphs: [
      "Wavely uses account authentication and access controls to protect information. No online service can promise perfect security. Use a unique password, protect your email and WhatsApp account, and tell the service operator if you suspect unauthorised access.",
      "The operator must document the security safeguards that are actually in place and the process for reporting a data incident.",
    ],
  },
  {
    title: "7. Your choices and rights",
    paragraphs: [
      "You can update your time zone and account preferences in the console, disconnect a WhatsApp line, and opt in or out of optional product emails. Depending on where you live, privacy laws may provide additional rights to access, correct, export, delete, or object to certain processing.",
      "The final version must state how to submit a privacy request, how identity will be checked, expected response times, and how to contact the relevant privacy regulator where applicable.",
    ],
  },
  {
    title: "8. Children and international use",
    paragraphs: [
      "The service is intended for people authorised to manage a WhatsApp account and send communications. The operator must confirm the minimum age and rules that apply in each market before launch.",
      "Wavely may rely on providers or infrastructure in more than one country. The operator must document applicable transfer safeguards and the locations used to process information.",
    ],
  },
  {
    title: "9. Updates and contact",
    paragraphs: [
      "The privacy policy may be updated as the service changes. The final version must explain how users will be told about material changes, show an effective date, and provide a working privacy contact for the service operator.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <article>
      <p className="eyebrow">Legal · Draft</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
        A clear outline of the account, WhatsApp, message, and delivery
        information Wavely needs to provide its features.
      </p>
      <div className="mt-6">
        <LegalDraftNotice />
      </div>
      <nav
        aria-label="Privacy policy sections"
        className="mt-8 flex flex-wrap gap-2 border-y border-border py-4"
      >
        {SECTIONS.map((section, index) => (
          <a
            key={section.title}
            href={`#privacy-${index + 1}`}
            className="rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            {section.title.replace(/^\d+\.\s/, "")}
          </a>
        ))}
      </nav>
      <div className="mt-8 space-y-9">
        {SECTIONS.map((section, index) => (
          <section key={section.title} id={`privacy-${index + 1}`}>
            <h2 className="font-display text-xl font-semibold tracking-tight">
              {section.title}
            </h2>
            <div className="mt-3 space-y-3">
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-7 text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
