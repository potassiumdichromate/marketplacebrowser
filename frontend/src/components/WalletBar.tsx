import { useAccount, useConnect, useDisconnect, useSwitchChain } from "wagmi";
import { formatUnits } from "viem";
import { STABLECOINS } from "../config/contracts";
import { useTokenBalance } from "../hooks/usePurchase";
import { zeroG } from "../config/chain";

export function WalletBar() {
  const { address, isConnected, chain } = useAccount();
  const { connect, connectors }         = useConnect();
  const { disconnect }                  = useDisconnect();
  const { switchChain }                 = useSwitchChain();
  const wrongNetwork = isConnected && chain?.id !== zeroG.id;

  return (
    <div style={bar}>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <span style={{ fontSize:20, fontWeight:800, letterSpacing:-0.5, color:"#f1f5f9" }}>
          🎮 GameMarket
        </span>
        <span style={{ color:"#4b5563", fontSize:13 }}>Unified Marketplace</span>
      </div>

      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        {isConnected ? (
          <>
            {wrongNetwork && (
              <button style={{ ...btn, background:"#7f1d1d", color:"#fca5a5" }} onClick={() => switchChain({ chainId: zeroG.id })}>
                Switch to 0G
              </button>
            )}
            <Balances />
            <div style={addrChip}>
              {address?.slice(0,6)}…{address?.slice(-4)}
            </div>
            <button style={{ ...btn, background:"#1f2937" }} onClick={() => disconnect()}>
              Disconnect
            </button>
          </>
        ) : (
          <div style={{ display:"flex", gap:8 }}>
            {connectors.map(c => (
              <button key={c.id} style={{ ...btn, background:"linear-gradient(135deg,#1d4ed8,#7c3aed)" }} onClick={() => connect({ connector: c })}>
                {c.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Balances() {
  return (
    <div style={{ display:"flex", gap:8 }}>
      {STABLECOINS.map(t => (
        <BalancePill key={t.symbol} symbol={t.symbol} address={t.address} decimals={t.decimals} />
      ))}
    </div>
  );
}

function BalancePill({ symbol, address, decimals }: { symbol:string; address:`0x${string}`; decimals:number }) {
  const { data } = useTokenBalance(address);
  const val = data ? parseFloat(formatUnits(data, decimals)).toFixed(2) : "—";
  return (
    <div style={{ background:"#1f2937", border:"1px solid #374151", borderRadius:8, padding:"4px 12px", fontSize:13, color:"#94a3b8" }}>
      <span style={{ color:"#22c55e", fontWeight:700 }}>{val}</span> {symbol}
    </div>
  );
}

const bar: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px 24px",
  background: "#111827",
  borderBottom: "1px solid #1f2937",
  position: "sticky",
  top: 0,
  zIndex: 100,
};

const btn: React.CSSProperties = {
  border: "none",
  borderRadius: 8,
  color: "#fff",
  padding: "7px 14px",
  fontSize: 13,
  fontWeight: 600,
  cursor: "pointer",
};

const addrChip: React.CSSProperties = {
  background: "#1f2937",
  border: "1px solid #374151",
  borderRadius: 8,
  padding: "4px 12px",
  fontSize: 13,
  color: "#d1d5db",
  fontFamily: "monospace",
};
