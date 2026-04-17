/**
 * addItems.js — seed the marketplace with your initial item catalog.
 *
 * Run: npx hardhat run scripts/addItems.js --network zeroG
 *
 * Prices are in 6-decimal units (USDT/USDC standard):
 *   $1.00  → 1_000_000
 *   $4.99  → 4_990_000
 *   $9.99  → 9_990_000
 */
const { ethers } = require("hardhat");
require("dotenv").config();

// ─── Item catalog ──────────────────────────────────────────────────────────
// Add as many games / categories / items as you need.
// consumable = true  → player can buy again (coins, gems, packs)
// consumable = false → one-time unlock (guns, cars, skins)

const ITEMS = [
  // ── Warzone Warrior ────────────────────────────────────────────────────

  // Coins (consumable)
  { gameId:"warzone", category:"coins", itemId:"coins_100",  name:"100 Coins",  price:0_500_000, itemType:"coin", metadata:"", consumable:true },
  { gameId:"warzone", category:"coins", itemId:"coins_500",  name:"500 Coins",  price:2_000_000, itemType:"coin", metadata:"", consumable:true },
  { gameId:"warzone", category:"coins", itemId:"coins_1000", name:"1000 Coins", price:4_000_000, itemType:"coin", metadata:"", consumable:true },
  { gameId:"warzone", category:"coins", itemId:"coins_2000", name:"2000 Coins", price:7_500_000, itemType:"coin", metadata:"", consumable:true },

  // Guns (one-time unlock)
  { gameId:"warzone", category:"guns", itemId:"shotgun",       name:"Shotgun",       price:0_800_000,  itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"bullpup",       name:"Bullpup",       price:1_600_000,  itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"scar_h",        name:"ScarH",         price:2_000_000,  itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"sniper",        name:"Sniper Rifle",  price:2_400_000,  itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"tesla_mini",    name:"Tesla Mini",    price:3_000_000,  itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"awp",           name:"AWP",           price:4_000_000,  itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"spread",        name:"Spread",        price:5_000_000,  itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"chaser",        name:"Chaser",        price:6_000_000,  itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"famas",         name:"Famas",         price:7_000_000,  itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"laser",         name:"Laser",         price:8_000_000,  itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"split",         name:"Split",         price:9_000_000,  itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"fireball",      name:"Fireball",      price:10_000_000, itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"tesla",         name:"Tesla",         price:12_000_000, itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"kame_power",    name:"Kame Power",    price:13_000_000, itemType:"gun", metadata:"", consumable:false },
  { gameId:"warzone", category:"guns", itemId:"flame_thrower", name:"Flame Thrower", price:15_000_000, itemType:"gun", metadata:"", consumable:false },

  // ── Add your other 5 games below using the same pattern ──────────────
  // Example — Racing Game
  // { gameId:"racers", category:"cars",  itemId:"sports_red",  name:"Red Sports Car", price:5_000_000,  itemType:"car",  metadata:"", consumable:false },
  // { gameId:"racers", category:"skins", itemId:"chrome_skin", name:"Chrome Skin",    price:3_000_000,  itemType:"skin", metadata:"", consumable:false },
];

// ─── Batch into chunks to avoid gas limits ─────────────────────────────────
function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function main() {
  const [signer] = await ethers.getSigners();
  const addr = process.env.MARKETPLACE_ADDRESS;
  if (!addr) throw new Error("Set MARKETPLACE_ADDRESS in .env");

  const Marketplace = await ethers.getContractFactory("UnifiedGameMarketplace");
  const marketplace = Marketplace.attach(addr);

  console.log(`Adding ${ITEMS.length} items to ${addr} …`);

  for (const batch of chunk(ITEMS, 30)) {
    const tx = await marketplace.setItemBatch(
      batch.map(i => i.gameId),
      batch.map(i => i.category),
      batch.map(i => i.itemId),
      batch.map(i => i.name),
      batch.map(i => i.price),
      batch.map(_ => true),   // all enabled
      batch.map(i => i.itemType),
      batch.map(i => i.metadata),
      batch.map(i => i.consumable),
    );
    await tx.wait();
    console.log(`  ✅ Batch of ${batch.length} items — tx: ${tx.hash}`);
  }

  console.log("Done.");
}

main().catch((e) => { console.error(e); process.exit(1); });
