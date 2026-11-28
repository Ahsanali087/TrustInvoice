export const mockUsers = {
  supplier: {
    id: 'usr_sup_101',
    name: 'Ahsan Ali',
    businessName: 'Ahsan Traders',
    email: 'ahsan@ahsantraders.pk',
    role: 'supplier',
    verified: true,
    avatar: 'AK',
    address: 'Plot 42, Industrial Area, Sector I-9, Islamabad',
    regNumber: 'REG-PK-2024-8891'
  },
  buyer: {
    id: 'usr_buy_202',
    name: 'David Vance',
    businessName: 'ABC Trading Ltd.',
    email: 'procurement@abctrading.com',
    role: 'buyer',
    verified: true,
    avatar: 'DV',
    address: 'Tower B, Commercial Avenue, Karachi',
    regNumber: 'REG-PK-2023-4120'
  },
  lender: {
    id: 'usr_len_303',
    name: 'Sarah Jenkins',
    businessName: 'Apex Capital Partners',
    email: 'invest@apexcapital.org',
    role: 'lender',
    verified: true,
    avatar: 'SJ',
    availableCapital: 'Rs. 50,000,000',
    deployedCapital: 'Rs. 18,400,000'
  },
  admin: {
    id: 'usr_adm_001',
    name: 'TrustInvoice Compliance',
    businessName: 'TrustInvoice Network Authority',
    email: 'admin@trustinvoice.network',
    role: 'admin',
    verified: true,
    avatar: 'TI'
  }
};

export const initialInvoices = [
  {
    id: 'INV-2026-001',
    invoiceNumber: 'INV-2026-001',
    supplierId: 'usr_sup_101',
    supplierName: 'Ahsan Traders',
    buyerId: 'usr_buy_202',
    buyer: 'ABC Trading Ltd.',
    amount: 250000,
    amountFormatted: 'Rs. 250,000',
    date: '24 Nov 2026',
    due: '23 Jan 2027',
    status: 'Verified',
    riskScore: 12,
    riskCategory: 'Low',
    documentHash: '0x8f2d5e3c7a9b1c4e6f8a0b2d4e6f8a0b2d4e6f8a0b2d4e6f8a0b2d4e6f8a0b2d',
    blockchainTxHash: '0x3c7e9a1b5d2f4e6a8c0b2d4f6a8c0b2d4f6a8c0b2d4f6a8c0b2d4f6a8c0b2d4f',
    blockchainBlock: 4892110,
    poNumber: 'PO-98214',
    items: [
      { desc: 'Industrial Grade Fasteners (Grade 8.8)', qty: 500, unitPrice: 300, total: 150000 },
      { desc: 'Zinc Plated Hex Bolts (M16 x 80)', qty: 400, unitPrice: 250, total: 100000 }
    ],
    verificationDetails: {
      hashVerified: true,
      poMatch: true,
      taxMatch: true,
      duplicateCheck: 'Passed (Unique SHA-256 in registry)',
      anomalies: []
    },
    buyerConfirmation: {
      confirmed: true,
      confirmedAt: '25 Nov 2026',
      receiptOfGoods: true,
      confirmedAmount: 250000
    },
    financingOffers: [
      {
        id: 'off_001',
        lenderId: 'usr_len_303',
        lenderName: 'Apex Capital Partners',
        advanceAmount: 212500, // 85%
        advanceRate: 85,
        feeAmount: 5000,
        feeRate: 2,
        reserveAmount: 37500,
        supplierReceivesAtSettlement: 32500,
        status: 'Active',
        expiresAt: '05 Dec 2026'
      }
    ]
  },
  {
    id: 'INV-2026-002',
    invoiceNumber: 'INV-2026-002',
    supplierId: 'usr_sup_101',
    supplierName: 'Ahsan Traders',
    buyerId: 'usr_buy_203',
    buyer: 'Global Supplies Ltd.',
    amount: 175000,
    amountFormatted: 'Rs. 175,000',
    date: '23 Nov 2026',
    due: '22 Jan 2027',
    status: 'Awaiting buyer',
    riskScore: 24,
    riskCategory: 'Low',
    documentHash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    blockchainTxHash: null,
    poNumber: 'PO-44120',
    items: [
      { desc: 'Heavy Duty Structural Angle Iron', qty: 250, unitPrice: 700, total: 175000 }
    ],
    verificationDetails: {
      hashVerified: true,
      poMatch: true,
      taxMatch: true,
      duplicateCheck: 'Passed',
      anomalies: ['Awaiting Buyer confirmation response token']
    },
    buyerConfirmation: {
      confirmed: false,
      confirmedAt: null,
      receiptOfGoods: null,
      confirmedAmount: null
    },
    financingOffers: []
  },
  {
    id: 'INV-2026-003',
    invoiceNumber: 'INV-2026-003',
    supplierId: 'usr_sup_101',
    supplierName: 'Ahsan Traders',
    buyerId: 'usr_buy_204',
    buyer: 'Metro Stores Ltd.',
    amount: 500000,
    amountFormatted: 'Rs. 500,000',
    date: '20 Nov 2026',
    due: '19 Jan 2027',
    status: 'Financed',
    riskScore: 8,
    riskCategory: 'Low',
    documentHash: '0x5c7e9a1b3d5f7a9c1b3d5f7a9c1b3d5f7a9c1b3d5f7a9c1b3d5f7a9c1b3d5f7a',
    blockchainTxHash: '0x9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e',
    blockchainBlock: 4891820,
    poNumber: 'PO-88190',
    items: [
      { desc: 'Commercial HVAC Ducting Units', qty: 10, unitPrice: 50000, total: 500000 }
    ],
    verificationDetails: {
      hashVerified: true,
      poMatch: true,
      taxMatch: true,
      duplicateCheck: 'Registered on InvoiceRegistry contract #0x82...192',
      anomalies: []
    },
    buyerConfirmation: {
      confirmed: true,
      confirmedAt: '21 Nov 2026',
      receiptOfGoods: true,
      confirmedAmount: 500000
    },
    financingRecord: {
      lenderName: 'Apex Capital Partners',
      advanceDisbursed: 425000,
      financingFee: 10000,
      reserveHeld: 75000,
      disbursedDate: '22 Nov 2026',
      expectedSettlementDate: '19 Jan 2027',
      status: 'Active'
    }
  },
  {
    id: 'INV-2026-004',
    invoiceNumber: 'INV-2026-004',
    supplierId: 'usr_sup_101',
    supplierName: 'Ahsan Traders',
    buyerId: 'usr_buy_205',
    buyer: 'Northstar Retail',
    amount: 95000,
    amountFormatted: 'Rs. 95,000',
    date: '18 Nov 2026',
    due: '18 Dec 2026',
    status: 'Under review',
    riskScore: 68,
    riskCategory: 'High',
    documentHash: '0x4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f3e',
    blockchainTxHash: null,
    poNumber: 'PO-10492',
    items: [
      { desc: 'Custom Fabricated Brackets', qty: 100, unitPrice: 950, total: 95000 }
    ],
    verificationDetails: {
      hashVerified: true,
      poMatch: false,
      taxMatch: true,
      duplicateCheck: 'Warning: Supplier tax ID variation detected across documents',
      anomalies: [
        'PO amount indicated Rs. 85,000 but invoice claims Rs. 95,000',
        'Due date is within 30 days of issue (non-standard payment terms)'
      ]
    },
    buyerConfirmation: {
      confirmed: false,
      confirmedAt: null,
      receiptOfGoods: false,
      rejectionReason: 'Pending pricing discrepancy review with sales team'
    }
  },
  {
    id: 'INV-2026-005',
    invoiceNumber: 'INV-2026-005',
    supplierId: 'usr_sup_101',
    supplierName: 'Ahsan Traders',
    buyerId: 'usr_buy_206',
    buyer: 'Prime Distributors',
    amount: 320000,
    amountFormatted: 'Rs. 320,000',
    date: '15 Nov 2026',
    due: '14 Jan 2027',
    status: 'Verified',
    riskScore: 15,
    riskCategory: 'Low',
    documentHash: '0x7b6a5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b',
    blockchainTxHash: '0x1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c',
    blockchainBlock: 4890450,
    poNumber: 'PO-30114',
    items: [
      { desc: 'Copper Conduit Piping & Fittings', qty: 200, unitPrice: 1600, total: 320000 }
    ],
    verificationDetails: {
      hashVerified: true,
      poMatch: true,
      taxMatch: true,
      duplicateCheck: 'Passed (Unique SHA-256 in registry)',
      anomalies: []
    },
    buyerConfirmation: {
      confirmed: true,
      confirmedAt: '16 Nov 2026',
      receiptOfGoods: true,
      confirmedAmount: 320000
    },
    financingOffers: [
      {
        id: 'off_002',
        lenderId: 'usr_len_303',
        lenderName: 'Apex Capital Partners',
        advanceAmount: 272000, // 85%
        advanceRate: 85,
        feeAmount: 6400,
        feeRate: 2,
        reserveAmount: 48000,
        supplierReceivesAtSettlement: 41600,
        status: 'Active',
        expiresAt: '08 Dec 2026'
      }
    ]
  }
];

export const auditLogsSeed = [
  { id: 'log_01', timestamp: '24 Nov 2026, 14:32:10', actor: 'Ahsan Traders (Supplier)', action: 'UPLOAD_INVOICE', target: 'INV-2026-001', hash: '0x8f2d...b0b2', status: 'SUCCESS' },
  { id: 'log_02', timestamp: '24 Nov 2026, 14:32:15', actor: 'AI Verification Engine', action: 'ANALYZE_INVOICE', target: 'INV-2026-001', hash: 'Risk Score: 12 (Low)', status: 'SUCCESS' },
  { id: 'log_03', timestamp: '25 Nov 2026, 09:15:42', actor: 'ABC Trading Ltd. (Buyer)', action: 'CONFIRM_INVOICE', target: 'INV-2026-001', hash: 'Receipt confirmed Rs. 250,000', status: 'SUCCESS' },
  { id: 'log_04', timestamp: '25 Nov 2026, 11:20:00', actor: 'Smart Contract', action: 'REGISTER_INVOICE_BLOCKCHAIN', target: 'INV-2026-001', hash: 'Tx: 0x3c7e...2d4f', status: 'CONFIRMED' },
  { id: 'log_05', timestamp: '26 Nov 2026, 16:40:18', actor: 'Apex Capital (Lender)', action: 'SUBMIT_FINANCING_OFFER', target: 'INV-2026-001', hash: 'Advance: Rs. 212,500 @ 2%', status: 'PENDING' }
];
