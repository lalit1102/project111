"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteStream } from "../../services/deleteStream";
import { toast } from "sonner";

export function useDeleteStream() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (uniqueName: string) => deleteStream(uniqueName),
    onSuccess: () => {
      // Refresh the stream list table after deletion
      queryClient.invalidateQueries({ queryKey: ["mediamtx-paths"] });
      toast.success("Stream deleted successfully");
    },
    onError: (error) => {
      console.error("[useDeleteStream] Error deleting stream:", error);
      toast.error("Failed to delete stream");
    },
  });
}
