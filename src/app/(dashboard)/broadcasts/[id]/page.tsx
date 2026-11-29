"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeftIcon,
  CalendarClockIcon,
  Loader2Icon,
  PlugZapIcon,
  RefreshCwIcon,
  UserPlusIcon,
  XIcon,
} from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { CopyButton } from "@/components/common/copy-button";
import { ErrorState } from "@/components/common/query-states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddByMember,
  useAddByTag,
  useAddMember,
  useAddMembers,
  useBroadcasts,
  useContent,
  useMembers,
  useRemoveMember,
  useRemoveByMember,
  useRemoveByTag,
  useSelectableMembers,
  useSetContent,
} from "@/hooks/use-broadcasts";
import { ApiError } from "@/lib/api/client";
import { cn, formatJid } from "@/lib/utils";

export default function BroadcastDetailPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);
  const { data: lists } = useBroadcasts();
  const list = lists?.find((l) => l.id === id);

  if (!Number.isFinite(id)) {
    return (
      <ErrorState error={new Error("That broadcast list doesn't exist.")} />
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Link
          href="/broadcasts"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon className="size-4" />
          Broadcasts
        </Link>
        <PageHeader
          eyebrow="Dispatch · Broadcast"
          title={list?.name ?? `List #${id}`}
          description="Manage who receives this broadcast and what it says."
          actions={
            <Button asChild size="sm" variant="outline">
              <Link href={`/schedules?list=${id}`}>
                <CalendarClockIcon />
                Schedule a send
              </Link>
            </Button>
          }
        />
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <MembersCard listId={id} />
        <MessageCard listId={id} />
      </div>
    </div>
  );
}

function MembersCard({ listId }: { listId: number }) {
  const { data: members, isLoading, isError, error, refetch } =
    useMembers(listId);
  const addMember = useAddMember(listId);
  const addMembers = useAddMembers(listId);
  const addByTag = useAddByTag(listId);
  const addByMember = useAddByMember(listId);
  const removeByTag = useRemoveByTag(listId);
  const removeByMember = useRemoveByMember(listId);
  const removeMember = useRemoveMember(listId);
  const selectable = useSelectableMembers();
  const [selected, setSelected] = useState<string[]>([]);
  const existingMembers = useMemo(() => new Set(members ?? []), [members]);
  const selectableMembers = useMemo(
    () => [
      ...(selectable.data?.contacts ?? []),
      ...(selectable.data?.groups ?? []),
    ],
    [selectable.data],
  );
  const [memberSearch, setMemberSearch] = useState("");
  const [memberType, setMemberType] = useState<"all" | "contact" | "group">(
    "all",
  );
  const visibleSelectableMembers = useMemo(() => {
    const query = memberSearch.trim().toLocaleLowerCase();
    return selectableMembers.filter((member) => {
      if (memberType !== "all" && member.type !== memberType) return false;
      if (!query) return true;
      return [member.name, member.jid, member.description ?? ""].some((value) =>
        value.toLocaleLowerCase().includes(query),
      );
    });
  }, [memberSearch, memberType, selectableMembers]);
  const selectedAvailable = selected.filter(
    (jid) => !existingMembers.has(jid),
  );
  const needsConnection =
    selectable.error instanceof ApiError &&
    selectable.error.isConnectionRequired;

  function toggleSelection(jid: string) {
    setSelected((current) => {
      if (current.includes(jid)) {
        return current.filter((item) => item !== jid);
      }
      if (current.length >= 500) return current;
      return [...current, jid];
    });
  }

  function addSelected() {
    addMembers.mutate(selectedAvailable, {
      onSuccess: () => setSelected([]),
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Members</CardTitle>
        <CardDescription>Everyone who receives this broadcast.</CardDescription>
        <CardAction>
          <Badge variant="secondary">{members?.length ?? 0}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-1.5">
          <Label htmlFor="manual-member-jid">Add by number or WhatsApp ID</Label>
          <AddField
            id="manual-member-jid"
            placeholder="2348012345678"
            buttonLabel="Add"
            pending={addMember.isPending}
            onSubmit={(value, clear) =>
              addMember.mutate(value, { onSuccess: clear })
            }
          />
          <p className="text-xs text-muted-foreground">
            A phone with country code, or a full WhatsApp JID.
          </p>
        </div>

        <section className="space-y-3 rounded-lg border border-border/70 bg-muted/30 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-medium">Choose from WhatsApp</h3>
              <p className="text-xs text-muted-foreground">
                Select people or groups, then add them together.
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => selectable.refetch()}
              disabled={selectable.isFetching}
              aria-label="Refresh WhatsApp contacts and groups"
            >
              <RefreshCwIcon
                className={cn(selectable.isFetching && "animate-spin")}
              />
              Refresh
            </Button>
          </div>

          {selectable.isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-9 w-full" />
              <Skeleton className="h-9 w-full" />
              <Skeleton className="h-9 w-full" />
            </div>
          ) : selectable.isError ? (
            <p className="text-sm text-muted-foreground" role="status">
              {needsConnection
                ? "Connect your WhatsApp line to browse contacts and groups."
                : `Couldn't load contacts and groups: ${selectable.error.message}`}
            </p>
          ) : selectableMembers.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No contacts or groups available.
            </p>
          ) : (
            <>
              <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
                <Label htmlFor="member-search" className="sr-only">
                  Search WhatsApp contacts and groups
                </Label>
                <Input
                  id="member-search"
                  type="search"
                  value={memberSearch}
                  onChange={(event) => setMemberSearch(event.target.value)}
                  placeholder="Search people and groups"
                />
                <Label htmlFor="member-type" className="sr-only">
                  Filter by type
                </Label>
                <select
                  id="member-type"
                  value={memberType}
                  onChange={(event) =>
                    isMemberType(event.target.value) &&
                    setMemberType(event.target.value)
                  }
                  className="h-9 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <option value="all">People and groups</option>
                  <option value="contact">People only</option>
                  <option value="group">Groups only</option>
                </select>
              </div>
              <div className="max-h-64 divide-y divide-border overflow-y-auto rounded-md border border-border bg-background">
                {visibleSelectableMembers.map((member) => {
                  const alreadyAdded = existingMembers.has(member.jid);
                  const checked = selected.includes(member.jid);
                  const atLimit = selected.length >= 500 && !checked;

                  return (
                    <label
                      key={member.jid}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 text-sm",
                        alreadyAdded
                          ? "cursor-not-allowed opacity-50"
                          : "cursor-pointer hover:bg-muted/50",
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={alreadyAdded || atLimit || addMembers.isPending}
                        onChange={() => toggleSelection(member.jid)}
                        className="size-4 accent-primary"
                      />
                      <span className="min-w-0 flex-1 truncate">
                        <span className="block truncate font-medium">
                          {member.name || member.jid}
                        </span>
                        <span className="block truncate font-mono text-xs text-muted-foreground">
                          {member.type === "group" ? "Group" : "Person"}
                          {member.type === "group" &&
                          member.participantCount !== undefined
                            ? ` · ${member.participantCount} members`
                            : ""}
                        </span>
                      </span>
                      {alreadyAdded && (
                        <span className="shrink-0 text-xs text-muted-foreground">
                          Added
                        </span>
                      )}
                    </label>
                  );
                })}
                {visibleSelectableMembers.length === 0 && (
                  <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                    No {memberType === "all" ? "members" : `${memberType}s`} match
                    this search.
                  </p>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-muted-foreground">
                  {selected.length} selected
                  {selectedAvailable.length !== selected.length &&
                    ` · ${selected.length - selectedAvailable.length} already added`}
                  {selected.length >= 500 && " · 500 selection maximum"}
                </p>
                <Button
                  type="button"
                  size="sm"
                  onClick={addSelected}
                  disabled={selectedAvailable.length === 0 || addMembers.isPending}
                >
                  {addMembers.isPending ? (
                    <Loader2Icon className="animate-spin" />
                  ) : (
                    <UserPlusIcon />
                  )}
                  Add selected
                </Button>
              </div>
            </>
          )}
        </section>

        {/* Imports resolve against WhatsApp — they need a linked line. */}
        <div className="space-y-3 rounded-lg border border-border/70 bg-muted/30 p-3">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <PlugZapIcon className="size-3.5" />
            Import from WhatsApp — requires a connected line.
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="add-groups-by-tag" className="text-xs">
              Add groups by description tag
            </Label>
            <AddField
              id="add-groups-by-tag"
              placeholder="e.g. #Mimi"
              buttonLabel="Import"
              pending={addByTag.isPending}
              onSubmit={(value, clear) =>
                addByTag.mutate(value, { onSuccess: clear })
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="add-groups-by-participant" className="text-xs">
              Add groups containing a person
            </Label>
            <AddField
              id="add-groups-by-participant"
              placeholder="Phone number with country code"
              buttonLabel="Import"
              pending={addByMember.isPending}
              onSubmit={(value, clear) =>
                addByMember.mutate(value, { onSuccess: clear })
              }
            />
          </div>
        </div>

        <div className="space-y-3 rounded-lg border border-border/70 bg-muted/30 p-3">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <PlugZapIcon className="size-3.5" />
            Remove matching groups — requires a connected line.
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="remove-groups-by-tag" className="text-xs">
              By group description tag
            </Label>
            <AddField
              id="remove-groups-by-tag"
              placeholder="e.g. #Mimi"
              buttonLabel="Remove"
              pending={removeByTag.isPending}
              onSubmit={(value, clear) =>
                removeByTag.mutate(value, { onSuccess: clear })
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="remove-groups-by-participant" className="text-xs">
              By group participant
            </Label>
            <AddField
              id="remove-groups-by-participant"
              placeholder="Phone number with country code"
              buttonLabel="Remove"
              pending={removeByMember.isPending}
              onSubmit={(value, clear) =>
                removeByMember.mutate(value, { onSuccess: clear })
              }
            />
          </div>
        </div>

        {/* Member list */}
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        ) : isError ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : !members || members.length === 0 ? (
          <p className="py-2 text-sm text-muted-foreground">No members yet.</p>
        ) : (
          <ul className="max-h-80 divide-y divide-border overflow-y-auto">
            {members.map((jid) => (
              <li
                key={jid}
                className="flex items-center justify-between gap-2 py-2"
              >
                <span className="truncate font-mono text-sm">
                  {formatJid(jid)}
                </span>
                <div className="flex shrink-0 items-center">
                  <CopyButton value={jid} label="Copy JID" />
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="text-muted-foreground hover:text-destructive"
                    onClick={() => removeMember.mutate(jid)}
                    disabled={removeMember.isPending}
                    aria-label={`Remove ${jid}`}
                  >
                    <XIcon />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function MessageCard({ listId }: { listId: number }) {
  const { data: content, isLoading, isError, error, refetch } =
    useContent(listId);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Message</CardTitle>
        <CardDescription>
          The content delivered to everyone on this list.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading ? (
          <Skeleton className="h-32 w-full" />
        ) : isError ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : (
          <MessageEditor
            key={content?.id ?? "empty"}
            listId={listId}
            initialText={content?.text_content ?? ""}
            mediaUrl={content?.media_url ?? null}
          />
        )}
      </CardContent>
    </Card>
  );
}

function MessageEditor({
  listId,
  initialText,
  mediaUrl,
}: {
  listId: number;
  initialText: string;
  mediaUrl: string | null;
}) {
  const save = useSetContent(listId);
  const [text, setText] = useState(initialText);
  const dirty = text !== initialText;
  const hasMessage = !!initialText.trim() || !!mediaUrl;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save.mutate(text);
      }}
      className="space-y-4"
    >
      {!hasMessage && (
        <div className="rounded-lg border border-dashed border-border bg-muted/30 px-3 py-4 text-sm text-muted-foreground">
          No message
        </div>
      )}
      <div className="space-y-1.5">
        <Label htmlFor="messageText">Text</Label>
        <Textarea
          id="messageText"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          className="min-h-40"
          placeholder="Hi! Here's our update for this week…"
        />
      </div>

      {mediaUrl && (
        <p className="truncate text-xs text-muted-foreground">
          Media attached:{" "}
          <a
            href={mediaUrl}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-foreground"
          >
            {mediaUrl}
          </a>
        </p>
      )}

      <div className="flex justify-end">
        <Button type="submit" disabled={!dirty || save.isPending}>
          {save.isPending && <Loader2Icon className="animate-spin" />}
          Save message
        </Button>
      </div>
    </form>
  );
}

/** A single-field add row used for members, labels, and group imports. */
function AddField({
  id,
  placeholder,
  buttonLabel,
  pending,
  onSubmit,
}: {
  id: string;
  placeholder: string;
  buttonLabel: string;
  pending: boolean;
  onSubmit: (value: string, clear: () => void) => void;
}) {
  const [value, setValue] = useState("");
  const submit = () => {
    const v = value.trim();
    if (v) onSubmit(v, () => setValue(""));
  };

  return (
    <div className="flex gap-2">
      <Input
        id={id}
        value={value}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            submit();
          }
        }}
      />
      <Button
        type="button"
        variant="outline"
        onClick={submit}
        disabled={pending || !value.trim()}
      >
        {pending ? <Loader2Icon className="animate-spin" /> : <UserPlusIcon />}
        {buttonLabel}
      </Button>
    </div>
  );
}

function isMemberType(value: string): value is "all" | "contact" | "group" {
  return value === "all" || value === "contact" || value === "group";
}
