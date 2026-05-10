import React from 'react';
import { motion } from 'framer-motion';
import { useWallet } from '../context/WalletContext';

function Dashboard() {
  const { account } = useWallet();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      className="dashboard-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="page-header">
        <motion.h1 variants={itemVariants}>Dashboard</motion.h1>
        <motion.p variants={itemVariants}>Welcome back to your FluxFi portfolio.</motion.p>
      </div>

      <motion.div className="dashboard-grid" variants={itemVariants}>
        {/* Asset Tracking - Total Balance */}
        <div className="glass-panel stat-card">
          <span className="stat-title">Total Balance</span>
          <span className="stat-value gradient-text">$12,450.80</span>
          <span className="stat-change positive">↑ 2.4% (24h)</span>
        </div>

        {/* Market Overview - APY */}
        <div className="glass-panel stat-card">
          <span className="stat-title">Supply APY</span>
          <span className="stat-value">5.24%</span>
          <span className="stat-change positive">↑ 0.1%</span>
        </div>

        <div className="glass-panel stat-card">
          <span className="stat-title">Borrow APY</span>
          <span className="stat-value">7.82%</span>
          <span className="stat-change negative">↓ 0.05%</span>
        </div>
      </motion.div>

      <motion.div className="glass-panel" style={{ padding: '0' }} variants={itemVariants}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Your Assets</h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="asset-table">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Balance</th>
                <th>APY</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="asset-info">
                    <div className="asset-icon" style={{background: 'rgba(99, 102, 241, 0.2)', color: 'var(--accent-primary)'}}>E</div>
                    <div>
                      <div style={{fontWeight: '600'}}>Ethereum</div>
                      <div style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>ETH</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div style={{fontWeight: '500'}}>2.45 ETH</div>
                  <div style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>$8,540.20</div>
                </td>
                <td style={{color: 'var(--success)'}}>4.5%</td>
                <td><span style={{padding: '0.25rem 0.5rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: '4px', fontSize: '0.85rem'}}>Supplying</span></td>
              </tr>
              <tr>
                <td>
                  <div className="asset-info">
                    <div className="asset-icon" style={{background: 'rgba(239, 68, 68, 0.2)', color: 'var(--danger)'}}>U</div>
                    <div>
                      <div style={{fontWeight: '600'}}>USDC</div>
                      <div style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>USDC</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div style={{fontWeight: '500'}}>3,910.60 USDC</div>
                  <div style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>$3,910.60</div>
                </td>
                <td style={{color: 'var(--success)'}}>6.2%</td>
                <td><span style={{padding: '0.25rem 0.5rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: '4px', fontSize: '0.85rem'}}>Supplying</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Dashboard;