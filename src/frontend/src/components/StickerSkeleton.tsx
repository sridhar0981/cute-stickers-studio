import { Skeleton } from "@/components/ui/skeleton";

export function StickerSkeleton() {
  return (
    <div className="relative bg-card rounded-3xl border border-border overflow-hidden shadow-kawaii">
      {/* Image area */}
      <div className="aspect-square">
        <Skeleton className="w-full h-full rounded-none" />
      </div>
      {/* Footer */}
      <div className="p-4 pt-3 space-y-2">
        <Skeleton className="h-4 w-3/4 rounded-full" />
        <Skeleton className="h-5 w-1/2 rounded-full" />
      </div>
    </div>
  );
}

export function StickerGridSkeleton() {
  return (
    <div
      data-ocid="gallery.loading_state"
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
    >
      {["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((id) => (
        <StickerSkeleton key={id} />
      ))}
    </div>
  );
}
