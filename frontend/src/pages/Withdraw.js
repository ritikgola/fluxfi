import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useWallet } from '../context/WalletContext';
import { getContract } from '../contract';
import { ethers } from 'ethers';

function Withdraw() {
  const { account } = useWallet();
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState('');

  const handleWithdraw = async (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setMessage("Please enter a valid amount");
      return;
    }

    if (!account) {
      setMessage("Please connect your wallet first");
      return;
    }

    setIsProcessing(true);
    setMessage('');

    try {
      const contract = await getContract();
      const tx = await contract.withdraw(ethers.parseEther(amount.toString()));
      await tx.wait();
      setMessage("Withdrawal successful!");
      setAmount('');
    } catch (error) {
      console.error(error);
      setMessage("Transaction failed. Check your balance.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="page-container"
    >
      <div className="page-header" style={{ textAlign: 'center' }}>
        <h1>Withdraw Assets</h1>
        <p>Remove your supplied assets from the protocol.</p>
      </div>

      <div className="glass-panel panel">
        <form onSubmit={handleWithdraw}>
          <div className="input-group">
            <label>Amount (ETH)</label>
            <div className="input-wrapper">
              <input 
                type="number" 
                step="0.001" 
                placeholder="0.00" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={isProcessing}
              />
              <span className="input-suffix">ETH</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }} onClick={() => setAmount('2.45')}>Supplied: 2.45 ETH (Max)</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Remaining Balance</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{amount ? Math.max(0, 2.45 - Number(amount)).toFixed(2) : '2.45'} ETH</span>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', background: 'linear-gradient(135deg, var(--danger), #b91c1c)', boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)' }}
            disabled={isProcessing}
          >
            {isProcessing ? "Processing..." : "Withdraw ETH"}
          </button>

          {message && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem', color: message.includes('success') ? 'var(--success)' : 'var(--danger)' }}
            >
              {message}
            </motion.p>
          )}
        </form>
      </div>
    </motion.div>
  );
}

export default Withdraw;