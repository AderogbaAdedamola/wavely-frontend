import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions — Draft",
  description:
    "Draft terms and conditions for using Wavely's WhatsApp-connected services.",
  robots: { index: false, follow: false },
};

type TermsSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  after?: string[];
  highlight?: string;
  link?: { text: string; href: string };
};

const SECTIONS: TermsSection[] = [
  {
    title: "1. Agreement and eligibility",
    paragraphs: [
      'These Terms and Conditions ("Terms") govern your access to and use of Wavely, including its website, account, WhatsApp-connected features, broadcast lists, scheduled messages, and related services (together, the "Service"). By creating an account, selecting the acceptance checkbox, or using the Service, you agree to these Terms and to the separate Privacy Policy at',
      "If you do not agree, do not create an account or use the Service.",
      'You must be legally able to enter into a binding agreement where you live. If you use Wavely for a company or another organization, you confirm that you are authorized to accept these Terms for it; "you" then includes that organization.',
    ],
    link: { text: "Privacy Policy", href: "/privacy" },
  },
  {
    title: "2. What Wavely does",
    paragraphs: [
      "Wavely provides tools that can connect a user-authorized WhatsApp account to features such as commands, contact/group lists, broadcasts, and scheduled messages. Features may vary by account, configuration, and availability. Wavely may change, suspend, or discontinue a feature as described in these Terms.",
    ],
  },
  {
    title: "3. WhatsApp and other third-party services",
    paragraphs: [
      "Wavely is an independent service and is not affiliated with, endorsed by, or sponsored by WhatsApp or Meta. WhatsApp and other third-party services are operated by their respective providers and are subject to those providers' terms, policies, and availability.",
      "You are responsible for ensuring that your use of a connected account complies with applicable third-party terms and policies. A third party may change its systems, limit access, interrupt service, or restrict or suspend an account. Wavely cannot control those decisions and does not guarantee that a WhatsApp connection will remain available.",
    ],
  },
  {
    title: "4. Your account and connected account",
    paragraphs: [
      "You must provide accurate account information, keep your login credentials confidential, and promptly notify Wavely support of suspected unauthorized access. You are responsible for activity performed through your Wavely account and for deciding which WhatsApp account to connect.",
      "Only connect a WhatsApp account you own or are authorized to use. You are responsible for maintaining access to that account and for reviewing the messages, recipients, lists, and schedules configured through Wavely.",
    ],
  },
  {
    title: "5. Acceptable use and messaging responsibilities",
    paragraphs: [
      "You may use Wavely only for lawful purposes and in compliance with these Terms, applicable laws, and third-party platform rules. You must not:",
    ],
    bullets: [
      "Send unlawful, deceptive, abusive, threatening, harassing, or harmful messages.",
      "Send unsolicited bulk messages or contact people without any consent or other lawful basis required where you or the recipients are located.",
      "Use Wavely to distribute content that infringes another person's rights, violates privacy, or is otherwise unlawful.",
      "Use the Service to impersonate another person, evade enforcement, bypass platform limits, interfere with service operation, or gain unauthorized access.",
      "Use automation in a way that violates WhatsApp or another provider's requirements.",
    ],
    after: [
      "You are responsible for your message content, recipient selection, and having any permissions, notices, and consents required to contact recipients. You should honor opt-outs and promptly remove recipients who no longer wish to be contacted. Wavely does not determine whether your campaign is lawful or whether a recipient has consented.",
    ],
  },
  {
    title: "6. Messages, lists, broadcasts, and schedules",
    paragraphs: [
      "You are responsible for checking the content and recipient list before sending a broadcast or creating a schedule. A scheduled or queued message is a request to attempt delivery, not a guarantee of delivery at an exact time. Delivery may be delayed, fail, or be duplicated due to connectivity, WhatsApp availability, third-party provider behavior, server or queue outages, or other factors outside Wavely's reasonable control.",
      "Do not use Wavely for emergency communications or any message whose late, missing, or duplicate delivery could cause material harm. Monitor schedule status and verify important communications through an independent channel.",
    ],
  },
  {
    title: "7. Availability; no 24/7 service commitment",
    highlight:
      "We do not promise 24/7 or uninterrupted availability and do not provide an uptime service-level agreement.",
    paragraphs: [
      "We aim to make Wavely available. Wavely is currently operated using free or otherwise limited hosting and service resources. Those resources may sleep, be throttled, reach usage limits, restart, or become unavailable. As a result, the Service may be slow or inaccessible, including for extended or unpredictable periods, and messages, broadcasts, or schedules may be delayed or fail.",
      "We may perform maintenance, change resource providers, limit usage, or temporarily suspend parts of the Service to protect users or the system. Do not rely on Wavely as the sole means for time-critical communication or as a guaranteed always-on service.",
    ],
  },
  {
    title: "8. Pricing and changes to service",
    paragraphs: [
      "Any price or plan shown to you at the time of use applies only as stated there. Unless a separate written plan says otherwise, no paid service or continuing price is promised by these Terms. We may introduce paid features or change pricing in the future; where required by law, we will provide notice and obtain any required consent before charging you. We will not treat optional email updates as consent to a paid plan.",
    ],
  },
  {
    title: "9. AI features",
    paragraphs: [
      "If AI features are available, their responses may be incomplete, inaccurate, or out of date. AI output is provided for assistance, not as professional, financial, legal, medical, or other regulated advice. Review AI-generated content and confirm any proposed action before relying on it or sending it. Availability and behavior may depend on the configured provider and account settings.",
    ],
  },
  {
    title: "10. Your content and permissions",
    paragraphs: [
      "You retain rights you hold in content you submit. You authorize Wavely to process that content only as needed to provide and operate the features you request, subject to the Privacy Policy and applicable law. You confirm that you have the rights and permissions necessary to submit and send that content to your selected recipients.",
    ],
  },
  {
    title: "11. Privacy",
    paragraphs: [
      "Our handling of personal information is described in the Privacy Policy at",
      "Read it before using the Service. These Terms do not specify retention periods or promise deletion of data; those details must be accurately stated in the Privacy Policy and implemented by the service.",
    ],
    link: { text: "Privacy Policy", href: "/privacy" },
  },
  {
    title: "12. Suspension and termination",
    paragraphs: [
      "You may stop using Wavely at any time. [DESCRIBE THE ACTUAL ACCOUNT CLOSURE METHOD, OR STATE HOW TO REQUEST CLOSURE.] We may restrict or suspend access where reasonably necessary to protect the Service or its users, comply with law, respond to suspected abuse, enforce these Terms, or address a third-party restriction. Where appropriate and lawful, we will provide notice and an opportunity to resolve the issue.",
      "Termination does not undo messages already delivered or necessarily cancel third-party processing or pending operations already in progress. The applicable legal and data-handling consequences must be explained in the Privacy Policy.",
    ],
  },
  {
    title: "13. Disclaimers",
    paragraphs: [
      'To the fullest extent permitted by applicable law, Wavely is provided "as is" and "as available." We disclaim implied warranties that the Service will be uninterrupted, error-free, secure in every circumstance, compatible with every device or third-party service, or deliver every message. Nothing in these Terms excludes a warranty or right that cannot legally be excluded.',
    ],
  },
  {
    title: "14. Limitation of liability",
    paragraphs: [
      "To the fullest extent permitted by applicable law, Wavely will not be liable for indirect, incidental, special, consequential, exemplary, or punitive loss, or loss of profits, revenue, business, data, goodwill, or anticipated savings, arising from use of or inability to use the Service.",
      "To the fullest extent permitted by applicable law, [INSERT A REASONABLE AGGREGATE LIABILITY CAP AND THE PERIOD IT COVERS, AFTER LEGAL REVIEW]. Nothing in these Terms limits liability that cannot legally be limited, including liability for fraud, intentional misconduct, or any non-waivable consumer rights.",
    ],
  },
  {
    title: "15. Indemnity",
    paragraphs: [
      "To the extent permitted by applicable law, you are responsible for claims arising from your unlawful use of the Service, your content, your recipients, or your violation of another person's rights or these Terms. [LEGAL REVIEW REQUIRED: specify the scope and process for any indemnity obligation, including notice and control of the defense.]",
    ],
  },
  {
    title: "16. Changes to these Terms",
    paragraphs: [
      "We may update these Terms to reflect changes in the Service, law, or business operations. Where required, we will give notice and request renewed acceptance before material changes apply. If you do not agree to an updated version, stop using the affected Service and contact Wavely support about account closure or other available options.",
    ],
  },
  {
    title: "17. Governing law and disputes",
    paragraphs: [
      "These Terms are governed by the laws of [JURISDICTION], excluding conflict of law rules, subject to any mandatory consumer protections that apply to you. Courts located in [VENUE] will have jurisdiction over disputes, except where applicable law gives you the right to bring a claim elsewhere. [LEGAL REVIEW REQUIRED: confirm consumer, arbitration, and dispute-notice requirements for the markets where Wavely is offered.]",
    ],
  },
  {
    title: "18. General",
    paragraphs: [
      "If a provision is unenforceable, the remaining provisions continue to apply to the extent permitted by law. These Terms and the documents they expressly incorporate form the agreement about the Service, except where a separate written agreement applies. You may not transfer your rights or obligations under these Terms without our consent, except where applicable law provides otherwise.",
    ],
  },
  {
    title: "19. Contact",
    paragraphs: ["Questions or complaints about these Terms:"],
    bullets: [
      "Operator: Wavely",
      "Support contact:",
    ],
  },
];

const LAUNCH_CHECKLIST = [
  "Wavely's operating details, support contact, and markets served.",
  "Governing law, dispute venue, and any mandatory consumer provisions.",
  "Whether users can delete accounts, and the exact supported process.",
  "The Privacy Policy's accurate description of collected data, connected WhatsApp data, AI/provider processing, storage, retention, deletion, and user rights.",
  "Any liability cap, indemnity, age minimum, paid plans, refund rules, and termination notice process.",
  "That the availability warning accurately reflects hosting and resource arrangements at launch.",
];

export default function TermsPage() {
  return (
    <article>
      <p className="eyebrow">Legal · Draft</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Terms and Conditions
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
        The rules and responsibilities for using Wavely, connecting WhatsApp,
        and sending messages.
      </p>
      <dl className="mt-6 grid gap-3 rounded-lg border border-border bg-muted/30 p-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-medium">Service operator</dt>
          <dd className="mt-1 text-muted-foreground">Wavely</dd>
        </div>
        <div>
          <dt className="font-medium">Support contact</dt>
          <dd className="mt-1 min-h-5 text-muted-foreground" />
        </div>
      </dl>
      <p className="mt-4 rounded-md border border-warn/30 bg-warn/8 p-3 text-sm leading-6 text-muted-foreground">
        Account creation currently does not save a server-side record of Terms
        acceptance. Do not rely on the signup checkbox as an auditable consent
        record until backend support is added.
      </p>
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
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p
                  key={paragraph}
                  className="text-sm leading-7 text-muted-foreground"
                >
                  {section.link && paragraphIndex === 0 ? (
                    <>
                      {paragraph}{" "}
                      <Link
                        href={section.link.href}
                        className="font-medium text-foreground underline underline-offset-4"
                      >
                        {section.link.text}
                      </Link>
                      .
                    </>
                  ) : (
                    paragraph
                  )}
                </p>
              ))}
              {section.highlight && (
                <p className="rounded-md border-l-2 border-primary bg-muted/50 px-4 py-3 text-sm font-medium leading-6 text-foreground">
                  {section.highlight}
                </p>
              )}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-6 text-sm leading-7 text-muted-foreground">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.after?.map((paragraph) => (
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
      <section
        aria-labelledby="launch-checklist"
        className="mt-12 rounded-lg border border-warn/30 bg-warn/8 p-5"
      >
        <h2
          id="launch-checklist"
          className="font-display text-xl font-semibold tracking-tight"
        >
          Before launch — required owner/legal decisions
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Do not publish this draft with placeholders. Confirm:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm leading-6 text-muted-foreground">
          {LAUNCH_CHECKLIST.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
    </article>
  );
}
