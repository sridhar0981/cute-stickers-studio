const stickerImageMap: Record<string, string> = {
  Cat: "/assets/generated/sticker-cat-transparent.dim_400x400.png",
  "Shiba Inu": "/assets/generated/sticker-shiba-transparent.dim_400x400.png",
  Strawberry:
    "/assets/generated/sticker-strawberry-transparent.dim_400x400.png",
  Avocado: "/assets/generated/sticker-avocado-transparent.dim_400x400.png",
  "Boba Tea": "/assets/generated/sticker-boba-transparent.dim_400x400.png",
  Donut: "/assets/generated/sticker-donut-transparent.dim_400x400.png",
  "Rainbow Cloud":
    "/assets/generated/sticker-rainbow-cloud-transparent.dim_400x400.png",
  Moon: "/assets/generated/sticker-moon-transparent.dim_400x400.png",
};

const placeholderEmojis: Record<string, string> = {
  animals: "🐾",
  food: "🍡",
  nature: "🌸",
  kawaii: "✨",
};

export function getStickerImagePath(name: string): string | null {
  return stickerImageMap[name] ?? null;
}

export function getStickerEmoji(category: string): string {
  return placeholderEmojis[category] ?? "⭐";
}
