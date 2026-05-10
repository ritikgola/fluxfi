import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useWallet } from '../context/WalletContext';
import { getContract } from '../contract';
import { ethers } from 'ethers';

function Deposit() {
  const { account } = useWallet();
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState('');

  const handleDeposit = async (e) => {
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
      // Since deposit is payable in FluxFi.sol, we pass value
      const tx = await contract.deposit({ value: ethers.parseEther(amount.toString()) });
      await tx.wait();
      setMessage("Deposit successful!");
      setAmount('');
    } catch (error) {
      console.error(error);
      setMessage("Transaction failed. Make sure you have enough ETH.");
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
        <h1>Deposit Assets</h1>
        <p>Supply assets to the protocol to earn yield.</p>
      </div>

      <div className="glass-panel panel">
        <form onSubmit={handleDeposit}>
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
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }} onClick={() => setAmount('1.5')}>Balance: 1.5 ETH (Max)</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Current APY</span>
            <span style={{ color: 'var(--success)', fontWeight: '600' }}>4.5%</span>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%' }}
            disabled={isProcessing}
          >
            {isProcessing ? "Processing..." : "Supply ETH"}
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

export default Deposit;