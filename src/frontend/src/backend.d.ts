import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Sticker {
    id: bigint;
    name: string;
    tags: Array<string>;
    compliant: boolean;
    description: string;
    category: Category;
}
export enum Category {
    nature = "nature",
    food = "food",
    animals = "animals",
    kawaii = "kawaii"
}
export interface backendInterface {
    addStickerToFavorites(stickerId: bigint): Promise<void>;
    getAllStickers(): Promise<Array<Sticker>>;
    getFavoriteStickerIds(): Promise<Array<bigint>>;
    getStickersByCategory(cat: Category): Promise<Array<Sticker>>;
    removeStickerFromFavorites(stickerId: bigint): Promise<void>;
}
