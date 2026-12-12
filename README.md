# SplitLedger — Group Expense Tracker & Settlement Engine

## 1. Project Description
**SplitLedger** is a full-stack MERN web application built to simplify shared expense management for roommates, trips, and student groups. Instead of manually tracking receipts or making redundant back-and-forth payments, users log shared expenses with custom participant lists, filter spending by category or settlement status, and view a simplified list of minimum transactions required to settle all balances.

### Problem Solved
When multiple people pay for shared expenses (food, rent, utilities, travel) across different days, calculating net balances and minimizing the number of peer-to-peer transfers becomes error-prone. SplitLedger automates equal-split accounting, tracks settled vs. unsettled records, and computes optimal debt settlements in real time.

---

## 2. Features & Functionality
* **Expense Management (CRUD):** Add expenses with title, amount, category, date, payer, and comma-separated participants; toggle expenses between `Unsettled` and `Settled`; delete erroneous entries.
* **Minimum-Transaction Settlement Engine:** Computes each participant's net balance ($\text{Total Paid} - \text{Total Share}$) and uses a greedy two-pointer matching algorithm to minimize the number of settlement transfers.
* **MongoDB Category Aggregation:** Aggregates total expenditure and transaction counts per category (`Food`, `Rent`, `Travel`, `Utilities`, `Entertainment`, `Other`) directly at the database layer.
* **Dynamic Filtering:** Filter expense history simultaneously by category and settlement status (`All`, `Unsettled`, `Settled`).
* **Input Validation & Error Handling:** Enforces schema-level validation in Mongoose, request payload sanitization in Express controllers, and centralized HTTP error middleware with user-friendly frontend error banners.

---

## 3. Technologies Used
* **Frontend:** React 18, Vite, Axios, Custom Responsive CSS
* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose ODM (Schemas, Validation, Aggregation Pipelines)
* **Development & AI Tooling:** Visual Studio Code, Code0 (`frigga.code0`), Git & GitHub

---

## 4. Application Architecture

### Request & Data Flow
1. **React Client (`client/`):** Captures user actions in `ExpenseForm` and `ExpenseList`, dispatches HTTP requests via the centralized Axios service (`expenseApi.js`), and re-syncs state (`expenses` and `summary`) after mutations.
2. **Express API Layer (`server/`):** Routes incoming requests (`/api/expenses` and `/api/expenses/summary`) to controller functions, validates payloads, and delegates errors to `errorMiddleware.js`.
3. **Database & Calculation Layer:** Mongoose persists validated documents in MongoDB and runs `$group` aggregations, while `settleCalculator.js` computes minimum settlement transfers over unsettled records.

### Directory Structure
```text
split-ledger/
├── server/
│   ├── config/
│   │   └── db.js                   # MongoDB connection handler
│   ├── controllers/
│   │   └── expenseController.js    # CRUD, filtering & aggregation logic
│   ├── middleware/
│   │   └── errorMiddleware.js      # 404 & centralized JSON error formatter
│   ├── models/
│   │   └── Expense.js              # Mongoose schema & field validators
│   ├── routes/
│   │   └── expenseRoutes.js        # REST API endpoint definitions
│   ├── utils/
│   │   └── settleCalculator.js     # Greedy two-pointer settlement algorithm
│   ├── .env                        # Environment configuration
│   ├── package.json
│   └── server.js                   # Express app entry point
└── client/
    ├── src/
    │   ├── api/
    │   │   └── expenseApi.js       # Axios API wrapper
    │   ├── components/
    │   │   ├── BalanceSummary.jsx  # KPI cards, settlements & category breakdown
    │   │   ├── ExpenseForm.jsx     # Controlled form with client-side validation
    │   │   └── ExpenseList.jsx     # Filterable ledger table with settle/delete actions
    │   ├── App.jsx                 # Root state & data synchronization
    │   ├── App.css                 # Responsive styling
    │   └── main.jsx
    └── package.json
```

### API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Server health check |
| `GET` | `/api/expenses` | Fetch expenses (supports `?category=` & `?settled=` query params) |
| `POST` | `/api/expenses` | Create a new shared expense |
| `GET` | `/api/expenses/summary` | Get total spend, category aggregation & calculated settlements |
| `PATCH` | `/api/expenses/:id/settle` | Toggle `isSettled` status for an expense |
| `DELETE` | `/api/expenses/:id` | Delete an expense by MongoDB ObjectId |

---

## 5. Setup & Installation Instructions

### Prerequisites
* Node.js (v18 or higher)
* npm (v9 or higher)
* MongoDB (Local instance running on port `27017` or a MongoDB Atlas connection string)

### Step-by-Step Setup
1. **Clone the repository:**
   ```bash
   git clone https://github.com/<your-username>/split-ledger.git
   cd split-ledger
   ```

2. **Install backend dependencies and configure environment variables:**
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file inside `server/`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/splitledger
   NODE_ENV=development
   ```

3. **Install frontend dependencies:**
   ```bash
   cd ../client
   npm install
   ```
   *(Optional)* Create a `.env` file inside `client/` if your backend runs on a custom URL:
   ```env
   VITE_API_URL=http://localhost:5000/api/expenses
   ```

---

## 6. Instructions to Run the Application

1. **Start the Backend Server** (from `split-ledger/server`):
   ```bash
   npm run dev
   ```
   The API server starts on `http://localhost:5000` and logs `MongoDB Connected`.

2. **Start the Frontend Development Server** (in a new terminal, from `split-ledger/client`):
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (typically `http://localhost:5173`) in your browser.

---

## 7. Screenshots & Demonstration
> *Replace the links below with your captured screenshots or demo video link before submitting.*

* **Dashboard & Suggested Settlements:**
  `![Dashboard Overview](./screenshots/dashboard.png)`
* **Adding a Shared Expense & Category Filtering:**
  `![Expense Ledger](./screenshots/expense-list.png)`
* **Demo Video / Live Walkthrough:** [Add Loom / Google Drive Link Here]

---

## 8. AI Development Experience (Code0)
During development, I used the **Code0 (`frigga.code0`)** VS Code extension to inspect module dependencies, trace full-stack feature execution paths, and validate edge cases across the React frontend and Express/Mongoose backend.

Code0 made it easier to verify how state changes in React components propagated through Axios API calls, Express controllers, and MongoDB queries without manually jumping across 10+ files. Every suggestion, dependency trace, and edge-case fix was independently tested via API requests and browser workflows to ensure zero black-box code entered the repository.

---

## 9. Specific Tasks Using Code0

### Task 1: Tracing End-to-End Feature Flow (`POST /api/expenses`)
* **How Code0 Helped:** Used Code0's **Feature Mapping** across the full-stack workspace to trace the `ExpenseForm` submission workflow from `client/src/components/ExpenseForm.jsx` through `expenseApi.js`, `expenseRoutes.js`, `expenseController.js`, and `models/Expense.js`.
* **What I Independently Verified:** Checked how comma-separated participant strings entered in the UI were parsed and deduplicated before hitting Mongoose schema validation, ensuring duplicate names (e.g., `"Bhavya, Bhavya"`) could not skew per-person share calculations.
* **Final Outcome:** Added `Set`-based deduplication and whitespace trimming inside `createExpense` in `expenseController.js` and verified with duplicate-name test payloads.

### Task 2: Inspecting Backend Module Dependencies & Settlement Isolation
* **How Code0 Helped:** Used Code0's **Code Graph** view on `server/` to visualize dependencies between `expenseController.js`, `utils/settleCalculator.js`, and `models/Expense.js`.
* **What I Independently Verified:** Verified that `calculateSettlements` remained a pure utility function decoupled from Express `req`/`res` objects and only processed expenses where `isSettled === false`, while also checking floating-point rounding drift across uneven 3-way splits (e.g., `₹100 / 3`).
* **Final Outcome:** Confirmed clean separation of concerns and added two-decimal rounding (`Math.round(val * 100) / 100`) with a `0.01` threshold check in `settleCalculator.js` to prevent residual `₹0.00` phantom transactions.

### Task 3: Validating Error Middleware & Invalid MongoDB ObjectId Handling
* **How Code0 Helped:** Used Code0 to review route-to-middleware execution order in `server/server.js` and `server/middleware/errorMiddleware.js` for `PATCH /api/expenses/:id/settle` and `DELETE /api/expenses/:id`.
* **What I Independently Verified:** Tested malformed IDs (such as `/api/expenses/12345/settle`) to verify whether Mongoose `CastError` responses leaked stack traces or returned inconsistent HTTP `500` statuses instead of `400 Bad Request`.
* **Final Outcome:** Added explicit `mongoose.Types.ObjectId.isValid(id)` guards in `toggleSettleExpense` and `deleteExpense`, ensuring predictable `400` JSON responses displayed cleanly in the React error banner.

### Task 4: Reviewing Component Re-render & Filter Synchronization
* **How Code0 Helped:** Inspected component relationships between `App.jsx`, `BalanceSummary.jsx`, and `ExpenseList.jsx` using Code0 to verify how filter changes and settlement toggles refreshed summary metrics.
* **What I Independently Verified:** Tested toggling an expense to `Settled` while an active category filter (`Food`) was applied, confirming that `GET /api/expenses/summary` still calculated global group balances across all categories rather than only the filtered subset.
* **Final Outcome:** Verified accurate state synchronization via `Promise.all([fetchExpenses(params), fetchSummary()])` in `App.jsx` and documented the known limitations below.

---

## Known Limitations
* **Equal Splits Only:** Currently splits each expense equally among listed participants; exact-amount or percentage-based custom splits are not yet supported.
* **Single Group Workspace:** Operates as a single shared ledger without user authentication or multi-group workspaces.
