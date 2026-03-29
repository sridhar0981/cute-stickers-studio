import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Category } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllStickers() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["stickers", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllStickers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetStickersByCategory(category: Category | "all") {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["stickers", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === "all") return actor.getAllStickers();
      return actor.getStickersByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetFavoriteIds() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["favorites"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFavoriteStickerIds();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddFavorite() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (stickerId: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addStickerToFavorites(stickerId);
    },
    onMutate: async (stickerId) => {
      await queryClient.cancelQueries({ queryKey: ["favorites"] });
      const prev = queryClient.getQueryData<bigint[]>(["favorites"]) ?? [];
      queryClient.setQueryData<bigint[]>(["favorites"], [...prev, stickerId]);
      return { prev };
    },
    onError: (_err, _id, context) => {
      if (context?.prev) {
        queryClient.setQueryData(["favorites"], context.prev);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });
}

export function useRemoveFavorite() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (stickerId: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removeStickerFromFavorites(stickerId);
    },
    onMutate: async (stickerId) => {
      await queryClient.cancelQueries({ queryKey: ["favorites"] });
      const prev = queryClient.getQueryData<bigint[]>(["favorites"]) ?? [];
      queryClient.setQueryData<bigint[]>(
        ["favorites"],
        prev.filter((id) => id !== stickerId),
      );
      return { prev };
    },
    onError: (_err, _id, context) => {
      if (context?.prev) {
        queryClient.setQueryData(["favorites"], context.prev);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });
}
