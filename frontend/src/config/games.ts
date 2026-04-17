export type ItemType = "gun" | "car" | "skin" | "coin" | "gem" | "pack" | string;

export interface CatalogItem {
  itemId:     string;
  name:       string;
  price:      number;   // USD cents (e.g. 499 = $4.99)
  itemType:   ItemType;
  consumable: boolean;
  image?:     string;   // path or URL
  rarity?:    "COMMON" | "UNCOMMON" | "RARE" | "EPIC" | "LEGENDARY" | "MYTHIC";
  popular?:   boolean;
}

export interface Category {
  id:    string;
  label: string;
  icon:  string;
  items: CatalogItem[];
}

export interface Game {
  id:         string;
  name:       string;
  logo?:      string;
  categories: Category[];
}

// ─────────────────────────────────────────────────────────────────────────────
// CATALOG — mirrors scripts/addItems.js prices (prices in USD cents)
// ─────────────────────────────────────────────────────────────────────────────

export const GAMES: Game[] = [
  {
    id:   "warzone",
    name: "Warzone Warrior",
    categories: [
      {
        id: "coins", label: "Coins", icon: "🪙",
        items: [
          { itemId:"coins_100",  name:"100 Coins",  price:50,  itemType:"coin", consumable:true },
          { itemId:"coins_500",  name:"500 Coins",  price:200, itemType:"coin", consumable:true, popular:true },
          { itemId:"coins_1000", name:"1000 Coins", price:400, itemType:"coin", consumable:true, popular:true },
          { itemId:"coins_2000", name:"2000 Coins", price:750, itemType:"coin", consumable:true },
        ],
      },
      {
        id: "guns", label: "Arsenal", icon: "🔫",
        items: [
          { itemId:"shotgun",       name:"Shotgun",       price:80,   itemType:"gun", consumable:false, rarity:"COMMON"    },
          { itemId:"bullpup",       name:"Bullpup",       price:160,  itemType:"gun", consumable:false, rarity:"COMMON",   popular:true },
          { itemId:"scar_h",        name:"ScarH",         price:200,  itemType:"gun", consumable:false, rarity:"UNCOMMON"  },
          { itemId:"sniper",        name:"Sniper Rifle",  price:240,  itemType:"gun", consumable:false, rarity:"UNCOMMON", popular:true },
          { itemId:"tesla_mini",    name:"Tesla Mini",    price:300,  itemType:"gun", consumable:false, rarity:"RARE"      },
          { itemId:"awp",           name:"AWP",           price:400,  itemType:"gun", consumable:false, rarity:"RARE"      },
          { itemId:"spread",        name:"Spread",        price:500,  itemType:"gun", consumable:false, rarity:"EPIC"      },
          { itemId:"chaser",        name:"Chaser",        price:600,  itemType:"gun", consumable:false, rarity:"EPIC"      },
          { itemId:"famas",         name:"Famas",         price:700,  itemType:"gun", consumable:false, rarity:"EPIC"      },
          { itemId:"laser",         name:"Laser",         price:800,  itemType:"gun", consumable:false, rarity:"LEGENDARY" },
          { itemId:"split",         name:"Split",         price:900,  itemType:"gun", consumable:false, rarity:"LEGENDARY" },
          { itemId:"fireball",      name:"Fireball",      price:1000, itemType:"gun", consumable:false, rarity:"LEGENDARY" },
          { itemId:"tesla",         name:"Tesla",         price:1200, itemType:"gun", consumable:false, rarity:"MYTHIC"    },
          { itemId:"kame_power",    name:"Kame Power",    price:1300, itemType:"gun", consumable:false, rarity:"MYTHIC"    },
          { itemId:"flame_thrower", name:"Flame Thrower", price:1500, itemType:"gun", consumable:false, rarity:"MYTHIC"    },
        ],
      },
    ],
  },

  // ── Add your other 5 games below ──────────────────────────────────────────
  // {
  //   id:   "racers",
  //   name: "Road Racers",
  //   categories: [
  //     {
  //       id: "cars", label: "Cars", icon: "🚗",
  //       items: [
  //         { itemId:"sports_red",  name:"Red Sports Car", price:500,  itemType:"car",  consumable:false, rarity:"RARE"   },
  //         { itemId:"supercar_gt", name:"Supercar GT",    price:1500, itemType:"car",  consumable:false, rarity:"MYTHIC" },
  //       ],
  //     },
  //     {
  //       id: "skins", label: "Skins", icon: "🎨",
  //       items: [
  //         { itemId:"chrome_skin", name:"Chrome Skin", price:300, itemType:"skin", consumable:false, rarity:"EPIC" },
  //       ],
  //     },
  //   ],
  // },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
export const ALL_GAMES_ID = "__all__";

export function getAllCategories(): string[] {
  const cats = new Set<string>();
  GAMES.forEach(g => g.categories.forEach(c => cats.add(c.id)));
  return [ALL_GAMES_ID, ...cats];
}
