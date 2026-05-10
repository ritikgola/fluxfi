import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useWallet } from '../context/WalletContext';
import { mockStake } from '../contract';

function Stake() {
  const { account } = useWallet();
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState('');

  const handleStake = async (e) => {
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
      await mockStake(amount);
      setMessage("Staking successful!");
      setAmount('');
    } catch (error) {
      console.error(error);
      setMessage("Transaction failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  const apy = 12.5; // Fixed mock APY
  const projectedYearly = amount ? (Number(amount) * apy / 100).toFixed(2) : '0.00';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="page-container"
    >
      <div className="page-header" style={{ textAlign: 'center' }}>
        <h1>Stake FLUX</h1>
        <p>Lock your FLUX tokens to earn protocol rewards.</p>
      </div>

      <div className="glass-panel panel">
        <form onSubmit={handleStake}>
          <div className="input-group">
            <label>Stake Amount (FLUX)</label>
            <div className="input-wrapper">
              <input 
                type="number" 
                step="1" 
                placeholder="0.00" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={isProcessing}
              />
              <span className="input-suffix">FLUX</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }} onClick={() => setAmount('5000')}>Balance: 5,000 FLUX (Max)</span>
            </div>
          </div>

          <div style={{ marginBottom: '2rem', padding: '1.25rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Staking APY</span>
              <span style={{ color: 'var(--accent-secondary)', fontWeight: '700', fontSize: '1.2rem' }}>{apy}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Projected Returns (1 Year)</span>
              <span style={{ color: 'var(--success)', fontWeight: '600' }}>+ {projectedYearly} FLUX</span>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', background: 'linear-gradient(135deg, var(--accent-secondary), #d946ef)' }}
            disabled={isProcessing}
          >
            {isProcessing ? "Processing..." : "Stake Tokens"}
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

export default Stake;
