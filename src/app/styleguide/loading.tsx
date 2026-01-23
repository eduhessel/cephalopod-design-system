import { Skeleton } from "@/components/feedback/skeleton"

export default function StyleguideLoading() {
    return (
        <div className="p-10 space-y-12 animate-in fade-in duration-500">
            <div className="space-y-2">
                <Skeleton className="h-10 w-48" />
                <Skeleton className="h-4 w-96" />
            </div>

            <section className="space-y-6">
                <Skeleton className="h-8 w-32" />
                <div className="flex flex-wrap gap-4 items-center">
                    <Skeleton className="h-10 w-24" />
                    <Skeleton className="h-10 w-24" />
                    <Skeleton className="h-10 w-24" />
                    <Skeleton className="h-10 w-24" />
                </div>
            </section>

            <section className="space-y-6">
                <Skeleton className="h-8 w-32" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Skeleton className="h-40 w-full" />
                    <Skeleton className="h-40 w-full" />
                </div>
            </section>
        </div>
    )
}
