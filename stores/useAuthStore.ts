import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User } from "@/lib/types";

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;

    // Actions
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, name: string) => Promise<void>;
    logout: () => void;
    updateUser: (user: Partial<User>) => void;
    setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            isLoading: false,

            login: async (email: string, password: string) => {
                set({ isLoading: true });
                try {
                    // Simulate API call - replace with actual auth logic
                    await new Promise((resolve) => setTimeout(resolve, 1000));

                    const user: User = {
                        id: "1",
                        email,
                        name: email.split("@")[0],
                        createdAt: new Date(),
                    };

                    set({
                        user,
                        isAuthenticated: true,
                        isLoading: false,
                    });
                } catch (error) {
                    set({ isLoading: false });
                    throw error;
                }
            },

            register: async (email: string, password: string, name: string) => {
                set({ isLoading: true });
                try {
                    // Simulate API call - replace with actual auth logic
                    await new Promise((resolve) => setTimeout(resolve, 1000));

                    const user: User = {
                        id: "1",
                        email,
                        name,
                        createdAt: new Date(),
                    };

                    set({
                        user,
                        isAuthenticated: true,
                        isLoading: false,
                    });
                } catch (error) {
                    set({ isLoading: false });
                    throw error;
                }
            },

            logout: () => {
                set({
                    user: null,
                    isAuthenticated: false,
                });
            },

            updateUser: (updates: Partial<User>) => {
                const { user } = get();
                if (user) {
                    set({ user: { ...user, ...updates } });
                }
            },

            setUser: (user: User | null) => {
                set({ user, isAuthenticated: !!user });
            },
        }),
        {
            name: "auth-storage",
        },
    ),
);
