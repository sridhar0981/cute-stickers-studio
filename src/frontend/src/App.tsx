import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import { Heart, Sparkles, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Category, type Sticker } from "./backend.d";
import { StickerCard } from "./components/StickerCard";
import { StickerDetailModal } from "./components/StickerDetailModal";
import { StickerGridSkeleton } from "./components/StickerSkeleton";
import {
  useAddFavorite,
  useGetAllStickers,
  useGetFavoriteIds,
  useRemoveFavorite,
} from "./hooks/useQueries";

type FilterTab = "all" | Category;

const FILTER_TABS: { id: FilterTab; label: string; emoji: string }[] = [
  { id: "all", label: "All", emoji: "🌟" },
  { id: Category.animals, label: "Animals", emoji: "🐾" },
  { id: Category.food, label: "Food", emoji: "🍡" },
  { id: Category.nature, label: "Nature", emoji: "🌿" },
  { id: Category.kawaii, label: "Kawaii", emoji: "✨" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedSticker, setSelectedSticker] = useState<Sticker | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: allStickers = [], isLoading } = useGetAllStickers();
  const { data: favoriteIds = [] } = useGetFavoriteIds();
  const addFavorite = useAddFavorite();
  const removeFavorite = useRemoveFavorite();

  const favoriteSet = useMemo(
    () => new Set(favoriteIds.map((id) => id.toString())),
    [favoriteIds],
  );

  const filteredStickers = useMemo(() => {
    let stickers = allStickers;

    if (activeTab !== "all") {
      stickers = stickers.filter((s) => s.category === activeTab);
    }

    if (showFavoritesOnly) {
      stickers = stickers.filter((s) => favoriteSet.has(s.id.toString()));
    }

    return stickers;
  }, [allStickers, activeTab, showFavoritesOnly, favoriteSet]);

  function handleToggleFavorite(id: bigint) {
    const isFav = favoriteSet.has(id.toString());
    if (isFav) {
      removeFavorite.mutate(id, {
        onSuccess: () => toast.success("Removed from favorites 💔"),
        onError: () => toast.error("Couldn't update favorites"),
      });
    } else {
      addFavorite.mutate(id, {
        onSuccess: () => toast.success("Added to favorites 💖"),
        onError: () => toast.error("Couldn't update favorites"),
      });
    }
  }

  function handleOpenModal(sticker: Sticker) {
    setSelectedSticker(sticker);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
    setTimeout(() => setSelectedSticker(null), 300);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-center" />

      {/* Header */}
      <header className="relative overflow-hidden">
        {/* Background pattern */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-bg-pattern.dim_1200x300.png')",
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-kawaii-lavender/60 via-kawaii-pink/40 to-background" />

        <div className="relative z-10 container mx-auto px-4 py-12 text-center">
          {/* Floating decorations */}
          <div className="absolute top-6 left-10 float-anim text-3xl opacity-70">
            🌸
          </div>
          <div className="absolute top-8 right-12 float-anim-delay text-2xl opacity-60">
            ⭐
          </div>
          <div className="absolute bottom-6 left-16 float-anim-delay2 text-2xl opacity-50">
            🍬
          </div>
          <div className="absolute top-4 right-32 float-anim text-xl opacity-50">
            💫
          </div>
          <div className="absolute bottom-4 right-10 float-anim-delay text-xl opacity-60">
            🎀
          </div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <Sparkles className="w-7 h-7 text-primary sparkle-pulse" />
              <h1 className="text-4xl md:text-5xl font-display font-black text-foreground tracking-tight">
                Cute Stickers Studio
              </h1>
              <Sparkles
                className="w-7 h-7 text-primary sparkle-pulse"
                style={{ animationDelay: "1s" }}
              />
            </div>
            <p className="text-base md:text-lg text-muted-foreground font-medium">
              Redbubble-ready kawaii sticker designs ✨
            </p>
          </motion.div>

          {/* Stats pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="mt-5 inline-flex items-center gap-4 bg-white/70 backdrop-blur-sm rounded-full px-5 py-2 border border-border shadow-kawaii"
          >
            <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
              <Star className="w-4 h-4 text-primary fill-primary" />
              {allStickers.length} Stickers
            </span>
            <div className="w-px h-4 bg-border" />
            <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
              <Heart className="w-4 h-4 text-primary fill-primary" />
              {favoriteIds.length} Favorites
            </span>
            <div className="w-px h-4 bg-border" />
            <span className="flex items-center gap-1.5 text-sm font-semibold text-green-600">
              ✅ All Redbubble Ready
            </span>
          </motion.div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center gap-3 mb-8"
        >
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                type="button"
                key={tab.id}
                data-ocid="gallery.tab"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition-all duration-200",
                  "border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground border-primary shadow-kawaii scale-105"
                    : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground hover:bg-muted",
                )}
              >
                <span>{tab.emoji}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="w-px h-6 bg-border hidden sm:block" />

          {/* Favorites toggle */}
          <button
            type="button"
            data-ocid="gallery.favorites_toggle"
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-all duration-200",
              "border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              showFavoritesOnly
                ? "bg-primary text-primary-foreground border-primary shadow-kawaii scale-105"
                : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground hover:bg-muted",
            )}
          >
            <Heart
              className={cn("w-4 h-4", showFavoritesOnly ? "fill-current" : "")}
            />
            Favorites
            {favoriteIds.length > 0 && (
              <span
                className={cn(
                  "inline-flex items-center justify-center w-5 h-5 text-xs rounded-full font-black",
                  showFavoritesOnly
                    ? "bg-white/25 text-primary-foreground"
                    : "bg-primary/15 text-primary",
                )}
              >
                {favoriteIds.length}
              </span>
            )}
          </button>
        </motion.div>

        {/* Result count */}
        {!isLoading && (
          <motion.p
            key={`${activeTab}-${showFavoritesOnly}-${filteredStickers.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-muted-foreground mb-5 font-medium"
          >
            {filteredStickers.length} sticker
            {filteredStickers.length !== 1 ? "s" : ""}
            {activeTab !== "all" ? ` in ${activeTab}` : ""}
            {showFavoritesOnly ? " ❤️ (favorites)" : ""}
          </motion.p>
        )}

        {/* Grid */}
        {isLoading ? (
          <StickerGridSkeleton />
        ) : filteredStickers.length === 0 ? (
          <motion.div
            data-ocid="gallery.empty_state"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="text-6xl mb-4 float-anim">
              {showFavoritesOnly ? "💝" : "🔍"}
            </div>
            <h3 className="text-xl font-display font-bold text-foreground mb-2">
              {showFavoritesOnly ? "No favorites yet!" : "No stickers found"}
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              {showFavoritesOnly
                ? "Click the heart icon on any sticker to add it to your favorites collection."
                : "Try a different category filter to discover more cute stickers."}
            </p>
            {showFavoritesOnly && (
              <button
                type="button"
                onClick={() => setShowFavoritesOnly(false)}
                className="mt-4 text-sm font-semibold text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
              >
                Browse all stickers
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredStickers.map((sticker, index) => (
                <StickerCard
                  key={sticker.id.toString()}
                  sticker={sticker}
                  index={index + 1}
                  isFavorite={favoriteSet.has(sticker.id.toString())}
                  onToggleFavorite={handleToggleFavorite}
                  onClick={() => handleOpenModal(sticker)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()}. Built with{" "}
            <Heart className="inline w-4 h-4 text-primary fill-primary mx-0.5 -mt-0.5" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      {/* Detail Modal */}
      <StickerDetailModal
        sticker={selectedSticker}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        isFavorite={
          selectedSticker
            ? favoriteSet.has(selectedSticker.id.toString())
            : false
        }
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
}
