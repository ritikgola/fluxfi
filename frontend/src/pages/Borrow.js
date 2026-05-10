import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useWallet } from '../context/WalletContext';
import { mockBorrow } from '../contract';

function Borrow() {
  const { account } = useWallet();
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState('');

  const handleBorrow = async (e) => {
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
      await mockBorrow(amount);
      setMessage("Borrow successful!");
      setAmount('');
    } catch (error) {
      console.error(error);
      setMessage("Transaction failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  // Mock calculations
  const maxBorrow = 10000;
  const ltv = amount ? (Number(amount) / maxBorrow) * 100 : 0;
  let healthColor = 'var(--success)';
  if (ltv > 50) healthColor = 'var(--warning)';
  if (ltv > 80) healthColor = 'var(--danger)';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="page-container"
    >
      <div className="page-header" style={{ textAlign: 'center' }}>
        <h1>Borrow Assets</h1>
        <p>Borrow against your supplied collateral.</p>
      </div>

      <div className="glass-panel panel">
        <form onSubmit={handleBorrow}>
          <div className="input-group">
            <label>Borrow Amount (USDC)</label>
            <div className="input-wrapper">
              <input 
                type="number" 
                step="1" 
                placeholder="0.00" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={isProcessing}
              />
              <span className="input-suffix">USDC</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }} onClick={() => setAmount(maxBorrow.toString())}>Available to borrow: {maxBorrow} USDC</span>
            </div>
          </div>

          <div style={{ marginBottom: '2rem', padding: '1.25rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Borrow APY</span>
              <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>7.82%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Health Factor</span>
              <span style={{ color: healthColor, fontWeight: '600' }}>{ltv > 0 ? (100 - ltv).toFixed(1) : '100'}%</span>
            </div>
            
            {/* LTV Progress Bar */}
            <div style={{ width: '100%', height: '8px', background: 'var(--bg-secondary)', borderRadius: '4px', overflow: 'hidden' }}>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(ltv, 100)}%` }}
                style={{ height: '100%', background: healthColor, borderRadius: '4px' }}
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%' }}
            disabled={isProcessing || ltv > 100}
          >
            {isProcessing ? "Processing..." : "Borrow USDC"}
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

export default Borrow;
