import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle, Heart } from "lucide-react";
import { motion } from "motion/react";
import { Category, type Sticker } from "../backend.d";
import { getStickerEmoji, getStickerImagePath } from "../utils/stickerImages";

interface StickerCardProps {
  sticker: Sticker;
  index: number;
  isFavorite: boolean;
  onToggleFavorite: (id: bigint) => void;
  onClick: () => void;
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

function formatCategory(category: Category): string {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

export function StickerCard({
  sticker,
  index,
  isFavorite,
  onToggleFavorite,
  onClick,
}: StickerCardProps) {
  const imagePath = getStickerImagePath(sticker.name);
  const emoji = getStickerEmoji(sticker.category);

  return (
    <motion.div
      data-ocid={`gallery.item.${index}`}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{
        duration: 0.35,
        delay: index * 0.05,
        ease: [0.34, 1.56, 0.64, 1],
      }}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: "easeOut" } }}
      className="relative group cursor-pointer"
      onClick={onClick}
    >
      <div
        className={cn(
          "relative bg-card rounded-3xl border border-border overflow-hidden",
          "shadow-kawaii hover:shadow-kawaii-hover transition-shadow duration-300",
        )}
      >
        {/* Favorite button */}
        <button
          type="button"
          data-ocid={`sticker.favorite_button.${index}`}
          className={cn(
            "absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center",
            "transition-all duration-200 backdrop-blur-sm",
            isFavorite
              ? "bg-primary text-primary-foreground shadow-md scale-110"
              : "bg-white/80 text-muted-foreground hover:bg-primary/10 hover:text-primary",
          )}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(sticker.id);
          }}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-all duration-200",
              isFavorite ? "fill-current" : "",
            )}
          />
        </button>

        {/* Compliance badge */}
        <div className="absolute top-3 left-3 z-10">
          {sticker.compliant ? (
            <div className="flex items-center gap-1 bg-green-100 text-green-700 rounded-full px-2 py-0.5 text-xs font-semibold border border-green-200">
              <CheckCircle className="w-3 h-3" />
              <span>Ready</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 bg-pink-100 text-pink-700 rounded-full px-2 py-0.5 text-xs font-semibold border border-pink-200">
              <AlertCircle className="w-3 h-3" />
              <span>Review</span>
            </div>
          )}
        </div>

        {/* Sticker image area */}
        <div className="checkerboard aspect-square relative overflow-hidden">
          {imagePath ? (
            <img
              src={imagePath}
              alt={sticker.name}
              className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">
              {emoji}
            </div>
          )}
        </div>

        {/* Card footer */}
        <div className="p-4 pt-3">
          <h3 className="font-display font-bold text-foreground text-sm leading-tight truncate">
            {sticker.name}
          </h3>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold border",
                getCategoryBadgeClass(sticker.category),
              )}
            >
              <span>{getCategoryEmoji(sticker.category)}</span>
              <span>{formatCategory(sticker.category)}</span>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
