import { create } from "zustand";

type AppType = "all" | "rtmp" | "srt";

interface StreamFilterState {
  search: string;
  app: AppType;

  setSearch: (value: string) => void;
  setApp: (value: AppType) => void;

  resetFilters: () => void;
}

export const useStreamFilterStore = create<StreamFilterState>((set) => ({
  search: "",
  app: "all",

  setSearch: (value) => set({ search: value }),
  setApp: (value) => set({ app: value }),

  resetFilters: () =>
    set({
      search: "",
      app: "all",
    }),
}));