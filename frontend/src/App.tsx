import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { wagmiConfig } from "./config/wagmi";
import { WalletBar } from "./components/WalletBar";
import { Marketplace } from "./components/Marketplace";

const queryClient = new QueryClient();

export default function App() {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <WalletBar />
        <Marketplace />
      </QueryClientProvider>
    </WagmiProvider>
  );
}
