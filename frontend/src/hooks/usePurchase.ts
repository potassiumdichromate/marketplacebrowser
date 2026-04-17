import { useState } from "react";
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract } from "wagmi";
import { parseUnits, keccak256, toBytes } from "viem";
import { MARKETPLACE_ADDRESS, MARKETPLACE_ABI, ERC20_ABI } from "../config/contracts";
import type { CatalogItem } from "../config/games";

export type PurchaseStatus = "idle" | "approving" | "purchasing" | "confirming" | "done" | "error";

export function usePurchase() {
  const { address } = useAccount();
  const [status, setStatus]   = useState<PurchaseStatus>("idle");
  const [txHash, setTxHash]   = useState<`0x${string}` | undefined>();
  const [error,  setError]    = useState<string | undefined>();

  const { writeContractAsync } = useWriteContract();
  const { data: receipt }      = useWaitForTransactionReceipt({ hash: txHash });

  async function buy(
    gameId:       string,
    category:     string,
    item:         CatalogItem,
    tokenAddress: `0x${string}`,
    tokenDecimals: number,
  ) {
    if (!address) { setError("Wallet not connected"); return; }
    setError(undefined);
    setStatus("idle");

    try {
      const price    = parseUnits((item.price / 100).toFixed(6), tokenDecimals);
      const orderId  = keccak256(toBytes(`${address}-${item.itemId}-${Date.now()}`));

      // 1. Approve
      setStatus("approving");
      const approveTx = await writeContractAsync({
        address: tokenAddress,
        abi:     ERC20_ABI,
        functionName: "approve",
        args: [MARKETPLACE_ADDRESS, price],
      });
      setTxHash(approveTx);

      // 2. Purchase
      setStatus("purchasing");
      const purchaseTx = await writeContractAsync({
        address: MARKETPLACE_ADDRESS,
        abi:     MARKETPLACE_ABI,
        functionName: "purchase",
        args: [gameId, category, item.itemId, tokenAddress, orderId],
      });
      setTxHash(purchaseTx);
      setStatus("confirming");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      setError(msg.slice(0, 120));
      setStatus("error");
    }
  }

  if (receipt && status === "confirming") setStatus("done");

  function reset() { setStatus("idle"); setTxHash(undefined); setError(undefined); }

  return { buy, status, txHash, error, reset };
}

export function useOwnsItem(gameId: string, category: string, itemId: string) {
  const { address } = useAccount();
  return useReadContract({
    address:      MARKETPLACE_ADDRESS,
    abi:          MARKETPLACE_ABI,
    functionName: "ownsItem",
    args:         [address!, gameId, category, itemId],
    query:        { enabled: !!address },
  });
}

export function useTokenBalance(tokenAddress: `0x${string}`) {
  const { address } = useAccount();
  return useReadContract({
    address:      tokenAddress,
    abi:          ERC20_ABI,
    functionName: "balanceOf",
    args:         [address!],
    query:        { enabled: !!address },
  });
}
