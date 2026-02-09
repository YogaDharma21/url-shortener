import { create } from "zustand";
import { Url, CreateUrlData, UpdateUrlData } from "@/lib/types";

interface UrlState {
    urls: Url[];
    selectedUrl: Url | null;
    isLoading: boolean;
    error: string | null;

    // Actions
    fetchUrls: () => Promise<void>;
    createUrl: (data: CreateUrlData) => Promise<Url>;
    updateUrl: (id: string, data: UpdateUrlData) => Promise<void>;
    deleteUrl: (id: string) => Promise<void>;
    selectUrl: (url: Url | null) => void;
    clearError: () => void;
}

// Mock data for demo purposes
const mockUrls: Url[] = [
    {
        id: "1",
        originalUrl: "https://example.com/very/long/url/that/needs/shortening",
        shortCode: "abc123",
        shortUrl: "http://localhost:3000/abc123",
        title: "Example Link",
        tags: ["demo", "example"],
        clickCount: 1234,
        createdAt: new Date("2024-01-01"),
        updatedAt: new Date("2024-01-01"),
        isActive: true,
        userId: "1",
        interstitialSettings: {
            showBranding: true,
            brandName: "My Brand",
            countdownSeconds: 5,
            showSafetyCheck: true,
        },
    },
    {
        id: "2",
        originalUrl: "https://github.com/vercel/next.js",
        shortCode: "nextjs",
        shortUrl: "http://localhost:3000/nextjs",
        title: "Next.js Repository",
        tags: ["tech", "react"],
        clickCount: 5678,
        createdAt: new Date("2024-01-15"),
        updatedAt: new Date("2024-01-15"),
        isActive: true,
        userId: "1",
    },
    {
        id: "3",
        originalUrl: "https://www.typescriptlang.org/",
        shortCode: "ts",
        shortUrl: "http://localhost:3000/ts",
        tags: ["typescript", "dev"],
        clickCount: 890,
        createdAt: new Date("2024-02-01"),
        updatedAt: new Date("2024-02-01"),
        isActive: true,
        userId: "1",
    },
];

export const useUrlStore = create<UrlState>((set, get) => ({
    urls: [],
    selectedUrl: null,
    isLoading: false,
    error: null,

    fetchUrls: async () => {
        set({ isLoading: true, error: null });
        try {
            // Simulate API call - replace with actual API
            await new Promise((resolve) => setTimeout(resolve, 500));
            set({ urls: mockUrls, isLoading: false });
        } catch {
            set({ error: "Failed to fetch URLs", isLoading: false });
        }
    },

    createUrl: async (data: CreateUrlData) => {
        set({ isLoading: true, error: null });
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 500));

            const shortCode =
                data.shortCode || Math.random().toString(36).substring(2, 8);
            const newUrl: Url = {
                id: Date.now().toString(),
                originalUrl: data.originalUrl,
                shortCode,
                shortUrl: `http://localhost:3000/${shortCode}`,
                title: data.title,
                description: data.description,
                tags: data.tags || [],
                clickCount: 0,
                createdAt: new Date(),
                updatedAt: new Date(),
                expiresAt: data.expiresAt,
                password: data.password,
                isActive: true,
                userId: "1",
                interstitialSettings:
                    data.interstitialSettings as Url["interstitialSettings"],
            };

            set((state) => ({
                urls: [...state.urls, newUrl],
                isLoading: false,
            }));

            return newUrl;
        } catch {
            set({ error: "Failed to create URL", isLoading: false });
            throw new Error("Failed to create URL");
        }
    },

    updateUrl: async (id: string, data: UpdateUrlData) => {
        set({ isLoading: true, error: null });
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 500));

            const state = get();
            const updatedUrls = state.urls.map((url) =>
                url.id === id
                    ? {
                          ...url,
                          ...data,
                          updatedAt: new Date(),
                      }
                    : url,
            );

            set({
                urls: updatedUrls,
                isLoading: false,
            });
        } catch {
            set({ error: "Failed to update URL", isLoading: false });
            throw new Error("Failed to update URL");
        }
    },

    deleteUrl: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 500));

            const state = get();
            set({
                urls: state.urls.filter((url) => url.id !== id),
                selectedUrl:
                    state.selectedUrl?.id === id ? null : state.selectedUrl,
                isLoading: false,
            });
        } catch {
            set({ error: "Failed to delete URL", isLoading: false });
            throw new Error("Failed to delete URL");
        }
    },

    selectUrl: (url: Url | null) => {
        set({ selectedUrl: url });
    },

    clearError: () => {
        set({ error: null });
    },
}));
