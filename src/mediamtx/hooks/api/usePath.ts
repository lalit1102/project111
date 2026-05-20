"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { CreatePathPayload, EditPathPayload } from "../../types/mediamtx";
import { mediaMtxPathService } from "../../services/paths";

export function usePath() {
  const queryClient = useQueryClient();

  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ["mediamtx-paths"],
    queryFn: async () => {
      const response = await mediaMtxPathService.getPaths(0);
      return response.items || [];
    },
    refetchInterval: 3000,
    staleTime: 2000,
  });

  const createMutation = useMutation({
    mutationFn: (payload: CreatePathPayload) => mediaMtxPathService.createPath(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["mediamtx-paths"] }),
  });

  const removeMutation = useMutation({
    mutationFn: (name: string) => mediaMtxPathService.deletePath(name),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["mediamtx-paths"] }),
  });

  const modifyMutation = useMutation({
    mutationFn: ({ name, payload }: { name: string; payload: EditPathPayload }) =>
      mediaMtxPathService.editPath(name, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["mediamtx-paths"] }),
  });

  return {
    data,
    isLoading,
    isError,
    error: error instanceof Error ? error.message : null,
    isMutating: createMutation.isPending || removeMutation.isPending || modifyMutation.isPending,
    mutationError: (createMutation.error || removeMutation.error || modifyMutation.error)?.message || null,
    createNewPath: async (payload: CreatePathPayload, onSuccess?: () => void) => {
      await createMutation.mutateAsync(payload);
      onSuccess?.();
    },
    removePath: async (name: string, onSuccess?: () => void) => {
      await removeMutation.mutateAsync(name);
      onSuccess?.();
    },
    modifyPath: async (name: string, payload: EditPathPayload, onSuccess?: () => void) => {
      await modifyMutation.mutateAsync({ name, payload });
      onSuccess?.();
    },
  };
}
