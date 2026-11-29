"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import * as api from "@/lib/api/broadcast";
import { ApiError } from "@/lib/api/client";
import { useAuth } from "@/components/providers/auth-provider";

/* ----------------------------- lists ----------------------------- */

export function useBroadcasts() {
  const { token } = useAuth();
  return useQuery({
    queryKey: ["broadcasts"],
    queryFn: () => api.listLists().then((r) => r.lists),
    enabled: !!token,
  });
}

export function useCreateList() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (name: string) => api.createList(name),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["broadcasts"] });
      toast.success("List created");
    },
    onError: (err) =>
      toast.error("Couldn't create the list", {
        description: (err as Error).message,
      }),
  });
}

export function useDeleteList() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.deleteList(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["broadcasts"] });
      toast.success("Broadcast list deleted");
    },
    onError: (err) => {
      const description =
        err instanceof ApiError && err.status === 409
          ? "Cancel the list's pending or in-progress schedule, then try again."
          : (err as Error).message;
      toast.error("Couldn't delete the list", { description });
    },
  });
}

export function useCreateListWithMembers() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: { name: string; members: string[] }) =>
      api.createListWithMembers(input.name, input.members),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["broadcasts"] });
      toast.success("List created");
    },
    onError: (err) =>
      toastError(err, "Couldn't create the list"),
  });
}

export function useSelectableMembers() {
  const { token } = useAuth();
  return useQuery({
    queryKey: ["broadcast", "selectable-members"],
    queryFn: api.getSelectableMembers,
    enabled: !!token,
  });
}

/* --------------------------- members ----------------------------- */

export function useMembers(listId: number) {
  const { token } = useAuth();
  return useQuery({
    queryKey: ["broadcast", listId, "members"],
    queryFn: () => api.getMembers(listId).then((r) => r.members),
    enabled: !!token && Number.isFinite(listId),
  });
}

/** Tag/member imports resolve against WhatsApp, so 503 means "connect first". */
function toastError(err: unknown, title: string) {
  const description =
    err instanceof ApiError && err.isConnectionRequired
      ? "Connect a WhatsApp line first."
      : (err as Error).message;
  toast.error(title, { description });
}

function useMembersMutation<TVars, TResult = unknown>(
  listId: number,
  fn: (vars: TVars) => Promise<TResult>,
  errorTitle: string,
  onDone?: (result: TResult) => void,
) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: (result) => {
      qc.invalidateQueries({ queryKey: ["broadcast", listId, "members"] });
      onDone?.(result);
    },
    onError: (err) => toastError(err, errorTitle),
  });
}

export function useAddMember(listId: number) {
  return useMembersMutation<string>(
    listId,
    (jid) => api.addMember(listId, jid),
    "Couldn't add the member",
    () => toast.success("Member added"),
  );
}

export function useAddMembers(listId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (jids: string[]) => api.addMembersBatch(listId, jids),
    onSuccess: ({ addedCount, duplicateCount }) => {
      qc.invalidateQueries({ queryKey: ["broadcast", listId, "members"] });
      toast.success(
        duplicateCount
          ? `Added ${addedCount} members · ${duplicateCount} duplicate selections skipped`
          : `Added ${addedCount} members`,
      );
    },
    onError: (err) => {
      if (
        err instanceof ApiError &&
        err.status === 400 &&
        err.unavailableMembers?.length
      ) {
        toast.error("Some selected members are no longer available", {
          description:
            "Refresh the WhatsApp member list, then select the current people or groups and try again.",
        });
        return;
      }
      toastError(err, "Couldn't add the selected members");
    },
  });
}

export function useRemoveMember(listId: number) {
  return useMembersMutation<string>(
    listId,
    (jid) => api.removeMember(listId, jid),
    "Couldn't remove the member",
    () => toast.success("Member removed"),
  );
}

export function useAddByTag(listId: number) {
  return useMembersMutation<string, { count: number }>(
    listId,
    (tag) => api.addByTag(listId, tag),
    "Couldn't add by tag",
    (r) => {
      toast.success(`Added ${r.count} ${r.count === 1 ? "group" : "groups"}`);
    },
  );
}

export function useAddByMember(listId: number) {
  return useMembersMutation<string, { count: number }>(
    listId,
    (phone) => api.addByMember(listId, phone),
    "Couldn't add by group member",
    (r) => {
      toast.success(`Added ${r.count} ${r.count === 1 ? "group" : "groups"}`);
    },
  );
}

export function useRemoveByTag(listId: number) {
  return useMembersMutation<string, { count: number }>(
    listId,
    (tag) => api.removeByTag(listId, tag),
    "Couldn't remove groups by description",
    ({ count }) =>
      toast.success(`Removed ${count} ${count === 1 ? "group" : "groups"}`),
  );
}

export function useRemoveByMember(listId: number) {
  return useMembersMutation<string, { count: number }>(
    listId,
    (phone) => api.removeByMember(listId, phone),
    "Couldn't remove groups by participant",
    ({ count }) =>
      toast.success(`Removed ${count} ${count === 1 ? "group" : "groups"}`),
  );
}

/* --------------------------- content ----------------------------- */

export function useContent(listId: number) {
  const { token } = useAuth();
  return useQuery({
    queryKey: ["broadcast", listId, "content"],
    queryFn: () =>
      api
        .getContent(listId)
        .then((response) => response?.content ?? null),
    enabled: !!token && Number.isFinite(listId),
  });
}

export function useSetContent(listId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (contentText: string) => api.setContent(listId, contentText),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["broadcast", listId, "content"] });
      toast.success("Message saved");
    },
    onError: (err) =>
      toast.error("Couldn't save the message", {
        description: (err as Error).message,
      }),
  });
}
