import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ChatMessage, ThemeMode, UserRole } from "@/types";

interface AppState {
  activeRole: UserRole;
  theme: ThemeMode;
  resolvedTheme: "light" | "dark";
  sidebarCollapsed: boolean;
  sidebarMobileOpen: boolean;
  aiPanelOpen: boolean;
  chatMessages: ChatMessage[];
  selectedCareerId: string | null;

  setActiveRole: (role: UserRole) => void;
  setTheme: (theme: ThemeMode) => void;
  setResolvedTheme: (theme: "light" | "dark") => void;
  toggleSidebar: () => void;
  setSidebarMobileOpen: (open: boolean) => void;
  toggleAiPanel: () => void;
  setAiPanelOpen: (open: boolean) => void;
  addChatMessage: (message: ChatMessage) => void;
  setSelectedCareerId: (id: string | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      activeRole: "estudiante",
      theme: "system",
      resolvedTheme: "light",
      sidebarCollapsed: false,
      sidebarMobileOpen: false,
      aiPanelOpen: false,
      chatMessages: [],
      selectedCareerId: "career-isc",

      setActiveRole: (role) => set({ activeRole: role }),
      setTheme: (theme) => set({ theme }),
      setResolvedTheme: (resolvedTheme) => set({ resolvedTheme }),
      toggleSidebar: () =>
        set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setSidebarMobileOpen: (sidebarMobileOpen) => set({ sidebarMobileOpen }),
      toggleAiPanel: () => set((s) => ({ aiPanelOpen: !s.aiPanelOpen })),
      setAiPanelOpen: (aiPanelOpen) => set({ aiPanelOpen }),
      addChatMessage: (message) =>
        set((s) => ({ chatMessages: [...s.chatMessages, message] })),
      setSelectedCareerId: (selectedCareerId) => set({ selectedCareerId }),
    }),
    {
      name: "estellar-app",
      partialize: (state) => ({
        theme: state.theme,
        activeRole: state.activeRole,
        sidebarCollapsed: state.sidebarCollapsed,
        selectedCareerId: state.selectedCareerId,
      }),
    },
  ),
);
