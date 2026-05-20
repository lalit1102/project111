import { create } from "zustand";

export type PlatformType = "srs" | "mediamtx";

interface PlatformStore {
  platform: PlatformType;
  setPlatform: (platform: PlatformType) => void;
}

export const usePlatformStore = create<PlatformStore>((set) => ({
  platform: "srs",
  setPlatform: (platform) => set({ platform }),
}));