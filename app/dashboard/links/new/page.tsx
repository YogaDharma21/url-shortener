"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Loader2, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useUrlStore } from "@/stores/useUrlStore";
import { useUiStore } from "@/stores/useUiStore";

export default function NewLinkPage() {
    const router = useRouter();
    const { createUrl, isLoading } = useUrlStore();
    const { showSuccess, showError } = useUiStore();
    const [formData, setFormData] = useState({
        originalUrl: "",
        shortCode: "",
        title: "",
        description: "",
        tags: "",
        showBranding: true,
        countdownSeconds: 5,
        customMessage: "",
    });

    const handleChange = (field: string, value: string | boolean | number) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const tags = formData.tags
                ? formData.tags.split(",").map((t) => t.trim())
                : [];

            await createUrl({
                originalUrl: formData.originalUrl,
                shortCode: formData.shortCode || undefined,
                title: formData.title || undefined,
                description: formData.description || undefined,
                tags,
                interstitialSettings: {
                    showBranding: formData.showBranding,
                    countdownSeconds: formData.countdownSeconds,
                    customMessage: formData.customMessage || undefined,
                    showSafetyCheck: true,
                },
            });

            showSuccess("Link created", "Your shortened URL is ready");
            router.push("/dashboard/links");
        } catch {
            showError("Failed to create link", "Please try again");
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => router.back()}
                >
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                    <h1 className="text-3xl font-bold">Create New Link</h1>
                    <p className="text-muted-foreground">
                        Shorten a URL and customize the redirect experience
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Info */}
                <Card>
                    <CardHeader>
                        <CardTitle>Basic Information</CardTitle>
                        <CardDescription>
                            Enter the URL you want to shorten
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="originalUrl">Original URL *</Label>
                            <Input
                                id="originalUrl"
                                placeholder="https://example.com/very/long/url"
                                value={formData.originalUrl}
                                onChange={(e) =>
                                    handleChange("originalUrl", e.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="shortCode">Custom Short Code</Label>
                            <Input
                                id="shortCode"
                                placeholder="my-custom-link"
                                value={formData.shortCode}
                                onChange={(e) =>
                                    handleChange("shortCode", e.target.value)
                                }
                            />
                            <p className="text-xs text-muted-foreground">
                                Leave empty to auto-generate a short code
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="title">Title (optional)</Label>
                            <Input
                                id="title"
                                placeholder="My Awesome Link"
                                value={formData.title}
                                onChange={(e) =>
                                    handleChange("title", e.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">
                                Description (optional)
                            </Label>
                            <Textarea
                                id="description"
                                placeholder="A brief description of this link"
                                value={formData.description}
                                onChange={(e) =>
                                    handleChange("description", e.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="tags">Tags (comma-separated)</Label>
                            <Input
                                id="tags"
                                placeholder="marketing, social, campaign"
                                value={formData.tags}
                                onChange={(e) =>
                                    handleChange("tags", e.target.value)
                                }
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Interstitial Settings */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Settings className="h-5 w-5" />
                            Redirect Page Settings
                        </CardTitle>
                        <CardDescription>
                            Customize the interstitial page shown before
                            redirecting
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="showBranding">
                                    Show Branding
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    Display your brand on the redirect page
                                </p>
                            </div>
                            <Switch
                                id="showBranding"
                                checked={formData.showBranding}
                                onCheckedChange={(checked) =>
                                    handleChange("showBranding", checked)
                                }
                            />
                        </div>

                        {formData.showBranding && (
                            <div className="space-y-2">
                                <Label htmlFor="customMessage">
                                    Custom Message
                                </Label>
                                <Textarea
                                    id="customMessage"
                                    placeholder="You're being redirected to..."
                                    value={formData.customMessage}
                                    onChange={(e) =>
                                        handleChange(
                                            "customMessage",
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label>
                                Countdown Timer: {formData.countdownSeconds}{" "}
                                seconds
                            </Label>
                            <Slider
                                value={[formData.countdownSeconds]}
                                onValueChange={([value]) =>
                                    handleChange("countdownSeconds", value)
                                }
                                min={0}
                                max={30}
                                step={1}
                            />
                            <p className="text-xs text-muted-foreground">
                                Set to 0 to disable automatic redirect
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Submit */}
                <div className="flex gap-4">
                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Creating...
                            </>
                        ) : (
                            "Create Link"
                        )}
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.back()}
                    >
                        Cancel
                    </Button>
                </div>
            </form>
        </div>
    );
}
