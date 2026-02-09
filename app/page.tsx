"use client";

import Link from "next/link";
import {
    ArrowRight,
    BarChart3,
    Link as LinkIcon,
    QrCode,
    Shield,
    Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { UrlInputForm } from "@/components/features/url-shortener/UrlInputForm";

const features = [
    {
        icon: Zap,
        title: "Fast & Reliable",
        description:
            "Lightning-fast redirects with 99.9% uptime guarantee. Your links will always work when you need them.",
    },
    {
        icon: BarChart3,
        title: "Detailed Analytics",
        description:
            "Track clicks, geographic data, referrers, and more with comprehensive analytics dashboards.",
    },
    {
        icon: QrCode,
        title: "QR Code Generation",
        description:
            "Generate QR codes for any shortened link. Perfect for print materials and offline marketing.",
    },
    {
        icon: Shield,
        title: "Secure & Safe",
        description:
            "Built-in security features including password protection and suspicious URL detection.",
    },
];

export default function HomePage() {
    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="border-b">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <LinkIcon className="h-8 w-8 text-primary" />
                        <span className="text-xl font-bold">ShortURL</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-6">
                        <Link
                            href="#features"
                            className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                            Features
                        </Link>
                        <Link
                            href="#pricing"
                            className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                            Pricing
                        </Link>
                        <Link href="/login">
                            <Button variant="ghost">Log in</Button>
                        </Link>
                        <Link href="/register">
                            <Button>Sign up</Button>
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-4">
                <div className="container mx-auto max-w-4xl text-center space-y-8">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                        Shorten Your Links,
                        <br />
                        <span className="text-primary">Amplify Your Reach</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Create memorable, trackable short links with powerful
                        analytics. Perfect for social media, marketing
                        campaigns, and everyday use.
                    </p>
                    <div className="flex justify-center">
                        <UrlInputForm />
                    </div>
                    <p className="text-sm text-muted-foreground">
                        No account required for basic shortening • Free forever
                        for personal use
                    </p>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 px-4 bg-muted/50">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">
                            Everything You Need
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Powerful features to help you manage, track, and
                            optimize your links.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="bg-card rounded-xl p-6 border hover:border-primary/50 transition-colors"
                            >
                                <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                                    <feature.icon className="h-6 w-6 text-primary" />
                                </div>
                                <h3 className="font-semibold mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        Ready to Get Started?
                    </h2>
                    <p className="text-muted-foreground mb-8">
                        Create your free account today and unlock powerful link
                        management tools.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link href="/register">
                            <Button size="lg">
                                Create Free Account
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                        <Link href="/dashboard">
                            <Button size="lg" variant="outline">
                                Try Demo Dashboard
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t py-12 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <LinkIcon className="h-6 w-6 text-primary" />
                            <span className="font-semibold">ShortURL</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            © 2024 ShortURL. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6">
                            <Link
                                href="#"
                                className="text-sm text-muted-foreground hover:text-foreground"
                            >
                                Privacy
                            </Link>
                            <Link
                                href="#"
                                className="text-sm text-muted-foreground hover:text-foreground"
                            >
                                Terms
                            </Link>
                            <Link
                                href="#"
                                className="text-sm text-muted-foreground hover:text-foreground"
                            >
                                Contact
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
