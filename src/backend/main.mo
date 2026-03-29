import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Principal "mo:core/Principal";

actor {
  type Category = {
    #animals;
    #food;
    #nature;
    #kawaii;
  };

  module Category {
    public func compare(cat1 : Category, cat2 : Category) : Order.Order {
      switch (cat1, cat2) {
        case (#animals, #animals) { #equal };
        case (#animals, #food) { #less };
        case (#animals, _) { #less };
        case (#food, #animals) { #greater };
        case (#food, #food) { #equal };
        case (#food, _) { #less };
        case (#nature, #kawaii) { #less };
        case (#nature, #nature) { #equal };
        case (#nature, _) { #greater };
        case (#kawaii, #kawaii) { #equal };
        case (#kawaii, _) { #greater };
      };
    };
  };

  type Sticker = {
    id : Nat;
    name : Text;
    category : Category;
    description : Text;
    tags : [Text];
    compliant : Bool;
  };

  module Sticker {
    public func compare(sticker1 : Sticker, sticker2 : Sticker) : Order.Order {
      Nat.compare(sticker1.id, sticker2.id);
    };
  };

  let stickers = Map.empty<Nat, Sticker>();
  let userFavorites = Map.empty<Principal, Set.Set<Nat>>();

  public shared ({ caller }) func addStickerToFavorites(stickerId : Nat) : async () {
    let favorites = switch (userFavorites.get(caller)) {
      case (null) { Set.empty<Nat>() };
      case (?fav) { fav };
    };
    favorites.add(stickerId);
    userFavorites.add(caller, favorites);
  };

  public shared ({ caller }) func removeStickerFromFavorites(stickerId : Nat) : async () {
    let favorites = switch (userFavorites.get(caller)) {
      case (null) { return () };
      case (?fav) { fav };
    };
    favorites.remove(stickerId);
    userFavorites.add(caller, favorites);
  };

  public query ({ caller }) func getFavoriteStickerIds() : async [Nat] {
    switch (userFavorites.get(caller)) {
      case (null) { [] };
      case (?favorites) { favorites.toArray() };
    };
  };

  public query ({ caller }) func getAllStickers() : async [Sticker] {
    stickers.values().toArray().sort();
  };

  public query ({ caller }) func getStickersByCategory(cat : Category) : async [Sticker] {
    stickers.values().toArray().filter(
      func(sticker) {
        sticker.category == cat;
      }
    );
  };

  system func preupgrade() {
    let sampleStickers = List.empty<(Nat, Sticker)>();

    sampleStickers.add((
      1,
      {
        id = 1;
        name = "Cute Cat";
        category = #animals;
        description = "Adorable kawaii-style cat";
        tags = ["cat", "kawaii", "cute"];
        compliant = true;
      },
    ));
    sampleStickers.add((
      2,
      {
        id = 2;
        name = "Shiba Inu";
        category = #animals;
        description = "Smiling shiba inu dog";
        tags = ["dog", "shiba", "kawaii"];
        compliant = true;
      },
    ));
    sampleStickers.add((
      3,
      {
        id = 3;
        name = "Strawberry";
        category = #food;
        description = "Happy kawaii strawberry";
        tags = ["fruit", "strawberry", "kawaii"];
        compliant = true;
      },
    ));
    sampleStickers.add((
      4,
      {
        id = 4;
        name = "Avocado";
        category = #food;
        description = "Smiling avocado with pit";
        tags = ["avocado", "fruit", "cute"];
        compliant = true;
      },
    ));
    sampleStickers.add((
      5,
      {
        id = 5;
        name = "Boba Tea";
        category = #food;
        description = "Kawaii boba tea cup";
        tags = ["boba", "drink", "cute"];
        compliant = true;
      },
    ));
    sampleStickers.add((
      6,
      {
        id = 6;
        name = "Donut";
        category = #food;
        description = "Cute donut with sprinkles";
        tags = ["donut", "dessert", "kawaii"];
        compliant = true;
      },
    ));
    sampleStickers.add((
      7,
      {
        id = 7;
        name = "Rainbow Cloud";
        category = #nature;
        description = "Happy cloud with rainbow";
        tags = ["rainbow", "cloud", "cute"];
        compliant = true;
      },
    ));
    sampleStickers.add((
      8,
      {
        id = 8;
        name = "Moon";
        category = #nature;
        description = "Cute kawaii-style moon";
        tags = ["moon", "kawaii", "cute"];
        compliant = true;
      },
    ));

    let entries = sampleStickers.toArray();
    for ((id, sticker) in entries.values()) {
      stickers.add(id, sticker);
    };
  };
};
