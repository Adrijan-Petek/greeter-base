# 📝 Greeter — Hardhat project for the Base network

A simple, well-documented Hardhat project that deploys a `Greeter` smart contract where people can set and read a greeting message.  

## What's included
- `contracts/Greeter.sol` — Solidity contract (0.8.20)
- `scripts/deploy.js` — Deploy script (Hardhat)
- `test/Greeter.js` — Automated tests (Hardhat + Mocha + Chai)
- `hardhat.config.js` — Config with `baseSepolia` and `base` networks (env-driven)
- GitHub Actions workflows for CI and manual deploy
- Step-by-step instructions

---

## Quick start

1. Clone the repository
```bash
git clone https://github.com/your-username/greeter-base.git
cd greeter-base
```

2. Install dependencies
```bash
npm install
```

3. Copy `.env.example` to `.env` and set values
```bash
cp .env.example .env
```

Example:
```
PRIVATE_KEY=0xabc...
BASE_SEPOLIA_RPC_URL=https://your-provider.example/base-sepolia
BASE_RPC_URL=https://your-provider.example/base-mainnet
BASESCAN_API_KEY=xxxxx
```

4. Compile the contract
```bash
npm run build
```

5. Run tests
```bash
npm test
```

---

## Deploy

Deploy to Base Sepolia:
```bash
npm run deploy:baseSepolia
```

Deploy to Base Mainnet (⚠️ real ETH required):
```bash
npm run deploy:base
```

---

## GitHub Actions

- `ci.yml`: compiles + tests on push/PR.  
- `deploy.yml`: manual deploy workflow (`workflow_dispatch`). Add repo secrets:  
  - `DEPLOY_PRIVATE_KEY`  
  - `BASE_SEPOLIA_RPC_URL`  
  - (optional) `BASE_RPC_URL`  

---

## Next steps

- Build a simple frontend to display and update messages.  
- Add multiple messages with history (like a mini message board).  
- Add moderation or ownership controls.

