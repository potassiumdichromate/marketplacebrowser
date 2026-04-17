require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const PRIVATE_KEY = process.env.DEPLOYER_PRIVATE_KEY || "0x0000000000000000000000000000000000000000000000000000000000000001";

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: { enabled: true, runs: 200 },
    },
  },

  networks: {
    // 0G Mainnet — verify RPC + chainId at https://docs.0g.ai
    zeroG: {
      url: process.env.ZEROG_RPC_URL || "https://evmrpc-mainnet.0g.ai",
      chainId: 16888,
      accounts: [PRIVATE_KEY],
    },
    // 0G Newton Testnet (for testing before mainnet)
    zeroGTestnet: {
      url: "https://evmrpc-testnet.0g.ai",
      chainId: 16600,
      accounts: [PRIVATE_KEY],
    },
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 31337,
    },
  },

  // Etherscan-compatible verifier (set ZEROG_EXPLORER_API_KEY if 0G has one)
  etherscan: {
    apiKey: {
      zeroG: process.env.ZEROG_EXPLORER_API_KEY || "placeholder",
    },
    customChains: [
      {
        network: "zeroG",
        chainId: 16888,
        urls: {
          apiURL: "https://scan.0g.ai/api",
          browserURL: "https://scan.0g.ai",
        },
      },
    ],
  },
};
