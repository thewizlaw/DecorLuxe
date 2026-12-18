# DecorLuxe — Architecture Notes

## System overview

DecorLuxe is organised as a React single-page application, an Express API, a MongoDB database, and optional third-party services.

```text
Browser
  |
  v
React application (furniture-frontend)
  |  React Router / Axios / UI components
  v
Express API (backend/server.js)
  |-- Route modules
  |     |-- Authentication and accounts
  |     |-- Products, categories, search, reviews
  |     |-- Cart and wishlist
  |     |-- Checkout and orders
  |     |-- Seller and admin workflows
  |     |-- Sentiment and chat
  |
  |-- Middleware
  |     |-- JWT authentication
  |     |-- Upload handling
  |
  |-- Controllers and services
  |     |-- Business operations
  |     |-- Razorpay
  |     |-- Blockchain / IPFS receipt helpers
  |
  v
MongoDB (Mongoose models)

Optional integrations:
- Razorpay for payment checkout
- Email provider via Nodemailer for signup OTP
- Polygon-compatible RPC and ethers.js for blockchain verification
- Pinata/IPFS for digital receipt storage
```

## Frontend

The React application entry point is `furniture-frontend/src/index.js`; route definitions are centralised in `furniture-frontend/src/App.js`. Page and feature components live under `src/components`, including customer, seller, admin, payment, category, and designer experiences.

The frontend uses React Router v6, Axios, Bootstrap, Material UI, Tailwind CSS, and Three.js-based packages. The project currently contains multiple UI libraries; avoid removing or consolidating them until component imports and styles have been audited.

## Backend

The backend starts from `backend/server.js` (the package scripts invoke this file). It connects to MongoDB through `backend/config/db.js`, mounts Express routers from `backend/routes`, and uses controllers, models, middleware, and services to implement application behaviour.

- `routes/`: HTTP endpoints and middleware composition.
- `controllers/`: request handling and business logic.
- `models/`: Mongoose schemas.
- `middleware/`: authentication and upload helpers.
- `services/`: integrations such as blockchain and IPFS receipt handling.
- `config/`: infrastructure configuration.

## Authentication

The backend issues and verifies JWTs using `JWT_SECRET`. Customer and seller passwords are handled with Argon2 in the account flows. Some authentication middleware attaches the decoded identity/role to the request; route-level authorization should be reviewed to ensure each privileged operation checks the correct role and resource ownership.

The current login implementation also supports configurable admin and designer credentials. Set these explicitly through environment variables and do not use sample credentials in a deployed environment.

## Payments and Web3

The codebase includes a Razorpay checkout flow and optional blockchain-related verification/receipt services. These are separate integration paths and should be tested independently. Verify payment signatures, server-side order totals, transaction destination/value, and idempotency before considering any flow production-ready.

The Solidity receipt contract is in `contracts/OrderReceipt.sol`. The repository also contains a Hardhat configuration under `backend/hardhat.config.js`; confirm the configured network and compatible contract dependencies before compiling or deploying.

## Configuration

Copy `backend/.env.example` to `backend/.env` and populate values locally. Never store real credentials in source control. Frontend configuration should contain only public values; secrets must remain in the backend.

## Known maintenance items

The following are observations from a static repository review, not claims that every flow is broken:

1. The backend contains both `server.js` and an older `index.js`; the package scripts currently start `server.js`. Confirm whether `index.js` is used by any deployment target before removing it.
2. The backend has more than one database connection implementation/variable naming pattern. The active server imports `config/db.js`, which reads `MONGO_URI`.
3. The frontend package includes several overlapping UI libraries. Consolidate only after import and visual regression checks.
4. The backend contains test/helper scripts and legacy deployment configuration. Keep only those that are part of a documented workflow.
5. Authentication, payment verification, upload handling, CORS, and role-based access need a dedicated security review and automated tests.

## Suggested verification

From `furniture-frontend`:

```bash
npm ci
npm run build
npm test -- --watchAll=false
```

From `backend`:

```bash
npm ci
npm start
```

The repository does not currently provide a complete automated backend test suite. A successful frontend build or API startup alone does not prove all business workflows are correct.
