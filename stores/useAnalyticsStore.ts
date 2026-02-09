import { create } from "zustand";
import { AnalyticsData, LinkAnalytics } from "@/lib/types";

interface AnalyticsState {
    overview: AnalyticsData | null;
    linkAnalytics: LinkAnalytics | null;
    isLoading: boolean;
    error: string | null;

    // Actions
    fetchOverview: () => Promise<void>;
    fetchLinkAnalytics: (urlId: string) => Promise<void>;
    clearError: () => void;
}

// Mock analytics data
const mockOverview: AnalyticsData = {
    totalClicks: 45892,
    totalUrls: 156,
    topUrls: [],
    clicksByDay: [
        { date: "2024-01-01", clicks: 1200 },
        { date: "2024-01-02", clicks: 1350 },
        { date: "2024-01-03", clicks: 1100 },
        { date: "2024-01-04", clicks: 1450 },
        { date: "2024-01-05", clicks: 1600 },
        { date: "2024-01-06", clicks: 1800 },
        { date: "2024-01-07", clicks: 1700 },
    ],
    clicksByCountry: [
        { country: "United States", clicks: 18500 },
        { country: "United Kingdom", clicks: 8200 },
        { country: "Germany", clicks: 4500 },
        { country: "Canada", clicks: 3800 },
        { country: "France", clicks: 2900 },
        { country: "Other", clicks: 7992 },
    ],
    clicksByReferer: [
        { referer: "Direct", clicks: 22000 },
        { referer: "Twitter", clicks: 8500 },
        { referer: "Facebook", clicks: 6200 },
        { referer: "LinkedIn", clicks: 4500 },
        { referer: "Email", clicks: 4692 },
    ],
};

const mockLinkAnalytics: LinkAnalytics = {
    urlId: "1",
    totalClicks: 1234,
    uniqueVisitors: 987,
    clicksByDay: [
        { date: "2024-01-01", clicks: 100 },
        { date: "2024-01-02", clicks: 120 },
        { date: "2024-01-03", clicks: 150 },
        { date: "2024-01-04", clicks: 180 },
        { date: "2024-01-05", clicks: 200 },
        { date: "2024-01-06", clicks: 220 },
        { date: "2024-01-07", clicks: 264 },
    ],
    clicksByCountry: [
        { country: "United States", clicks: 500 },
        { country: "United Kingdom", clicks: 200 },
        { country: "Germany", clicks: 150 },
        { country: "Canada", clicks: 120 },
        { country: "Other", clicks: 264 },
    ],
    clicksByReferer: [
        { referer: "Twitter", clicks: 400 },
        { referer: "Facebook", clicks: 300 },
        { referer: "LinkedIn", clicks: 250 },
        { referer: "Direct", clicks: 284 },
    ],
    deviceBreakdown: [
        { device: "Desktop", percentage: 55 },
        { device: "Mobile", percentage: 38 },
        { device: "Tablet", percentage: 7 },
    ],
    browserBreakdown: [
        { browser: "Chrome", percentage: 62 },
        { browser: "Safari", percentage: 22 },
        { browser: "Firefox", percentage: 8 },
        { browser: "Edge", percentage: 5 },
        { browser: "Other", percentage: 3 },
    ],
};

export const useAnalyticsStore = create<AnalyticsState>((set) => ({
    overview: null,
    linkAnalytics: null,
    isLoading: false,
    error: null,

    fetchOverview: async () => {
        set({ isLoading: true, error: null });
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 500));
            set({ overview: mockOverview, isLoading: false });
        } catch {
            set({ error: "Failed to fetch analytics", isLoading: false });
        }
    },

    fetchLinkAnalytics: async (urlId: string) => {
        set({ isLoading: true, error: null });
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 500));
            set({ linkAnalytics: mockLinkAnalytics, isLoading: false });
        } catch {
            set({ error: "Failed to fetch link analytics", isLoading: false });
        }
    },

    clearError: () => {
        set({ error: null });
    },
}));
