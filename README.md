# FluxFi - Decentralized Finance Interface

![FluxFi Banner](https://img.shields.io/badge/FluxFi-DeFi%20Platform-6366f1?style=for-the-badge)

FluxFi is a modern, premium Decentralized Finance (DeFi) frontend application built with React, Ethers.js, and Framer Motion. It features a sleek glassmorphic dark-mode design and provides users with a comprehensive suite of tools to manage their digital assets.

## 🚀 Features

- **Wallet Connection:** Seamlessly connect to MetaMask and other Web3 wallets.
- **Premium UI/UX:** Stunning dark-mode interface with glassmorphism, dynamic gradients, and smooth animations.
- **Dashboard & Portfolio:** Track your asset balances and view real-time market rates (APYs).
- **Supply & Withdraw:** Deposit collateral to earn yield and withdraw at any time.
- **Borrowing Interface:** Borrow assets against your collateral with dynamic Loan-to-Value (LTV) and health factor visualization.
- **Staking:** Lock your FLUX tokens to earn protocol rewards with projected yield calculators.

## 🛠 Tech Stack

- **Frontend:** React, React Router
- **Web3:** Ethers.js (v6)
- **Styling:** CSS (Custom variables, glassmorphism), Framer Motion (Animations)
- **Backend/Smart Contracts:** Hardhat, Node.js, Solidity

## 📦 Getting Started

### Prerequisites

- Node.js (v18+)
- MetaMask browser extension

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ritikgola/fluxfi.git
   cd fluxfi
   ```

2. Install backend/smart contract dependencies:
   ```bash
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

### Running Locally

1. Start the local Hardhat network:
   ```bash
   npx hardhat node
   ```

2. Deploy the smart contract locally:
   ```bash
   npx hardhat run scripts/deploy.js --network localhost
   ```

3. Start the backend server (optional):
   ```bash
   npm start
   ```

4. Start the React frontend application:
   ```bash
   cd frontend
   npm start
   ```

Open `http://localhost:3000` in your browser. Ensure your MetaMask is connected to `Localhost 8545`.

## 📜 License
MIT License
