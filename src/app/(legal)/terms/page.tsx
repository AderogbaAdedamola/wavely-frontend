import type { Metadata } from "next";

import { LegalDraftNotice } from "@/components/legal/legal-draft-notice";

export const metadata: Metadata = {
  title: "Terms of Service — Draft",
  description:
    "Draft terms for using Wavely WhatsApp automation and broadcast tools.",
  robots: { index: false, follow: false },
};

const SECTIONS = [
  {
    title: "1. About Wavely",
    paragraphs: [
      "Wavely provides a web console and related services for connecting a WhatsApp account, managing broadcast lists, sending messages, and scheduling delivery. The service is operated by the person or organisation that must be identified in the final, approved version of these terms.",
    ],
  },
  {
    title: "2. Your account",
    paragraphs: [
      "You must provide a valid email address, choose a secure password, and verify your email before using the service features. Keep your sign-in details private and tell the service operator promptly if you believe someone else has accessed your account.",
      "You are responsible for activity performed through your account and for keeping your profile and contact details accurate. Do not create accounts to impersonate another person or to evade a restriction.",
    ],
  },
  {
    title: "3. Connecting WhatsApp",
    paragraphs: [
      "You may connect only a WhatsApp account that you own or are authorised to manage. You are responsible for securing your device and WhatsApp account, reviewing the access you grant, and disconnecting the account when you no longer want Wavely to use it.",
      "Wavely is an independent service. It is not affiliated with, endorsed by, or operated by WhatsApp or Meta. Your use of WhatsApp remains subject to their own terms and policies.",
    ],
  },
  {
    title: "4. Messages, lists, and consent",
    paragraphs: [
      "You are responsible for the messages and media you provide, the recipients you select, and the legal basis and permissions needed to contact them. Use lists only for people and groups you are entitled to message. Respect opt-outs, applicable privacy and marketing laws, and WhatsApp policies.",
      "Do not use Wavely to send unlawful, deceptive, abusive, harassing, or unsolicited messages; to violate another person's rights; or to evade platform limits or safeguards. You must not use the service to send content you do not have the right to use.",
    ],
  },
  {
    title: "5. Sending and schedules",
    paragraphs: [
      "You must review the recipient list and message before confirming a broadcast or scheduled send. A scheduled broadcast uses the recipients on its list when the schedule runs. Removing or adding list members before then can change the recipients.",
      "Delivery depends on WhatsApp connectivity, recipient availability, and service infrastructure. A queued or accepted request is not a guarantee that a message will be delivered. Check the status shown in Wavely and do not rely on the service for emergency or time-critical communication.",
      "Only pending schedules can be cancelled. Once delivery begins, a send may not be stoppable. Time zone and daylight-saving rules can affect local scheduled times; check your saved time zone and the schedule summary.",
    ],
  },
  {
    title: "6. Your content and permissions",
    paragraphs: [
      "You retain rights you already have in content you submit. You give the service operator permission to process and transmit that content as needed to provide the features you request. Do not submit confidential or sensitive information unless you have considered the risks and have permission to do so.",
      "Command permissions may be set for the service as a whole by its administrator. They are separate from personal account settings. Do not attempt to bypass access controls.",
    ],
  },
  {
    title: "7. Product updates",
    paragraphs: [
      "Optional product-update emails are sent only if you choose to subscribe. You can change that preference in Settings. Essential account, verification, and security messages are separate from optional product updates.",
    ],
  },
  {
    title: "8. Availability and changes",
    paragraphs: [
      "Features may change, be interrupted, or be unavailable while the service is maintained or third-party systems are unavailable. The service operator may suspend access when reasonably needed to protect users, comply with law, or address misuse.",
      "The final terms should explain how material changes will be announced and when they take effect. That process must be set by the service operator before publication.",
    ],
  },
  {
    title: "9. Disclaimers and limits",
    paragraphs: [
      "To the extent permitted by applicable law, Wavely is provided without a promise of uninterrupted operation or successful message delivery. Nothing in these draft terms excludes a right or remedy that cannot legally be excluded.",
      "The final version must include limits of liability, consumer-rights language, governing law, and dispute procedures that have been reviewed for the places where the service is offered.",
    ],
  },
  {
    title: "10. Contact and termination",
    paragraphs: [
      "You can stop using Wavely and disconnect your WhatsApp line at any time. The final version must provide a verified service-operator name, support email, and a process for account or data deletion requests.",
    ],
  },
];

export default function TermsPage() {
  return (
    <article>
      <p className="eyebrow">Legal · Draft</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Terms of Service
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
        A starting point explaining the responsibilities that come with
        connecting a WhatsApp line and sending messages through Wavely.
      </p>
      <div className="mt-6">
        <LegalDraftNotice />
      </div>
      <nav
        aria-label="Terms sections"
        className="mt-8 flex flex-wrap gap-2 border-y border-border py-4"
      >
        {SECTIONS.map((section, index) => (
          <a
            key={section.title}
            href={`#terms-${index + 1}`}
            className="rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            {section.title.replace(/^\d+\.\s/, "")}
          </a>
        ))}
      </nav>
      <div className="mt-8 space-y-9">
        {SECTIONS.map((section, index) => (
          <section key={section.title} id={`terms-${index + 1}`}>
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
