import { Link, useLocation } from "react-router-dom";
import { useWallet } from "../context/WalletContext";

function Navbar() {
  const { account, isConnecting, connectWallet, disconnectWallet } = useWallet();
  const location = useLocation();

  const formatAddress = (addr) => {
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <span className="gradient-text">FluxFi</span>
      </div>

      <div className="navlinks">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>Dashboard</Link>
        <Link to="/deposit" className={location.pathname === "/deposit" ? "active" : ""}>Deposit</Link>
        <Link to="/withdraw" className={location.pathname === "/withdraw" ? "active" : ""}>Withdraw</Link>
        <Link to="/borrow" className={location.pathname === "/borrow" ? "active" : ""}>Borrow</Link>
        <Link to="/stake" className={location.pathname === "/stake" ? "active" : ""}>Stake</Link>
      </div>

      <div className="wallet-controls">
        {account ? (
          <button className="btn btn-outline" onClick={disconnectWallet}>
            {formatAddress(account)}
          </button>
        ) : (
          <button 
            className="btn btn-primary" 
            onClick={connectWallet}
            disabled={isConnecting}
          >
            {isConnecting ? "Connecting..." : "Connect Wallet"}
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;