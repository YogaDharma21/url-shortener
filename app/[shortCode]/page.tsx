"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    ArrowRight,
    Clock,
    Shield,
    ShieldAlert,
    ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface LinkData {
    originalUrl: string;
    shortCode: string;
    interstitialSettings?: {
        showBranding: boolean;
        brandName?: string;
        brandLogo?: string;
        customMessage?: string;
        countdownSeconds: number;
        showSafetyCheck: boolean;
    };
}

export default function InterstitialPage() {
    const params = useParams();
    const router = useRouter();
    const [linkData, setLinkData] = useState<LinkData | null>(null);
    const [countdown, setCountdown] = useState(5);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching link data
        const fetchLinkData = async () => {
            setIsLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 500));

            // Mock data - replace with actual API call
            setLinkData({
                originalUrl:
                    "https://example.com/very/long/url/that/needs/shortening",
                shortCode: params.shortCode as string,
                interstitialSettings: {
                    showBranding: true,
                    brandName: "My Brand",
                    customMessage: "You are being redirected to",
                    countdownSeconds: 5,
                    showSafetyCheck: true,
                },
            });
            setIsLoading(false);
        };

        fetchLinkData();
    }, [params.shortCode]);

    useEffect(() => {
        if (!linkData?.interstitialSettings?.countdownSeconds) return;

        if (countdown <= 0) {
            handleRedirect();
            return;
        }

        const timer = setInterval(() => {
            setCountdown((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [countdown, linkData]);

    const handleRedirect = () => {
        if (linkData?.originalUrl) {
            window.location.href = linkData.originalUrl;
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="text-center space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
                    <p className="text-muted-foreground">Loading...</p>
                </div>
            </div>
        );
    }

    if (!linkData) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <Card className="w-full max-w-md">
                    <CardContent className="flex flex-col items-center justify-center py-12">
                        <ShieldAlert className="h-12 w-12 text-destructive mb-4" />
                        <h2 className="text-xl font-semibold mb-2">
                            Link Not Found
                        </h2>
                        <p className="text-muted-foreground text-center">
                            This short link does not exist or has been deleted.
                        </p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-background">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    {linkData.interstitialSettings?.showBranding && (
                        <div className="mb-4">
                            {linkData.interstitialSettings.brandLogo ? (
                                <img
                                    src={
                                        linkData.interstitialSettings.brandLogo
                                    }
                                    alt="Logo"
                                    className="w-16 h-16 mx-auto rounded-lg"
                                />
                            ) : (
                                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                                    <ExternalLink className="h-8 w-8 text-primary" />
                                </div>
                            )}
                        </div>
                    )}
                    <CardTitle>
                        {linkData.interstitialSettings?.customMessage ||
                            "You are being redirected"}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Destination URL */}
                    <div className="bg-muted p-4 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-2">
                            Destination URL
                        </p>
                        <p className="font-medium break-all">
                            {linkData.originalUrl}
                        </p>
                    </div>

                    {/* Safety Check */}
                    {linkData.interstitialSettings?.showSafetyCheck && (
                        <div className="flex items-center gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                            <Shield className="h-5 w-5 text-green-500 flex-shrink-0" />
                            <div>
                                <p className="font-medium text-green-500">
                                    Safe URL
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    This URL has been checked for suspicious
                                    content
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Countdown */}
                    {linkData.interstitialSettings?.countdownSeconds ? (
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">
                                    Redirecting in
                                </span>
                                <span className="font-medium">
                                    {countdown} seconds
                                </span>
                            </div>
                            <Progress
                                value={
                                    ((linkData.interstitialSettings
                                        .countdownSeconds -
                                        countdown) /
                                        linkData.interstitialSettings
                                            .countdownSeconds) *
                                    100
                                }
                                className="h-2"
                            />
                        </div>
                    ) : null}

                    {/* Continue Button */}
                    <Button
                        onClick={handleRedirect}
                        className="w-full"
                        size="lg"
                    >
                        Continue to link
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>

                    {/* Branding */}
                    {linkData.interstitialSettings?.showBranding &&
                        linkData.interstitialSettings.brandName && (
                            <p className="text-center text-sm text-muted-foreground">
                                Powered by{" "}
                                {linkData.interstitialSettings.brandName}
                            </p>
                        )}
                </CardContent>
            </Card>
        </div>
    );
}
