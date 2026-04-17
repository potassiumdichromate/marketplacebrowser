import { createConfig, http } from "wagmi";
import { injected, metaMask, coinbaseWallet } from "wagmi/connectors";
import { zeroG } from "./chain";

export const wagmiConfig = createConfig({
  chains: [zeroG],
  connectors: [
    injected(),
    metaMask(),
    coinbaseWallet({ appName: "Unified Game Marketplace" }),
  ],
  transports: {
    [zeroG.id]: http(),
  },
});
