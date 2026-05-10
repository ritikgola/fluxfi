import { ethers } from "ethers";

export const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export const abi = [
  "function deposit() payable",
  "function withdraw(uint256 amount)",
  "function getBalance() view returns (uint256)",
  "event Deposited(address indexed user, uint256 amount)",
  "event Withdrawn(address indexed user, uint256 amount)"
];

export async function getContract() {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed");
  }

  await window.ethereum.request({ method: "eth_requestAccounts" });

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  return new ethers.Contract(contractAddress, abi, signer);
}

// --- Mock Functions for New Features ---

// Helper to simulate network delay
const delay = (ms) => new Promise(res => setTimeout(res, ms));

export async function mockBorrow(amount) {
  await delay(2000); // Simulate transaction time
  console.log(`Mock Borrowed: ${amount} ETH`);
  return true;
}

export async function mockRepay(amount) {
  await delay(2000);
  console.log(`Mock Repaid: ${amount} ETH`);
  return true;
}

export async function mockStake(amount) {
  await delay(2000);
  console.log(`Mock Staked: ${amount} FLUX`);
  return true;
}

export async function mockUnstake(amount) {
  await delay(2000);
  console.log(`Mock Unstaked: ${amount} FLUX`);
  return true;
}