"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import * as api from "@/lib/api/admin";
import * as betaApi from "@/lib/api/beta";
import type { AdminScheduleStatus } from "@/lib/types";
import type {
  BetaApplicationDecision,
  BetaWaitlistDecision,
} from "@/lib/types";
import { useAuth } from "@/components/providers/auth-provider";

export function useAdminOverview() {
  const { token } = useAuth();
  return useQuery({
    queryKey: ["admin", "overview"],
    queryFn: api.getAdminOverview,
    enabled: !!token,
    refetchInterval: 30_000,
  });
}

export function useAdminUsers(offset: number, enabled: boolean) {
  return useQuery({
    queryKey: ["admin", "users", offset],
    queryFn: () => api.getAdminUsers(offset),
    enabled,
  });
}

export function useAdminEmailSubscribers(offset: number, enabled: boolean) {
  return useQuery({
    queryKey: ["admin", "email-subscribers", offset],
    queryFn: () => api.getAdminEmailSubscribers(offset),
    enabled,
  });
}

export function useAdminSchedules(
  offset: number,
  status: AdminScheduleStatus | undefined,
  enabled: boolean,
) {
  return useQuery({
    queryKey: ["admin", "schedules", status ?? "all", offset],
    queryFn: () => api.getAdminSchedules(offset, status),
    enabled,
  });
}

export function useAdminBetaApplications(offset: number, enabled: boolean) {
  return useQuery({
    queryKey: ["admin", "beta", "applications", offset],
    queryFn: () => betaApi.getAdminBetaApplications(offset),
    enabled,
  });
}

export function useAdminBetaWaitlist(offset: number, enabled: boolean) {
  return useQuery({
    queryKey: ["admin", "beta", "waitlist", offset],
    queryFn: () => betaApi.getAdminBetaWaitlist(offset),
    enabled,
  });
}

export function useDecideAdminBetaApplication() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      userId,
      decision,
    }: {
      userId: number | string;
      decision: BetaApplicationDecision;
    }) => betaApi.decideAdminBetaApplication(userId, decision),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin"] });
    },
  });
}

export function useDecideAdminBetaWaitlistEntry() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      entryId,
      decision,
    }: {
      entryId: number | string;
      decision: BetaWaitlistDecision;
    }) => betaApi.decideAdminBetaWaitlistEntry(entryId, decision),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin"] });
    },
  });
}
