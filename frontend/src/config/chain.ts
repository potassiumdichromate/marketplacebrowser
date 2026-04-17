import { defineChain } from "viem";

// 0G Mainnet — verify at https://docs.0g.ai if RPC/chainId changes
export const zeroG = defineChain({
  id: 16888,
  name: "0G Mainnet",
  nativeCurrency: { name: "OG", symbol: "OG", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://evmrpc-mainnet.0g.ai"] },
  },
  blockExplorers: {
    default: { name: "0G Scan", url: "https://scan.0g.ai" },
  },
});
