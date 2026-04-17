import { useState } from "react";
import { formatUnits } from "viem";
import { STABLECOINS } from "../config/contracts";
import { usePurchase, useTokenBalance } from "../hooks/usePurchase";
import type { CatalogItem } from "../config/games";

const RARITY_COLOR: Record<string, string> = {
  COMMON:    "#9ca3af",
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
  onClose:  () => void;
}

export function PurchaseModal({ gameId, category, item, onClose }: Props) {
  const [selectedToken, setSelectedToken] = useState(0);
  const token  = STABLECOINS[selectedToken];
  const { buy, status, txHash, error, reset } = usePurchase();
  const { data: balance } = useTokenBalance(token.address);

  const priceFormatted = `$${(item.price / 100).toFixed(2)}`;
  const balanceFormatted = balance
    ? `${parseFloat(formatUnits(balance, token.decimals)).toFixed(2)} ${token.symbol}`
    : "—";

  function handleBuy() {
    buy(gameId, category, item, token.address, token.decimals);
  }

  const rarityColor = item.rarity ? RARITY_COLOR[item.rarity] ?? "#9ca3af" : "#9ca3af";

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div style={styles.header}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            {item.image && <img src={item.image} alt={item.name} style={styles.itemImg} />}
            <div>
              <div style={{ fontSize:20, fontWeight:700 }}>{item.name}</div>
              {item.rarity && (
                <div style={{ color: rarityColor, fontSize:12, fontWeight:600, textTransform:"uppercase" }}>
                  {item.rarity}
                </div>
              )}
            </div>
          </div>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div style={styles.divider} />

        {/* Price */}
        <div style={styles.row}>
          <span style={styles.label}>Price</span>
          <span style={{ fontSize:24, fontWeight:800, color:"#22c55e" }}>{priceFormatted}</span>
        </div>

        {/* Token selector */}
        <div style={styles.row}>
          <span style={styles.label}>Pay with</span>
          <div style={styles.tokenRow}>
            {STABLECOINS.map((t, i) => (
              <button
                key={t.symbol}
                style={{ ...styles.tokenBtn, ...(i === selectedToken ? styles.tokenBtnActive : {}) }}
                onClick={() => setSelectedToken(i)}
              >
                {t.symbol}
              </button>
            ))}
          </div>
        </div>

        {/* Balance */}
        <div style={{ ...styles.row, marginBottom:24 }}>
          <span style={styles.label}>Your balance</span>
          <span style={{ color:"#94a3b8", fontSize:14 }}>{balanceFormatted}</span>
        </div>

        {/* Status messages */}
        {status === "approving"   && <StatusBadge color="#f59e0b">Approving {token.symbol}…</StatusBadge>}
        {status === "purchasing"  && <StatusBadge color="#3b82f6">Sending purchase tx…</StatusBadge>}
        {status === "confirming"  && <StatusBadge color="#3b82f6">Waiting for confirmation…</StatusBadge>}
        {status === "done"        && <StatusBadge color="#22c55e">Purchase complete! 🎉</StatusBadge>}
        {status === "error"       && <StatusBadge color="#ef4444">{error}</StatusBadge>}

        {txHash && (
          <a
            href={`https://scan.0g.ai/tx/${txHash}`}
            target="_blank"
            rel="noreferrer"
            style={styles.txLink}
          >
            View on explorer ↗
          </a>
        )}

        <div style={{ display:"flex", gap:12, marginTop:16 }}>
          {status === "done" || status === "error" ? (
            <button style={styles.btnSecondary} onClick={() => { reset(); onClose(); }}>Close</button>
          ) : (
            <>
              <button style={styles.btnSecondary} onClick={onClose}>Cancel</button>
              <button
                style={{ ...styles.btnPrimary, opacity: status !== "idle" ? 0.6 : 1 }}
                disabled={status !== "idle"}
                onClick={handleBuy}
              >
                {status === "idle" ? `Buy for ${priceFormatted}` : "Processing…"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <div style={{ background: color + "22", border: `1px solid ${color}`, borderRadius:8, padding:"8px 14px", fontSize:13, marginBottom:12, color }}>
      {children}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay:      { position:"fixed", inset:0, background:"rgba(0,0,0,0.75)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:1000 },
  modal:        { background:"#111827", border:"1px solid #1f2937", borderRadius:16, padding:28, width:"min(420px,92vw)", boxShadow:"0 24px 80px rgba(0,0,0,0.6)" },
  header:       { display:"flex", justifyContent:"space-between", alignItems:"flex-start" },
  itemImg:      { width:56, height:56, objectFit:"contain", borderRadius:8, background:"#1f2937" },
  closeBtn:     { background:"none", border:"none", color:"#6b7280", fontSize:18, cursor:"pointer", padding:4 },
  divider:      { height:1, background:"#1f2937", margin:"16px 0" },
  row:          { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 },
  label:        { color:"#6b7280", fontSize:14 },
  tokenRow:     { display:"flex", gap:8 },
  tokenBtn:     { background:"#1f2937", border:"1px solid #374151", borderRadius:8, color:"#9ca3af", padding:"6px 16px", cursor:"pointer", fontSize:13, fontWeight:600 },
  tokenBtnActive:{ background:"#1d4ed8", border:"1px solid #3b82f6", color:"#fff" },
  txLink:       { display:"block", fontSize:12, color:"#3b82f6", textDecoration:"none", marginBottom:8 },
  btnPrimary:   { flex:1, background:"linear-gradient(135deg,#1d4ed8,#7c3aed)", border:"none", borderRadius:10, color:"#fff", padding:"12px 0", fontSize:15, fontWeight:700, cursor:"pointer" },
  btnSecondary: { flex:1, background:"#1f2937", border:"1px solid #374151", borderRadius:10, color:"#9ca3af", padding:"12px 0", fontSize:15, fontWeight:600, cursor:"pointer" },
};
