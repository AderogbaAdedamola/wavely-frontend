"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  SearchIcon,
  ShieldCheckIcon,
  TimerIcon,
  UsersRoundIcon,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const SECTIONS = [
  { id: "start-here", label: "Start here" },
  { id: "quick-reference", label: "Quick reference" },
  { id: "broadcasts", label: "Broadcasts" },
  { id: "scheduling", label: "Scheduling" },
  { id: "lists", label: "Lists" },
  { id: "group-chats", label: "Group chats" },
  { id: "permissions", label: "Permissions" },
  { id: "assistant", label: "Your assistant" },
  { id: "troubleshooting", label: "If something goes wrong" },
];

const COMMANDS = [
  {
    command: "/ping",
    category: "Check",
    summary: "Check that Wavely is responding.",
    example: "/ping",
    details: "Wavely replies with a short status message.",
  },
  {
    command: "/help",
    category: "Check",
    summary: "See the commands currently available to your account.",
    example: "/help",
    details: "The list reflects the commands registered and enabled by the service.",
  },
  {
    command: "/stats",
    category: "Check",
    summary: "See basic service uptime and the name set for your assistant.",
    example: "/stats",
    details:
      "The memory and uptime values describe the server process handling the request.",
  },
  {
    command: "/summarize",
    category: "Messages",
    summary: "Summarize recent text messages in the current chat.",
    example: "/summarize 50",
    details:
      "Choose a number from 10 to 200. If omitted, Wavely uses the most recent 50 messages.",
  },
  {
    command: "/summarize unread",
    category: "Messages",
    summary: "Start a background summary of unread group messages.",
    example: "/summarize unread",
    details:
      "Run this inside the group, or from a private chat add the group's exact name. Results are sent privately to the connected account owner.",
  },
  {
    command: "/summarize unread stop",
    category: "Messages",
    summary: "Ask Wavely to stop your active unread-summary task.",
    example: "/summarize unread stop",
    details:
      "Parts that were already completed remain available; stopping does not erase finished results.",
  },
  {
    command: "/schedule",
    category: "Schedule",
    summary: "Open the step-by-step schedule menu.",
    example: "/schedule",
    details:
      "Choose one person or one saved broadcast list, pick a future local date and time, add text or supported media, review, then confirm with the exact word proceed.",
  },
  {
    command: "/schedule single",
    category: "Schedule",
    summary: "Create a text message for one WhatsApp number or JID.",
    example: "/schedule single 2348012345678 2026-12-01 09:30 Good morning!",
    details:
      "Use a future date as YYYY-MM-DD and time as HH:MM. Wavely interprets the time using the time zone saved in your account.",
  },
  {
    command: "/schedule broadcast",
    category: "Schedule",
    summary: "Schedule a text message for a saved list.",
    example: "/schedule broadcast VIP 2026-12-01 09:30 Our new hours start today.",
    details:
      "Use the list name or ID, then a future date, time, and message. A scheduled broadcast uses the list's recipients when it runs.",
  },
  {
    command: "/broadcast",
    category: "Send",
    summary: "Send the saved message for one of your lists.",
    example: "/broadcast VIP",
    details:
      "Wavely shows you the list and saved message and asks for a confirmation. Reply with the exact proceed command shown. If you send the command as a reply to another WhatsApp message, that replied-to message is sent instead.",
  },
  {
    command: "/list",
    category: "Lists",
    summary: "Open the WhatsApp list-management menu.",
    example: "/list",
    details:
      "The menu helps you create lists and manage groups. Use the web console to select individual contacts or mix contacts and groups.",
  },
  {
    command: "/list create",
    category: "Lists",
    summary: "Jump straight to creating a list.",
    example: "/list create",
    details:
      "Enter a name when Wavely asks. You can add people and groups afterward in the Broadcasts section of the web console.",
  },
  {
    command: "/list import-community",
    category: "Lists",
    summary: "Start importing accessible groups from a WhatsApp Community.",
    example: "/list import-community",
    details:
      "Choose the destination list and enter the Community name when prompted.",
  },
  {
    command: "/list track-stop",
    category: "Lists",
    summary: "Stop tracking chats that receive an outgoing message.",
    example: "/list track-stop",
    details:
      "The tracker also stops after five minutes without activity.",
  },
  {
    command: "/terminate",
    category: "Stop work",
    summary: "Open options to stop active work or cancel a pending schedule.",
    example: "/terminate",
    details:
      "Choose an option from the menu and confirm when prompted. A schedule that has started sending can no longer be cancelled.",
  },
  {
    command: "/terminate all",
    category: "Stop work",
    summary: "Immediately request stopping tracked work in this chat.",
    example: "/terminate all",
    details:
      "This immediately flags an active broadcast for termination and clears a pending assistant action in that chat. It does not ask for another confirmation.",
  },
  {
    command: "/terminate <broadcast name>",
    category: "Stop work",
    summary: "Immediately flag a matching active broadcast in this chat to stop.",
    example: "/terminate Weekend sale",
    details:
      "Use the broadcast name. This acts immediately without a second confirmation; a message already delivered cannot be recalled.",
  },
  {
    command: "/permissions",
    category: "Access",
    summary: "Open command-access controls for authorized administrators.",
    example: "/permissions",
    details:
      "Access is limited to administrators configured by the service operator. Permission changes apply across the service, not just one account.",
  },
  {
    command: "/<your assistant name>",
    category: "Assistant",
    summary: "Send a prompt to the assistant name configured for your account.",
    example: "/Wavely summarize this chat",
    details:
      "It may ask for missing details. Before taking an action, it asks you to send proceed. Pending actions expire after 24 hours, and requests are limited to one every 10 seconds per chat.",
  },
];

const LIST_ACTIONS = [
  ["1", "Create a list", "Give the new list a name."],
  ["2", "Add one group", "Choose a list and enter the exact WhatsApp group name."],
  ["3", "Add groups by pattern", "Use * to match any text, for example Dev Team*."],
  ["4", "Import a Community", "Choose a list and enter the Community name."],
  ["5", "Add groups by description", "Enter words or a tag such as #Mimi."],
  ["6", "Find groups by participant", "Enter a phone number with country code."],
  ["7", "Track an outgoing message", "Send or forward the text or image to track."],
  ["8", "View list members", "Choose a list to see known contacts and groups."],
  ["9", "Remove one member", "Choose a list and the member number shown."],
  ["10", "Remove groups by description", "Enter the tag or text to match."],
  ["11", "Remove groups by participant", "Enter the participant's phone number."],
  ["12", "Delete a list", "Enter the list name; active schedules can block deletion."],
];

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.86em] text-foreground">
      {children}
    </code>
  );
}

export function CommandGuide() {
  const [query, setQuery] = useState("");
  const filteredCommands = useMemo(() => {
    const search = query.trim().toLocaleLowerCase();
    if (!search) return COMMANDS;
    return COMMANDS.filter((entry) =>
      [
        entry.command,
        entry.category,
        entry.summary,
        entry.example,
        entry.details,
      ].some((value) => value.toLocaleLowerCase().includes(search)),
    );
  }, [query]);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-card">
        <div
          aria-hidden="true"
          className="console-grid pointer-events-none absolute inset-0 opacity-50"
        />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-signal">
              <BookOpenIcon className="size-4" />
              <span className="eyebrow text-signal">The field guide</span>
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] font-semibold tracking-tight sm:text-6xl">
              Talk to your line.
              <br />
              <span className="text-signal">One command at a time.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              A practical, no-jargon guide to using Wavely in WhatsApp. Find a
              command, follow the prompts, and know what will happen before you
              confirm.
            </p>
            <a
              href="#quick-reference"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4"
            >
              Browse commands <ArrowDownIcon className="size-4" />
            </a>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-foreground p-4 text-background shadow-xl shadow-foreground/10 sm:p-5">
            <div className="flex items-center gap-2 text-background/60">
              <span className="size-2 rounded-full bg-live" />
              <span className="font-mono text-[0.65rem] tracking-[0.15em] uppercase">
                A simple exchange
              </span>
            </div>
            <div className="mt-5 space-y-3 font-mono text-sm">
              <p>
                <span className="text-primary">You</span>{" "}
                <span className="text-background/60">/schedule</span>
              </p>
              <p className="border-l border-background/20 pl-3 text-background/70">
                Wavely asks who you want to message and when.
              </p>
              <p>
                <span className="text-primary">You</span>{" "}
                <span className="text-background/60">proceed</span>
              </p>
              <p className="border-l border-background/20 pl-3 text-background/70">
                Your send is queued for the time you chose.
              </p>
            </div>
            <div
              aria-hidden="true"
              className="absolute -right-10 -bottom-12 size-36 rounded-full border border-primary/30"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-12">
        <aside className="mb-9 lg:mb-0">
          <nav
            aria-label="Guide sections"
            className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-20 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            <p className="hidden pb-2 font-mono text-[0.65rem] tracking-[0.15em] text-muted-foreground uppercase lg:block">
              On this page
            </p>
            {SECTIONS.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex shrink-0 items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <span className="font-mono text-[0.65rem] text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 space-y-16">
          <section id="start-here" className="scroll-mt-24">
            <SectionHeading
              number="01"
              title="Start here"
              intro="Commands are short text messages you send from the WhatsApp account linked to Wavely. They always begin with a forward slash."
            />
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              <StepCard
                number="01"
                title="Open your chat"
                body="Message the Wavely-connected WhatsApp line. In a group, follow the extra mention rule below."
              />
              <StepCard
                number="02"
                title="Send a command"
                body={
                  <>
                    Type a slash command such as <Code>/help</Code> and send it
                    as a normal WhatsApp message.
                  </>
                }
              />
              <StepCard
                number="03"
                title="Reply to the prompt"
                body="For a guided task, answer Wavely's latest question in the same chat. Check the summary before confirming."
              />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Callout
                icon={TimerIcon}
                title="You can go back or cancel"
                body={
                  <>
                    During a guided flow, reply <Code>back</Code> when offered.
                    Use <Code>cancel</Code> or <Code>exit</Code> to stop. A
                    flow closes after 10 minutes without a reply.
                  </>
                }
              />
              <Callout
                icon={ShieldCheckIcon}
                title="Confirm before an action"
                body={
                  <>
                    Broadcasts and assistant actions may ask you to type{" "}
                    <Code>proceed</Code>. Nothing is sent until the requested
                    confirmation is received.
                  </>
                }
              />
            </div>
          </section>

          <section id="quick-reference" className="scroll-mt-24">
            <SectionHeading
              number="02"
              title="Find the right command"
              intro="Search by what you want to do. Open any row for an example and more detail."
            />
            <label htmlFor="command-search" className="sr-only">
              Search commands
            </label>
            <div className="relative mt-5 max-w-xl">
              <SearchIcon className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="command-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try “cancel”, “group”, or “schedule”"
                className="h-10 pl-9"
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">
              Showing {filteredCommands.length} of {COMMANDS.length} commands
            </p>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {filteredCommands.map((entry) => (
                <details key={entry.command} className="group py-4">
                  <summary className="flex cursor-pointer list-none flex-wrap items-start gap-3 outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <span className="min-w-40 font-mono text-sm font-medium text-foreground">
                      {entry.command}
                    </span>
                    <span className="min-w-0 flex-1 text-sm text-muted-foreground">
                      {entry.summary}
                    </span>
                    <Badge variant="secondary">{entry.category}</Badge>
                  </summary>
                  <div className="mt-3 grid gap-3 pl-0 sm:grid-cols-[1fr_auto] sm:pl-44">
                    <p className="text-sm leading-6 text-muted-foreground">
                      {entry.details}
                    </p>
                    <p className="rounded-md bg-muted px-3 py-2 font-mono text-xs leading-5 text-foreground">
                      {entry.example}
                    </p>
                  </div>
                </details>
              ))}
              {filteredCommands.length === 0 && (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No commands match that search. Try a shorter word.
                </p>
              )}
            </div>
          </section>

          <section id="broadcasts" className="scroll-mt-24">
            <SectionHeading
              number="03"
              title="Send a broadcast safely"
              intro="A broadcast sends saved content to every member of one list. Wavely shows you what you are about to send first."
            />
            <ol className="mt-6 space-y-4">
              <NumberedStep
                number="1"
                title="Make sure the list is ready"
                body={
                  <>
                    Create a list and save its message in{" "}
                    <Link className="text-foreground underline" href="/broadcasts">
                      Broadcasts
                    </Link>
                    . A list needs saved content for the normal WhatsApp
                    broadcast flow.
                  </>
                }
              />
              <NumberedStep
                number="2"
                title="Start the send"
                body={
                  <>
                    Send <Code>/broadcast list-name</Code>. Short, single-word
                    list names are easiest to use in WhatsApp; use the web
                    console for names with spaces.
                  </>
                }
              />
              <NumberedStep
                number="3"
                title="Review and confirm"
                body={
                  <>
                    Check the list and message Wavely displays. Reply with the
                    exact proceed command it gives you. If you start the
                    command as a reply to another WhatsApp message, that
                    message is used instead.
                  </>
                }
              />
            </ol>
            <div className="mt-5 rounded-lg border-l-2 border-primary bg-muted/50 p-4 text-sm leading-6 text-muted-foreground">
              For a message you want to send later, create a schedule instead.
              Scheduled list recipients are looked up when the schedule runs,
              so changes to the list before then may change who receives it.
            </div>
          </section>

          <section id="scheduling" className="scroll-mt-24">
            <SectionHeading
              number="04"
              title="Schedule for the right time"
              intro="The schedule wizard walks you through the audience, time, content, and final confirmation."
            />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <StepCard
                number="01"
                title="Choose who receives it"
                body="Pick one number or a saved broadcast list."
              />
              <StepCard
                number="02"
                title="Choose a future time"
                body="Enter a local date as YYYY-MM-DD and time as HH:MM. Wavely uses the time zone saved in Settings."
              />
              <StepCard
                number="03"
                title="Add your message"
                body="Type your text, send supported media, or reply to a message to schedule that content."
              />
              <StepCard
                number="04"
                title="Check, then confirm"
                body={
                  <>
                    Review the recipient, send time, and content. Reply{" "}
                    <Code>proceed</Code> exactly when asked.
                  </>
                }
              />
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Schedules must be in the future. If a local time does not exist
              because clocks change for daylight saving, choose another time.
              There are no recurring schedules. You can cancel a schedule only
              before it starts sending, from{" "}
              <Link className="text-foreground underline" href="/schedules">
                Schedules
              </Link>
              .
            </p>
          </section>

          <section id="lists" className="scroll-mt-24">
            <SectionHeading
              number="05"
              title="Build and care for lists"
              intro="Lists save an audience you can reuse. WhatsApp has a guided menu for group-focused actions; the web console can select people and groups together."
            />
            <div className="mt-5 overflow-hidden rounded-xl border border-border">
              <div className="grid grid-cols-[2.4rem_1fr] gap-3 bg-muted px-4 py-2.5 font-mono text-[0.65rem] tracking-[0.13em] text-muted-foreground uppercase">
                <span>Pick</span>
                <span>What happens</span>
              </div>
              {LIST_ACTIONS.map(([number, title, body]) => (
                <div
                  key={number}
                  className="grid grid-cols-[2.4rem_1fr] gap-3 border-t border-border px-4 py-3"
                >
                  <span className="font-mono text-sm text-primary">{number}</span>
                  <div>
                    <p className="text-sm font-medium">{title}</p>
                    <p className="mt-0.5 text-sm leading-5 text-muted-foreground">
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-start gap-3 rounded-lg bg-accent/70 p-4">
              <UsersRoundIcon className="mt-0.5 size-4 shrink-0 text-aqua" />
              <p className="text-sm leading-6 text-muted-foreground">
                To pick individual contacts or mix contacts and groups, open{" "}
                <Link className="font-medium text-foreground underline" href="/broadcasts">
                  Broadcasts
                </Link>{" "}
                in the web console. Connect your WhatsApp line first so Wavely
                can load the contacts and groups available to that account.
              </p>
            </div>
          </section>

          <section id="group-chats" className="scroll-mt-24">
            <SectionHeading
              number="06"
              title="Using commands in a group"
              intro="Wavely checks the person who sent a command, not the group as a whole."
            />
            <Card className="mt-5">
              <CardContent className="space-y-4 text-sm leading-6 text-muted-foreground">
                <p>
                  If you are an allowed person in a group, mention the owner of
                  the connected WhatsApp line in the message that starts a
                  command. The owner does not need to mention themselves.
                </p>
                <p>
                  Once a guided flow begins, only the person who started it can
                  answer its prompts. They do not need to mention the owner
                  again for those replies. A broadcast confirmation can also
                  be sent by its original starter within 10 minutes.
                </p>
                <p>
                  In a private chat, access is checked against the sender&apos;s
                  private number. Wavely replies through the connected account.
                </p>
              </CardContent>
            </Card>
          </section>

          <section id="permissions" className="scroll-mt-24">
            <SectionHeading
              number="07"
              title="Who is allowed to use a command?"
              intro="The service owner controls which commands are public and which are restricted."
            />
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <RuleCard
                title="Public access"
                body="Lets any sender use the command unless that sender is specifically denied."
              />
              <RuleCard
                title="Allowed people"
                body="Lets only listed WhatsApp numbers use a restricted command."
              />
              <RuleCard
                title="Denied people"
                body="A deny rule always wins over a public or allowed-person rule."
              />
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              These are service-wide rules, not personal preferences. Only an
              administrator appointed by the service owner can change them.
              Group access is checked against the actual sender, and an
              allowed group participant must mention the connected account
              owner to begin a command.
            </p>
          </section>

          <section id="assistant" className="scroll-mt-24">
            <SectionHeading
              number="08"
              title="Using your assistant"
              intro="Your assistant uses the name and instructions saved for your account. Its access to commands depends on the service's permission rules."
            />
            <div className="mt-5 rounded-xl bg-foreground p-5 text-background">
              <p className="font-mono text-xs tracking-[0.12em] text-background/60 uppercase">
                Example
              </p>
              <p className="mt-3 font-mono text-sm">
                /Wavely summarize this chat
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-background/70">
                Replace “Wavely” with the assistant name in your Settings. If
                it prepares an action, read what it plans to do and confirm
                only if it looks right. Pending actions expire after 24 hours.
              </p>
            </div>
          </section>

          <section id="troubleshooting" className="scroll-mt-24">
            <SectionHeading
              number="09"
              title="If something goes wrong"
              intro="A few common hiccups have simple fixes."
            />
            <div className="mt-5 divide-y divide-border border-y border-border">
              <Trouble
                problem="Wavely does not reply"
                solution={
                  <>
                    Check that the line is connected and the bot is armed in{" "}
                    <Link className="underline" href="/settings">
                      Settings
                    </Link>
                    . For a group command, check that you have permission and
                    mentioned the connected account owner.
                  </>
                }
              />
              <Trouble
                problem="A guided flow stopped"
                solution="Flows close after 10 minutes without a reply. Start the command again and answer each prompt in the same chat."
              />
              <Trouble
                problem="A schedule time was rejected"
                solution="Choose a future time and check that your saved city in Settings is correct. Some local clock times are skipped when daylight-saving clocks change."
              />
              <Trouble
                problem="A schedule will not cancel"
                solution="Only a schedule that has not started sending can be cancelled. Refresh the Schedules page to see its latest status."
              />
              <Trouble
                problem="A list could not be deleted"
                solution="A list used by a pending or currently sending schedule must stay in place. Cancel the pending schedule first; a send already in progress cannot be cancelled."
              />
            </div>
          </section>

          <p className="border-t border-border pt-5 text-xs leading-5 text-muted-foreground">
            This guide describes WhatsApp command behavior. The web console also
            offers contact selection, list editing, timezone settings, and
            schedule management. For technical integrations, see the{" "}
            <a
              href="/api/docs"
              className="inline-flex items-center gap-1 underline underline-offset-2"
            >
              interactive API reference <ArrowUpRightIcon className="size-3" />
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({
  number,
  title,
  intro,
}: {
  number: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs tracking-[0.14em] text-primary uppercase">
        Chapter {number}
      </p>
      <h2 className="mt-2 font-display text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
        {intro}
      </p>
    </div>
  );
}

function StepCard({
  number,
  title,
  body,
}: {
  number: string;
  title: string;
  body: React.ReactNode;
}) {
  return (
    <Card size="sm">
      <CardContent>
        <p className="font-mono text-xs text-primary">{number}</p>
        <h3 className="mt-2 font-heading font-medium">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{body}</p>
      </CardContent>
    </Card>
  );
}

function Callout({
  icon: Icon,
  title,
  body,
}: {
  icon: LucideIcon;
  title: string;
  body: React.ReactNode;
}) {
  return (
    <Card size="sm" className="bg-accent/50">
      <CardContent className="flex gap-3">
        <Icon className="mt-0.5 size-4 shrink-0 text-aqua" />
        <div>
          <h3 className="font-heading font-medium">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{body}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function NumberedStep({
  number,
  title,
  body,
}: {
  number: string;
  title: string;
  body: React.ReactNode;
}) {
  return (
    <li className="grid grid-cols-[2rem_1fr] gap-3">
      <span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
        {number}
      </span>
      <div className="pt-1">
        <h3 className="font-heading font-medium">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{body}</p>
      </div>
    </li>
  );
}

function RuleCard({ title, body }: { title: string; body: string }) {
  return (
    <Card size="sm">
      <CardContent>
        <h3 className="font-heading font-medium">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{body}</p>
      </CardContent>
    </Card>
  );
}

function Trouble({
  problem,
  solution,
}: {
  problem: string;
  solution: React.ReactNode;
}) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-[minmax(12rem,0.65fr)_1fr] sm:gap-6">
      <h3 className="text-sm font-medium">{problem}</h3>
      <p className="text-sm leading-6 text-muted-foreground">{solution}</p>
    </div>
  );
}
