import { SelfBodyRes } from "@/api";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type User = SelfBodyRes["body"];

interface AuthState {
  user: User | null;
  setUser: (u: User | null) => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (u) => set({ user: u }),
    }),
    {
      name: "user",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
