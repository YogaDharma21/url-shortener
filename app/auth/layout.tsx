import Link from "next/link";
import { Link as LinkIcon } from "lucide-react";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="border-b p-4">
                <div className="container mx-auto flex items-center gap-2">
                    <LinkIcon className="h-6 w-6 text-primary" />
                    <Link href="/" className="font-semibold">
                        ShortURL
                    </Link>
                </div>
            </header>
            <main className="flex-1 flex items-center justify-center p-4">
                {children}
            </main>
        </div>
    );
}
