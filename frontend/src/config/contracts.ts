// ── Fill these after you run `npm run deploy` in the contracts folder ─────────
export const MARKETPLACE_ADDRESS = import.meta.env.VITE_MARKETPLACE_ADDRESS as `0x${string}`;
export const USDT_ADDRESS        = import.meta.env.VITE_USDT_ADDRESS        as `0x${string}`;
export const USDC_ADDRESS        = import.meta.env.VITE_USDC_ADDRESS        as `0x${string}`;

export const STABLECOINS = [
  { symbol: "USDT", address: USDT_ADDRESS, decimals: 6 },
  { symbol: "USDC", address: USDC_ADDRESS, decimals: 6 },
] as const;

// ── ABIs (minimal — only functions the frontend calls) ────────────────────────
export const MARKETPLACE_ABI = [
  {
    name: "purchase",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "gameId",       type: "string"  },
      { name: "category",     type: "string"  },
      { name: "itemId",       type: "string"  },
      { name: "paymentToken", type: "address" },
      { name: "orderId",      type: "bytes32" },
    ],
    outputs: [],
  },
  {
    name: "getItem",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "gameId",   type: "string" },
      { name: "category", type: "string" },
      { name: "itemId",   type: "string" },
    ],
    outputs: [
      {
        type: "tuple",
        components: [
          { name: "name",       type: "string"  },
          { name: "price",      type: "uint256" },
          { name: "enabled",    type: "bool"    },
          { name: "itemType",   type: "string"  },
          { name: "metadata",   type: "string"  },
          { name: "consumable", type: "bool"    },
        ],
      },
    ],
  },
  {
    name: "ownsItem",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "buyer",    type: "address" },
      { name: "gameId",   type: "string"  },
      { name: "category", type: "string"  },
      { name: "itemId",   type: "string"  },
    ],
    outputs: [{ type: "bool" }],
  },
] as const;

export const ERC20_ABI = [
  {
    name: "approve",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "spender", type: "address" },
      { name: "amount",  type: "uint256" },
    ],
    outputs: [{ type: "bool" }],
  },
  {
    name: "allowance",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "owner",   type: "address" },
      { name: "spender", type: "address" },
    ],
    outputs: [{ type: "uint256" }],
  },
  {
    name: "balanceOf",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ type: "uint256" }],
  },
] as const;
