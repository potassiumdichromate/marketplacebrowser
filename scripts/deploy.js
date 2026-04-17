const { ethers } = require("hardhat");
require("dotenv").config();

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address);
  console.log("Balance:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "OG");

  const treasury = process.env.TREASURY_ADDRESS;
  const usdt     = process.env.USDT_ADDRESS;
  const usdc     = process.env.USDC_ADDRESS;

  if (!treasury || !usdt || !usdc) {
    throw new Error("Set TREASURY_ADDRESS, USDT_ADDRESS, USDC_ADDRESS in .env");
  }

  const Marketplace = await ethers.getContractFactory("UnifiedGameMarketplace");
  const marketplace = await Marketplace.deploy(treasury, [usdt, usdc]);
  await marketplace.waitForDeployment();

  const addr = await marketplace.getAddress();
  console.log("\n✅ UnifiedGameMarketplace deployed at:", addr);
  console.log("   Treasury:", treasury);
  console.log("   USDT:", usdt);
  console.log("   USDC:", usdc);
  console.log("\nAdd to your .env: MARKETPLACE_ADDRESS=" + addr);
}

main().catch((e) => { console.error(e); process.exit(1); });
