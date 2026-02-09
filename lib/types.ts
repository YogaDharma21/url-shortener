// URL Types
export interface Url {
    id: string;
    originalUrl: string;
    shortCode: string;
    shortUrl: string;
    title?: string;
    description?: string;
    tags: string[];
    clickCount: number;
    createdAt: Date;
    updatedAt: Date;
    expiresAt?: Date;
    password?: string;
    isActive: boolean;
    userId: string;
    interstitialSettings?: InterstitialSettings;
}

export interface InterstitialSettings {
    showBranding: boolean;
    brandLogo?: string;
    brandName?: string;
    brandColor?: string;
    customMessage?: string;
    showSafetyCheck: boolean;
    countdownSeconds: number;
}

export type PartialInterstitialSettings = Partial<InterstitialSettings>;

export interface CreateUrlData {
    originalUrl: string;
    shortCode?: string;
    title?: string;
    description?: string;
    tags?: string[];
    expiresAt?: Date;
    password?: string;
    interstitialSettings?: PartialInterstitialSettings;
}

export interface UpdateUrlData {
    originalUrl?: string;
    shortCode?: string;
    title?: string;
    description?: string;
    tags?: string[];
    expiresAt?: Date;
    isActive?: boolean;
    interstitialSettings?: PartialInterstitialSettings;
}

// Analytics Types
export interface AnalyticsData {
    totalClicks: number;
    totalUrls: number;
    topUrls: Url[];
    clicksByDay: { date: string; clicks: number }[];
    clicksByCountry: { country: string; clicks: number }[];
    clicksByReferer: { referer: string; clicks: number }[];
}

export interface LinkAnalytics {
    urlId: string;
    totalClicks: number;
    uniqueVisitors: number;
    clicksByDay: { date: string; clicks: number }[];
    clicksByCountry: { country: string; clicks: number }[];
    clicksByReferer: { referer: string; clicks: number }[];
    deviceBreakdown: { device: string; percentage: number }[];
    browserBreakdown: { browser: string; percentage: number }[];
}

// User Types
export interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
    createdAt: Date;
    subscription?: Subscription;
}

export interface Subscription {
    plan: "free" | "pro" | "enterprise";
    status: "active" | "canceled" | "past_due";
    expiresAt: Date;
}

// Tag Types
export interface Tag {
    id: string;
    name: string;
    color: string;
    userId: string;
    createdAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

// UI State Types
export interface Toast {
    id: string;
    title: string;
    description?: string;
    type?: "default" | "success" | "error" | "warning";
    duration?: number;
}

export interface SidebarState {
    isOpen: boolean;
    collapsed: boolean;
}
