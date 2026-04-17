import { useState } from "react";
import { GAMES, ALL_GAMES_ID, type CatalogItem } from "../config/games";
import { ItemCard } from "./ItemCard";
import { PurchaseModal } from "./PurchaseModal";

interface Selected {
  gameId:   string;
  category: string;
  item:     CatalogItem;
}

export function Marketplace() {
  const [activeGame, setActiveGame] = useState<string>(ALL_GAMES_ID);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selected, setSelected] = useState<Selected | null>(null);

  const visibleGames = activeGame === ALL_GAMES_ID
    ? GAMES
    : GAMES.filter(g => g.id === activeGame);

  const allCategoryIds = ["all", ...new Set(GAMES.flatMap(g => g.categories.map(c => c.id)))];

  return (
    <div style={{ minHeight:"calc(100vh - 56px)", padding:"24px 24px 60px" }}>

      {/* Game tabs */}
      <div style={tabRow}>
        <GameTab id={ALL_GAMES_ID} name="All Games" active={activeGame === ALL_GAMES_ID} onClick={() => setActiveGame(ALL_GAMES_ID)} />
        {GAMES.map(g => (
          <GameTab key={g.id} id={g.id} name={g.name} active={activeGame === g.id} onClick={() => setActiveGame(g.id)} />
        ))}
      </div>

      {/* Category filter */}
      <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:28 }}>
        {allCategoryIds.map(id => (
          <button
            key={id}
            style={{ ...catBtn, ...(activeCategory === id ? catBtnActive : {}) }}
            onClick={() => setActiveCategory(id)}
          >
            {id === "all" ? "All Items" : id.charAt(0).toUpperCase() + id.slice(1)}
          </button>
        ))}
      </div>

      {/* Grid per game */}
      {visibleGames.map(game => {
        const cats = activeCategory === "all"
          ? game.categories
          : game.categories.filter(c => c.id === activeCategory);

        if (!cats.length) return null;

        return (
          <section key={game.id} style={{ marginBottom: 48 }}>
            <h2 style={gameTitle}>{game.name}</h2>
            {cats.map(cat => (
              <div key={cat.id} style={{ marginBottom: 32 }}>
                <div style={catHeader}>
                  <span style={{ fontSize:20 }}>{cat.icon}</span>
                  <span style={{ fontWeight:700, color:"#e2e8f0" }}>{cat.label}</span>
                  <span style={itemCount}>{cat.items.length} items</span>
                </div>
                <div style={grid}>
                  {cat.items.map(item => (
                    <ItemCard
                      key={item.itemId}
                      gameId={game.id}
                      category={cat.id}
                      item={item}
                      onClick={() => setSelected({ gameId: game.id, category: cat.id, item })}
                    />
                  ))}
                </div>
              </div>
            ))}
          </section>
        );
      })}

      {!visibleGames.some(g => (activeCategory === "all" ? g.categories : g.categories.filter(c => c.id === activeCategory)).length > 0) && (
        <div style={{ textAlign:"center", color:"#4b5563", marginTop:80 }}>
          No items found in this category.
        </div>
      )}

      {selected && (
        <PurchaseModal
          gameId={selected.gameId}
          category={selected.category}
          item={selected.item}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

function GameTab({ id, name, active, onClick }: { id:string; name:string; active:boolean; onClick:()=>void }) {
  return (
    <button
      style={{
        ...gameTab,
        ...(active ? { background:"linear-gradient(135deg,#1d4ed8,#7c3aed)", color:"#fff", borderColor:"transparent" } : {}),
      }}
      onClick={onClick}
    >
      {name}
    </button>
  );
}

const tabRow: React.CSSProperties = {
  display: "flex",
  gap: 10,
  flexWrap: "wrap",
  marginBottom: 20,
};

const gameTab: React.CSSProperties = {
  background: "#1f2937",
  border: "1px solid #374151",
  borderRadius: 10,
  color: "#9ca3af",
  padding: "8px 18px",
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
  transition: "all 0.15s",
};

const catBtn: React.CSSProperties = {
  background: "#1f2937",
  border: "1px solid #374151",
  borderRadius: 99,
  color: "#6b7280",
  padding: "5px 16px",
  fontSize: 13,
  cursor: "pointer",
};

const catBtnActive: React.CSSProperties = {
  background: "#0f172a",
  border: "1px solid #3b82f6",
  color: "#3b82f6",
};

const gameTitle: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 800,
  color: "#f1f5f9",
  marginBottom: 16,
  paddingBottom: 8,
  borderBottom: "1px solid #1f2937",
};

const catHeader: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  marginBottom: 14,
};

const itemCount: React.CSSProperties = {
  background: "#1f2937",
  border: "1px solid #374151",
  borderRadius: 99,
  color: "#6b7280",
  fontSize: 11,
  padding: "2px 10px",
};

const grid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
  gap: 16,
};
