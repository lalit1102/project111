import { create } from "zustand";

interface StreamFilterState {
  search: string;

  status: string;

  app: string;

  setSearch: (value: string) => void;

  setStatus: (value: string) => void;

  setApp: (value: string) => void;
}

export const useStreamFilterStore =
  create<StreamFilterState>((set) => ({
    search: "",

    status: "all",

    app: "all",

    setSearch: (value) =>
      set({ search: value }),

    setStatus: (value) =>
      set({ status: value }),

    setApp: (value) =>
      set({ app: value }),
  }));