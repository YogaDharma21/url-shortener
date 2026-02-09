import { Skeleton } from "@/components/ui/skeleton";

interface LoadingSkeletonProps {
    count?: number;
    className?: string;
}

export function LoadingSkeleton({
    count = 1,
    className,
}: LoadingSkeletonProps) {
    return (
        <div className={className}>
            {Array.from({ length: count }).map((_, i) => (
                <Skeleton key={i} className="h-20 w-full mb-2" />
            ))}
        </div>
    );
}

export function CardSkeleton() {
    return (
        <div className="rounded-xl border bg-card p-6">
            <div className="flex items-center space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                </div>
            </div>
        </div>
    );
}

export function TableRowSkeleton() {
    return (
        <div className="flex items-center space-x-4 p-4 border-b">
            <Skeleton className="h-4 w-[300px]" />
            <Skeleton className="h-4 w-[150px]" />
            <Skeleton className="h-4 w-[80px]" />
            <Skeleton className="h-4 w-[100px]" />
            <Skeleton className="h-8 w-8 rounded-full" />
        </div>
    );
}

export function ChartSkeleton() {
    return (
        <div className="rounded-xl border bg-card p-6">
            <Skeleton className="h-6 w-[200px] mb-4" />
            <Skeleton className="h-[300px] w-full" />
        </div>
    );
}
