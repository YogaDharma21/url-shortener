"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUiStore } from "@/stores/useUiStore";

interface CopyButtonProps {
    value: string;
    variant?:
        | "default"
        | "ghost"
        | "outline"
        | "secondary"
        | "destructive"
        | "link";
    size?: "default" | "sm" | "lg" | "icon";
    className?: string;
}

export function CopyButton({
    value,
    variant = "ghost",
    size = "icon",
    className,
}: CopyButtonProps) {
    const [copied, setCopied] = useState(false);
    const showToast = useUiStore((state) => state.showToast);

    const onCopy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            showToast("Copied to clipboard", undefined, 2000);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            showToast("Failed to copy", undefined, 2000);
        }
    };

    return (
        <Button
            variant={variant}
            size={size}
            onClick={onCopy}
            className={className}
        >
            {copied ? (
                <Check className="h-4 w-4 text-green-500" />
            ) : (
                <Copy className="h-4 w-4" />
            )}
        </Button>
    );
}

interface CopyCardProps {
    url: string;
    label?: string;
}

export function CopyCard({ url, label = "Short URL" }: CopyCardProps) {
    return (
        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
            <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground mb-1">{label}</p>
                <p className="text-sm font-medium truncate">{url}</p>
            </div>
            <CopyButton value={url} />
        </div>
    );
}
