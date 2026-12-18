# DecorLuxe

DecorLuxe is a full-stack furniture and home-decor e-commerce application. It brings product discovery, customer accounts, seller workflows, order management, online checkout, and interactive furniture customisation into one application.

> **Project status:** This repository contains an existing application under active refinement. The documentation describes the code currently present; payment, blockchain, and deployment integrations should be configured and verified in the target environment before production use.

## Features

- Customer registration, login, profile, cart, and wishlist.
- Furniture and home-decor product browsing, categories, search, and product details.
- Seller registration, product/stock management, and order views.
- Admin pages for users, sellers, products, and analytics.
- Checkout and Razorpay integration.
- Furniture visualisation/customisation components built with React Three Fiber and Three.js.
- Optional blockchain-related order receipt and IPFS service code.
- Product sentiment and chat-related backend routes.

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | React 18, React Router, Axios, Bootstrap, Material UI, Tailwind CSS |
| 3D | Three.js, React Three Fiber, Drei |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens, Argon2 |
| Payments | Razorpay |
| Optional Web3/IPFS | ethers.js, Polygon RPC, Pinata, Solidity |
| Smart contracts | Solidity, Hardhat configuration |

## Repository layout

```text
.
├── backend/
│   ├── config/              # Database configuration
│   ├── controllers/         # Request handlers
│   ├── middleware/          # Authentication and upload middleware
│   ├── models/              # Mongoose models
│   ├── routes/              # Express route definitions
│   ├── services/            # Payment, blockchain, and IPFS services
│   ├── server.js            # Express application entry point
│   ├── package.json
│   └── .env.example
├── contracts/               # Solidity contracts
├── docs/                    # Project and architecture documentation
└── furniture-frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   └── App.js
    └── package.json
```

## Prerequisites

- Node.js (use an active LTS release)
- npm
- MongoDB instance (local or hosted)
- Git

External credentials are needed only for the integrations you intend to use (for example, email delivery, Razorpay, or Pinata).

## Local setup

### 1. Clone the repository

```bash
git clone https://github.com/thewizlaw/decorluxe.git
cd decorluxe
```

### 2. Configure the backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and provide your own values. At minimum, configure `MONGO_URI` and a strong, random `JWT_SECRET`. Add payment, email, wallet, and IPFS credentials only when using those features.

Start the API:

```bash
npm run dev
```

The backend uses port `5000` by default; set `PORT` to override it.

### 3. Configure the frontend

In a second terminal:

```bash
cd furniture-frontend
npm install
npm start
```

The Create React App development server normally runs at [http://localhost:3000](http://localhost:3000).

> **API URL:** Review the frontend API client/configuration and set it to the backend URL used by your environment. This repository may contain local development URLs that need changing before deployment.

## Environment variables

See [backend/.env.example](backend/.env.example) for the variable names referenced by the current backend. Never commit a real `.env` file, private key, API secret, database URI, or production credential.

| Variable | Purpose |
| --- | --- |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `PORT` | Optional backend port (defaults to 5000) |
| `FRONTEND_URL` | Frontend origin for deployment/CORS configuration |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Admin credentials where the admin login flow is enabled |
| `DESIGNER_EMAIL`, `DESIGNER_PASSWORD` | Designer credentials where the designer login flow is enabled |
| `EMAIL_USER`, `EMAIL_PASS` | SMTP/Gmail credentials for signup OTP email |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Razorpay server credentials |
| `ADMIN_WALLET_ADDRESS` | Wallet address used by blockchain payment verification |
| `PINATA_API_KEY`, `PINATA_SECRET_KEY` | Pinata credentials for IPFS receipt storage |
| `HASH_SECRET` | Secret used by the simulated transaction-hash service |
| `POLYGON_MUMBAI_RPC`, `ADMIN_PRIVATE_KEY` | Legacy/test-network Hardhat configuration; do not use a production wallet key in local demos |

Some integrations are optional and may require additional setup. Keep secrets on the server; never expose backend secrets in frontend variables.

## Useful commands

| Directory | Command | Description |
| --- | --- | --- |
| `backend` | `npm run dev` | Start API with Nodemon |
| `backend` | `npm start` | Start API |
| `furniture-frontend` | `npm start` | Start React development server |
| `furniture-frontend` | `npm test` | Run frontend tests |
| `furniture-frontend` | `npm run build` | Create production build |

## Architecture and API

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the high-level component map, request flow, and current implementation notes.

The Express API is organised around route modules mounted under `/api`. Routes delegate to controllers, which use Mongoose models and service modules for external integrations. The React application uses React Router for page navigation.

## Security and production checklist

Before deploying:

- Replace all example credentials and configure secrets through the hosting provider's environment-variable manager.
- Ensure admin and designer credentials are explicitly configured; do not rely on hard-coded defaults.
- Restrict CORS to the deployed frontend origin.
- Review authentication and role checks on every privileged route.
- Validate request bodies, quantities, prices, and ownership on the server.
- Verify Razorpay signatures server-side and test failure/retry paths.
- Review blockchain payment verification and receipt storage independently; do not treat demo/test-network flows as production payment infrastructure.
- Add rate limiting, security headers, structured logging, and automated backend tests.
- Confirm upload storage, file-size limits, and static file access rules.
- Audit dependencies and remove unused packages only after checking imports and runtime paths.

## Contributing

1. Create a feature branch.
2. Keep changes focused and document configuration changes.
3. Run the frontend build and relevant tests.
4. Never commit secrets, generated build output, or dependency directories.
5. Open a pull request with a summary and test evidence.

## License

No project license is currently declared. Contact the repository owner before redistributing or reusing the code.
