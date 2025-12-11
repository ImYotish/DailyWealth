import { Skeleton } from "@/components/ui/skeleton"
import { Logo } from "@/components/icons"

export default function Loading() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
            <div className="mr-4 flex items-center">
                <Logo className="h-8 w-8 mr-3 text-primary" />
                <span className="text-xl font-bold font-headline tracking-tight">WealthWise Intelligence</span>
            </div>
            <div className="flex flex-1 items-center justify-end space-x-4">
                <Skeleton className="h-10 w-[240px]" />
                <Skeleton className="h-10 w-32" />
            </div>
        </div>
      </header>
      <div className="flex-grow p-4 md:p-8">
        <div className="flex flex-1 gap-8">
            <div className="flex-1 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="space-y-4 rounded-xl">
                            <Skeleton className="h-32 w-full" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-4/5" />
                                <Skeleton className="h-4 w-3/5" />
                            </div>
                            <Skeleton className="h-8 w-1/2" />
                        </div>
                    ))}
                </div>
            </div>
            <aside className="w-full max-w-xs xl:max-w-sm hidden lg:block space-y-6">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-64 w-full" />
            </aside>
        </div>
      </div>
    </div>
  )
}
