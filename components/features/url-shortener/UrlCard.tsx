"use client";

import { useState } from "react";
import {
    Calendar,
    Clock,
    ExternalLink,
    MoreHorizontal,
    QrCode,
    Trash2,
    Pencil,
    Eye,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CopyCard } from "@/components/shared/CopyButton";
import { Url } from "@/lib/types";

interface UrlCardProps {
    url: Url;
    onEdit: (url: Url) => void;
    onDelete: (id: string) => void;
    onViewQR: (url: Url) => void;
}

export function UrlCard({ url, onEdit, onDelete, onViewQR }: UrlCardProps) {
    return (
        <Card className="group hover:border-primary/50 transition-colors">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="space-y-1">
                        {url.title && (
                            <CardTitle className="text-lg font-semibold">
                                {url.title}
                            </CardTitle>
                        )}
                        <CopyCard url={url.shortUrl} label="Short URL" />
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onEdit(url)}>
                                <Pencil className="mr-2 h-4 w-4" />
                                Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onViewQR(url)}>
                                <QrCode className="mr-2 h-4 w-4" />
                                QR Code
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                                <a
                                    href={url.originalUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <ExternalLink className="mr-2 h-4 w-4" />
                                    Visit Original
                                </a>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                onClick={() => onDelete(url.id)}
                                className="text-destructive focus:text-destructive"
                            >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <p className="text-xs text-muted-foreground">
                        Original URL
                    </p>
                    <p
                        className="text-sm text-muted-foreground truncate"
                        title={url.originalUrl}
                    >
                        {url.originalUrl}
                    </p>
                </div>

                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>
                                {new Date(url.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">
                                {url.clickCount}
                            </span>
                            <span className="text-muted-foreground">
                                clicks
                            </span>
                        </div>
                    </div>
                </div>

                {url.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                        {url.tags.map((tag) => (
                            <Badge
                                key={tag}
                                variant="secondary"
                                className="text-xs"
                            >
                                {tag}
                            </Badge>
                        ))}
                    </div>
                )}

                {!url.isActive && (
                    <Badge variant="destructive" className="mt-2">
                        Inactive
                    </Badge>
                )}
            </CardContent>
        </Card>
    );
}
