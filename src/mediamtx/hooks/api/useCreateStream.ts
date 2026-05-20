"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createStream } from "../../services/createStream";

export function useCreateStream() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      uniqueName,
      body,
    }: {
      uniqueName: string;
      body: { source: string; runOnInit: string };
    }) => createStream(uniqueName, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mediamtx-paths"] });
    },
  });
}
