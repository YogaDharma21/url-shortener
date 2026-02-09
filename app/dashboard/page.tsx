"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
    ArrowRight,
    BarChart3,
    Eye,
    Link as LinkIcon,
    Plus,
    QrCode,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { UrlCard } from "@/components/features/url-shortener/UrlCard";
import { useUrlStore } from "@/stores/useUrlStore";
import { useAnalyticsStore } from "@/stores/useAnalyticsStore";

export default function DashboardPage() {
    const { urls, fetchUrls, isLoading } = useUrlStore();
    const {
        overview,
        fetchOverview,
        isLoading: analyticsLoading,
    } = useAnalyticsStore();

    useEffect(() => {
        fetchUrls();
        fetchOverview();
    }, [fetchUrls, fetchOverview]);

    const stats = [
        {
            title: "Total Links",
            value: overview?.totalUrls || 0,
            icon: LinkIcon,
            color: "text-blue-500",
        },
        {
            title: "Total Clicks",
            value: overview?.totalClicks?.toLocaleString() || "0",
            icon: Eye,
            color: "text-green-500",
        },
        {
            title: "This Week",
            value: "2,456",
            icon: BarChart3,
            color: "text-purple-500",
        },
        {
            title: "QR Codes",
            value: "12",
            icon: QrCode,
            color: "text-orange-500",
        },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <p className="text-muted-foreground">
                        Welcome back! Here's an overview of your links.
                    </p>
                </div>
                <Link href="/dashboard/links/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        New Link
                    </Button>
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stat.value}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Recent Links */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Recent Links</h2>
                    <Link href="/dashboard/links">
                        <Button variant="ghost" size="sm">
                            View all
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {isLoading ? (
                        Array.from({ length: 3 }).map((_, i) => (
                            <Card key={i}>
                                <CardHeader>
                                    <div className="h-6 w-3/4 bg-muted animate-pulse rounded" />
                                </CardHeader>
                                <CardContent>
                                    <div className="h-4 w-full bg-muted animate-pulse rounded mb-2" />
                                    <div className="h-4 w-2/3 bg-muted animate-pulse rounded" />
                                </CardContent>
                            </Card>
                        ))
                    ) : urls.length > 0 ? (
                        urls
                            .slice(0, 3)
                            .map((url) => (
                                <UrlCard
                                    key={url.id}
                                    url={url}
                                    onEdit={() => {}}
                                    onDelete={() => {}}
                                    onViewQR={() => {}}
                                />
                            ))
                    ) : (
                        <Card className="col-span-3">
                            <CardContent className="flex flex-col items-center justify-center py-12">
                                <LinkIcon className="h-12 w-12 text-muted-foreground mb-4" />
                                <h3 className="text-lg font-semibold mb-2">
                                    No links yet
                                </h3>
                                <p className="text-muted-foreground mb-4">
                                    Create your first shortened link to get
                                    started
                                </p>
                                <Link href="/dashboard/links/new">
                                    <Button>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Create Link
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="hover:border-primary/50 transition-colors cursor-pointer">
                    <Link href="/dashboard/links/new">
                        <CardContent className="flex flex-col items-center justify-center py-6">
                            <Plus className="h-8 w-8 text-primary mb-2" />
                            <h3 className="font-semibold">Create New Link</h3>
                            <p className="text-sm text-muted-foreground text-center">
                                Shorten a new URL
                            </p>
                        </CardContent>
                    </Link>
                </Card>
                <Card className="hover:border-primary/50 transition-colors cursor-pointer">
                    <Link href="/dashboard/analytics">
                        <CardContent className="flex flex-col items-center justify-center py-6">
                            <BarChart3 className="h-8 w-8 text-primary mb-2" />
                            <h3 className="font-semibold">View Analytics</h3>
                            <p className="text-sm text-muted-foreground text-center">
                                See how your links are performing
                            </p>
                        </CardContent>
                    </Link>
                </Card>
                <Card className="hover:border-primary/50 transition-colors cursor-pointer">
                    <Link href="/dashboard/tags">
                        <CardContent className="flex flex-col items-center justify-center py-6">
                            <QrCode className="h-8 w-8 text-primary mb-2" />
                            <h3 className="font-semibold">Manage Tags</h3>
                            <p className="text-sm text-muted-foreground text-center">
                                Organize your links with tags
                            </p>
                        </CardContent>
                    </Link>
                </Card>
            </div>
        </div>
    );
}
