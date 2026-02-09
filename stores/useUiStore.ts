"use client";

import { create } from "zustand";
import { Toast } from "@/lib/types";
import { toast } from "sonner";

interface UiState {
    sidebarCollapsed: boolean;
    mobileMenuOpen: boolean;

    // Actions
    toggleSidebar: () => void;
    setSidebarCollapsed: (collapsed: boolean) => void;
    toggleMobileMenu: () => void;
    closeMobileMenu: () => void;

    // Toast actions
    showToast: (title: string, description?: string, duration?: number) => void;
    showSuccess: (title: string, description?: string) => void;
    showError: (title: string, description?: string) => void;
    showWarning: (title: string, description?: string) => void;
}

export const useUiStore = create<UiState>((set) => ({
    sidebarCollapsed: false,
    mobileMenuOpen: false,

    toggleSidebar: () => {
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
    },

    setSidebarCollapsed: (collapsed: boolean) => {
        set({ sidebarCollapsed: collapsed });
    },

    toggleMobileMenu: () => {
        set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen }));
    },

    closeMobileMenu: () => {
        set({ mobileMenuOpen: false });
    },

    showToast: (title, description, duration) => {
        toast(title, {
            description,
            duration: duration || 3000,
        });
    },

    showSuccess: (title, description) => {
        toast.success(title, {
            description,
        });
    },

    showError: (title, description) => {
        toast.error(title, {
            description,
        });
    },

    showWarning: (title, description) => {
        toast.warning(title, {
            description,
        });
    },
}));
