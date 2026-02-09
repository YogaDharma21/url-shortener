"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Plus,
    Search,
    Trash2,
    MoreHorizontal,
    QrCode,
    Edit,
    ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { UrlCard } from "@/components/features/url-shortener/UrlCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { useUrlStore } from "@/stores/useUrlStore";
import { useUiStore } from "@/stores/useUiStore";
import { Url } from "@/lib/types";

export default function LinksPage() {
    const router = useRouter();
    const { urls, fetchUrls, deleteUrl, isLoading } = useUrlStore();
    const { showSuccess, showError } = useUiStore();
    const [searchQuery, setSearchQuery] = useState("");
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [urlToDelete, setUrlToDelete] = useState<Url | null>(null);
    const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

    useEffect(() => {
        fetchUrls();
    }, [fetchUrls]);

    const filteredUrls = urls.filter(
        (url) =>
            url.originalUrl.toLowerCase().includes(searchQuery.toLowerCase()) ||
            url.shortCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
            url.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            url.tags.some((tag) =>
                tag.toLowerCase().includes(searchQuery.toLowerCase()),
            ),
    );

    const handleDelete = async () => {
        if (!urlToDelete) return;

        try {
            await deleteUrl(urlToDelete.id);
            showSuccess(
                "Link deleted",
                "The link has been removed successfully",
            );
            setDeleteDialogOpen(false);
            setUrlToDelete(null);
        } catch {
            showError("Failed to delete", "Please try again later");
        }
    };

    const openDeleteDialog = (url: Url) => {
        setUrlToDelete(url);
        setDeleteDialogOpen(true);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Links</h1>
                    <p className="text-muted-foreground">
                        Manage and track all your shortened links
                    </p>
                </div>
                <Link href="/dashboard/links/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        New Link
                    </Button>
                </Link>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search links..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                </div>
            </div>

            {/* Links Display */}
            {isLoading ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Card key={i}>
                            <CardHeader>
                                <div className="h-6 w-3/4 bg-muted animate-pulse rounded" />
                            </CardHeader>
                            <CardContent>
                                <div className="h-4 w-full bg-muted animate-pulse rounded mb-2" />
                                <div className="h-4 w-2/3 bg-muted animate-pulse rounded" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : filteredUrls.length === 0 ? (
                <EmptyState
                    icon={Search}
                    title="No links found"
                    description={
                        searchQuery
                            ? "No links match your search criteria"
                            : "Create your first shortened link to get started"
                    }
                    action={
                        searchQuery
                            ? undefined
                            : {
                                  label: "Create Link",
                                  onClick: () =>
                                      router.push("/dashboard/links/new"),
                              }
                    }
                />
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredUrls.map((url) => (
                        <UrlCard
                            key={url.id}
                            url={url}
                            onEdit={() =>
                                router.push(`/dashboard/links/${url.id}`)
                            }
                            onDelete={() => openDeleteDialog(url)}
                            onViewQR={() =>
                                router.push(`/dashboard/links/${url.id}/qr`)
                            }
                        />
                    ))}
                </div>
            )}

            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Link</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete this link? This
                            action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    {urlToDelete && (
                        <div className="py-4">
                            <p className="font-medium">
                                {urlToDelete.shortUrl}
                            </p>
                            <p className="text-sm text-muted-foreground truncate">
                                {urlToDelete.originalUrl}
                            </p>
                        </div>
                    )}
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setDeleteDialogOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button variant="destructive" onClick={handleDelete}>
                            Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
