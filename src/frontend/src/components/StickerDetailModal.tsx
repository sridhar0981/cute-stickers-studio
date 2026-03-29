import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { CheckCircle, Heart, Lightbulb, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Category, type Sticker } from "../backend.d";
import { getStickerEmoji, getStickerImagePath } from "../utils/stickerImages";

interface StickerDetailModalProps {
  sticker: Sticker | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: bigint) => void;
}

function getCategoryBadgeClass(category: Category): string {
  switch (category) {
    case Category.animals:
      return "badge-animals";
    case Category.food:
      return "badge-food";
    case Category.nature:
      return "badge-nature";
    case Category.kawaii:
      return "badge-kawaii";
    default:
      return "badge-kawaii";
  }
}

function formatCategory(category: Category): string {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function getCategoryEmoji(category: Category): string {
  switch (category) {
    case Category.animals:
      return "🐾";
    case Category.food:
      return "🍡";
    case Category.nature:
      return "🌿";
    case Category.kawaii:
      return "✨";
    default:
      return "⭐";
  }
}

const COMPLIANCE_ITEMS = [
  { label: "PNG with transparent background", icon: "🖼️" },
  { label: "300 DPI / 3000×3000px resolution", icon: "📐" },
  { label: "RGB color mode", icon: "🎨" },
  { label: "Safe zone margins (100px+)", icon: "📏" },
  { label: "File size under 20MB", icon: "📦" },
  { label: "Original artwork", icon: "✍️" },
];

const DESIGN_TIPS = [
  {
    icon: "🖌️",
    tip: "Use bold colors and avoid thin lines under 2px — they may not print well at small sizes.",
  },
  {
    icon: "🔤",
    tip: "Keep text legible at 2–4 inches. Test your design at thumbnail size before uploading.",
  },
  {
    icon: "👀",
    tip: "Always check the final preview on Redbubble before publishing to catch any cut-off elements.",
  },
];

export function StickerDetailModal({
  sticker,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite,
}: StickerDetailModalProps) {
  if (!sticker) return null;

  const imagePath = getStickerImagePath(sticker.name);
  const emoji = getStickerEmoji(sticker.category);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        data-ocid="sticker.detail.modal"
        className="max-w-2xl w-full p-0 overflow-hidden rounded-3xl border border-border shadow-kawaii-lg gap-0"
        aria-describedby="sticker-detail-description"
      >
        {/* Custom close button */}
        <button
          type="button"
          data-ocid="sticker.detail.close_button"
          onClick={onClose}
          className="absolute top-4 right-4 z-50 w-9 h-9 rounded-full bg-white/90 hover:bg-primary/10 flex items-center justify-center transition-colors duration-200 shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>

        <div className="flex flex-col md:flex-row max-h-[90vh] overflow-hidden">
          {/* Left: Sticker image */}
          <div className="checkerboard md:w-64 lg:w-72 flex-shrink-0 flex items-center justify-center p-6 min-h-52">
            <AnimatePresence mode="wait">
              <motion.div
                key={sticker.id.toString()}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
                className="w-full aspect-square max-w-52"
              >
                {imagePath ? (
                  <img
                    src={imagePath}
                    alt={sticker.name}
                    className="w-full h-full object-contain drop-shadow-lg"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-8xl">
                    {emoji}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Details */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6 pb-2">
              <DialogHeader>
                <div className="flex items-start gap-3 pr-8">
                  <div className="flex-1">
                    <DialogTitle className="text-2xl font-display font-bold text-foreground leading-tight">
                      {sticker.name}
                    </DialogTitle>
                    <div className="mt-2 flex items-center gap-2 flex-wrap">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold border",
                          getCategoryBadgeClass(sticker.category),
                        )}
                      >
                        <span>{getCategoryEmoji(sticker.category)}</span>
                        <span>{formatCategory(sticker.category)}</span>
                      </span>
                      {sticker.compliant && (
                        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-green-100 text-green-700 border border-green-200">
                          <CheckCircle className="w-3 h-3" />
                          Redbubble Ready
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </DialogHeader>

              <p
                id="sticker-detail-description"
                className="mt-3 text-sm text-muted-foreground leading-relaxed"
              >
                {sticker.description}
              </p>

              {/* Tags */}
              {sticker.tags.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Tags
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {sticker.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium bg-secondary text-secondary-foreground border border-border"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Compliance checklist */}
            <div className="mx-6 mt-4 rounded-2xl bg-muted/60 border border-border p-4">
              <h4 className="text-sm font-display font-bold text-foreground flex items-center gap-2 mb-3">
                <span>✅</span>
                Redbubble Compliance Checklist
              </h4>
              <div className="space-y-2">
                {COMPLIANCE_ITEMS.map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-xs text-foreground">
                      {item.icon} {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Design tips */}
            <div className="mx-6 mt-4 mb-4 rounded-2xl bg-kawaii-yellow/20 border border-kawaii-yellow/30 p-4">
              <h4 className="text-sm font-display font-bold text-foreground flex items-center gap-2 mb-3">
                <Lightbulb className="w-4 h-4 text-yellow-500" />
                Design Tips
              </h4>
              <div className="space-y-2.5">
                {DESIGN_TIPS.map((tip) => (
                  <div key={tip.tip} className="flex items-start gap-2">
                    <span className="text-sm mt-0.5 flex-shrink-0">
                      {tip.icon}
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {tip.tip}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-card border-t border-border p-4 flex items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">
                {isFavorite ? "💖 In your favorites" : "Add to your collection"}
              </p>
              <Button
                data-ocid="sticker.detail.favorite_button"
                onClick={() => onToggleFavorite(sticker.id)}
                variant={isFavorite ? "default" : "outline"}
                size="sm"
                className={cn(
                  "rounded-full gap-2 font-semibold transition-all duration-200",
                  isFavorite
                    ? "bg-primary text-primary-foreground"
                    : "border-primary text-primary hover:bg-primary hover:text-primary-foreground",
                )}
              >
                <Heart
                  className={cn("w-4 h-4", isFavorite ? "fill-current" : "")}
                />
                {isFavorite ? "Unfavorite" : "Favorite"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
