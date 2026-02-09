"use client";

import { useState } from "react";
import { ArrowRight, Loader2, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { useUrlStore } from "@/stores/useUrlStore";

interface UrlInputFormProps {
    onSuccess?: () => void;
}

export function UrlInputForm({ onSuccess }: UrlInputFormProps) {
    const [url, setUrl] = useState("");
    const [customCode, setCustomCode] = useState("");
    const { createUrl, isLoading } = useUrlStore();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!url) return;

        try {
            await createUrl({
                originalUrl: url,
                shortCode: customCode || undefined,
            });
            setUrl("");
            setCustomCode("");
            onSuccess?.();
        } catch (error) {
            console.error("Failed to create URL:", error);
        }
    };

    return (
        <Card className="w-full max-w-2xl mx-auto">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl">Shorten Your URL</CardTitle>
                <CardDescription>
                    Paste a long URL below to get a shortened version
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="url"
                                placeholder="https://example.com/very/long/url..."
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                className="pl-10"
                                required
                            />
                        </div>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <>
                                    Shorten
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </>
                            )}
                        </Button>
                    </div>

                    <div className="flex gap-2">
                        <Input
                            placeholder="Custom code (optional)"
                            value={customCode}
                            onChange={(e) => setCustomCode(e.target.value)}
                            className="flex-1"
                        />
                    </div>

                    <p className="text-xs text-muted-foreground text-center">
                        By shortening the URL, you agree to our Terms of Service
                        and Privacy Policy
                    </p>
                </form>
            </CardContent>
        </Card>
    );
}
