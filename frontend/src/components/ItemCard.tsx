import { useOwnsItem } from "../hooks/usePurchase";
import type { CatalogItem } from "../config/games";

const RARITY_GRADIENT: Record<string, string> = {
  COMMON:    "linear-gradient(135deg,#374151,#1f2937)",
  UNCOMMON:  "linear-gradient(135deg,#14532d,#1f2937)",
  RARE:      "linear-gradient(135deg,#1e3a5f,#1f2937)",
  EPIC:      "linear-gradient(135deg,#4a1d96,#1f2937)",
  LEGENDARY: "linear-gradient(135deg,#78350f,#1f2937)",
  MYTHIC:    "linear-gradient(135deg,#7f1d1d,#1f2937)",
};

const RARITY_BORDER: Record<string, string> = {
  COMMON:    "#374151",
  UNCOMMON:  "#22c55e",
  RARE:      "#3b82f6",
  EPIC:      "#a855f7",
  LEGENDARY: "#f59e0b",
  MYTHIC:    "#ef4444",
};

interface Props {
  gameId:   string;
  category: string;
  item:     CatalogItem;
  onClick:  () => void;
}

export function ItemCard({ gameId, category, item, onClick }: Props) {
  const { data: owned } = useOwnsItem(gameId, category, item.itemId);
  const border   = item.rarity ? RARITY_BORDER[item.rarity]   ?? "#374151" : "#374151";
  const gradient = item.rarity ? RARITY_GRADIENT[item.rarity] ?? RARITY_GRADIENT.COMMON : RARITY_GRADIENT.COMMON;

  return (
    <div
      style={{ ...card, background: gradient, border: `1px solid ${border}`, opacity: owned && !item.consumable ? 0.7 : 1 }}
      onClick={owned && !item.consumable ? undefined : onClick}
    >
      {item.popular && <div style={popularBadge}>★ Popular</div>}
      {owned && !item.consumable && <div style={ownedBadge}>Owned</div>}

      {/* Icon / image */}
      <div style={iconWrap}>
        {item.image
          ? <img src={item.image} alt={item.name} style={{ width:64, height:64, objectFit:"contain" }} />
          : <span style={{ fontSize:40 }}>{ITEM_EMOJI[item.itemType] ?? "📦"}</span>
        }
      </div>

      <div style={{ padding:"10px 14px 14px" }}>
        <div style={{ fontWeight:700, fontSize:14, color:"#f1f5f9", marginBottom:4 }}>{item.name}</div>
        {item.rarity && (
          <div style={{ fontSize:10, color: border, fontWeight:600, textTransform:"uppercase", marginBottom:6 }}>
            {item.rarity}
          </div>
        )}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ color:"#22c55e", fontWeight:800, fontSize:16 }}>
            ${(item.price / 100).toFixed(2)}
          </span>
          {(!owned || item.consumable) && (
            <button style={buyBtn}>Buy</button>
          )}
        </div>
      </div>
    </div>
  );
}

const ITEM_EMOJI: Record<string, string> = {
  gun:  "🔫",
  car:  "🚗",
  skin: "🎨",
  coin: "🪙",
  gem:  "💎",
  pack: "📦",
};

const card: React.CSSProperties = {
  borderRadius: 14,
  cursor: "pointer",
  transition: "transform 0.15s, box-shadow 0.15s",
  position: "relative",
  overflow: "hidden",
};

const iconWrap: React.CSSProperties = {
  height: 100,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(0,0,0,0.2)",
};

const popularBadge: React.CSSProperties = {
  position: "absolute",
  top: 8,
  left: 8,
  background: "#f59e0b",
  color: "#000",
  fontSize: 10,
  fontWeight: 700,
  padding: "2px 8px",
  borderRadius: 99,
};

const ownedBadge: React.CSSProperties = {
  position: "absolute",
  top: 8,
  right: 8,
  background: "#22c55e",
  color: "#000",
  fontSize: 10,
  fontWeight: 700,
  padding: "2px 8px",
  borderRadius: 99,
};

const buyBtn: React.CSSProperties = {
  background: "linear-gradient(135deg,#1d4ed8,#7c3aed)",
  border: "none",
  borderRadius: 8,
  color: "#fff",
  fontSize: 12,
  fontWeight: 700,
  padding: "5px 14px",
  cursor: "pointer",
};
