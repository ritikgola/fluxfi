import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { getContract } from "../contract";

function Transactions() {

  const [txs, setTxs] = useState([]);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const contract = await getContract();
      const signer = contract.runner;
      const user = await signer.getAddress();

      // ✅ FIX: fetch from block 0 (important)
      const depositEvents = await contract.queryFilter(
        contract.filters.Deposited(user),
        0,
        "latest"
      );

      const withdrawEvents = await contract.queryFilter(
        contract.filters.Withdrawn(user),
        0,
        "latest"
      );

      const formatted = [
        ...depositEvents.map(e => ({
          type: "Deposit",
          amount: ethers.formatEther(e.args.amount),
          hash: e.transactionHash
        })),
        ...withdrawEvents.map(e => ({
          type: "Withdraw",
          amount: ethers.formatEther(e.args.amount),
          hash: e.transactionHash
        }))
      ];

      // ✅ sort latest first
      formatted.sort((a, b) => 0);

      setTxs(formatted.reverse());

    } catch (err) {
      console.error("TX error:", err);
    }
  };

 return (
  <div>
    <h3>Transaction History</h3>

    {txs.length === 0 ? (
      <p>No transactions</p>
    ) : (
      txs.map((tx, i) => (
        <div key={i} style={{
          padding: "10px",
          marginTop: "10px",
          borderRadius: "10px",
          background: "rgba(255,255,255,0.05)"
        }}>
          <b>{tx.type}</b> — {tx.amount} ETH
          <br />
          <small style={{ opacity: 0.6 }}>
            {tx.hash.slice(0, 10)}...
          </small>
        </div>
      ))
    )}
  </div>
);
}

export default Transactions;