# TrustInvoice — Supplier Dashboard

A responsive React + Vite + Tailwind CSS supplier dashboard inspired by the supplied fintech reference.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. Open a terminal in this folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Included in this frontend prototype

- Responsive sidebar navigation
- Supplier overview and metric cards
- Invoice verification breakdown
- Financing snapshot chart
- Recent invoices table with search and status filter
- Upload invoice modal (demo interaction)
- Toast notifications

## Important

The dashboard currently uses illustrative sample data. Uploading a file only adds a demo row to the UI. It does not yet upload documents to a server, run OCR/AI verification, write to a blockchain, or create a financing transaction.

## Next integration steps

1. Express API + PostgreSQL for users and invoices
2. Secure invoice document storage and file validation
3. OCR extraction + rule-based verification service
4. Buyer confirmation workflow
5. Solidity invoice registry and testnet integration
6. Lender offers and financing lifecycle
