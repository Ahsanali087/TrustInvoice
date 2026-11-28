import React, { createContext, useContext, useState } from 'react';
import { initialInvoices, auditLogsSeed } from '../data/mockData';

const InvoiceContext = createContext();

// Helper to simulate SHA-256 hex string
function generateFakeSha256(seed) {
  let hash = '0x';
  const chars = '0123456789abcdef';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

export function InvoiceProvider({ children }) {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [auditLogs, setAuditLogs] = useState(auditLogsSeed);
  const [toast, setToast] = useState('');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  // Helper to add audit log
  const logAction = (actor, action, target, hash, status = 'SUCCESS') => {
    const newLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      actor,
      action,
      target,
      hash,
      status
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // 1. Upload & AI-assisted Verification
  const uploadInvoice = (invoiceData) => {
    const num = invoiceData.invoiceNumber || `INV-2026-00${invoices.length + 1}`;
    const amountVal = Number(invoiceData.amount) || 150000;
    const docHash = generateFakeSha256(num);

    // AI Rule-based risk engine
    const anomalies = [];
    let risk = 10;
    if (amountVal > 1000000) {
      risk += 25;
      anomalies.push('High-value threshold check triggered (> Rs. 1M)');
    }
    if (!invoiceData.poNumber) {
      risk += 20;
      anomalies.push('Missing associated Purchase Order (PO)');
    }
    if (invoices.some(i => i.invoiceNumber === num && i.supplierName === invoiceData.supplierName)) {
      risk += 45;
      anomalies.push('Duplicate invoice number detected for this supplier');
    }

    const riskCategory = risk < 30 ? 'Low' : risk < 60 ? 'Medium' : 'High';

    const newInvoice = {
      id: num,
      invoiceNumber: num,
      supplierId: invoiceData.supplierId || 'usr_sup_101',
      supplierName: invoiceData.supplierName || 'Ahsan Traders',
      buyerId: 'usr_buy_202',
      buyer: invoiceData.buyer || 'ABC Trading Ltd.',
      amount: amountVal,
      amountFormatted: `Rs. ${amountVal.toLocaleString()}`,
      date: 'Today',
      due: invoiceData.due || '30 Days Net',
      status: 'Under review',
      riskScore: risk,
      riskCategory,
      documentHash: docHash,
      blockchainTxHash: null,
      poNumber: invoiceData.poNumber || 'PO-PENDING',
      items: invoiceData.items || [{ desc: 'General Goods & Services', qty: 1, unitPrice: amountVal, total: amountVal }],
      verificationDetails: {
        hashVerified: true,
        poMatch: !anomalies.some(a => a.includes('PO')),
        taxMatch: true,
        duplicateCheck: 'Passed document SHA-256 uniqueness scan',
        anomalies
      },
      buyerConfirmation: {
        confirmed: false,
        confirmedAt: null,
        receiptOfGoods: null,
        confirmedAmount: null
      },
      financingOffers: []
    };

    setInvoices(prev => [newInvoice, ...prev]);
    logAction(`${newInvoice.supplierName} (Supplier)`, 'UPLOAD_INVOICE', num, docHash);
    logAction('AI Verification Engine', 'ANALYZE_INVOICE', num, `Score: ${risk} (${riskCategory})`);
    notify(`Invoice ${num} uploaded and AI risk report generated.`);
    return newInvoice;
  };

  // 2. Buyer Confirmation
  const confirmInvoice = (invoiceId, { confirmedAmount, confirmedDueDate, goodsDelivered }) => {
    const blockchainTx = generateFakeSha256(invoiceId);
    setInvoices(prev => prev.map(inv => {
      if (inv.id === invoiceId) {
        return {
          ...inv,
          status: 'Verified',
          blockchainTxHash: blockchainTx,
          blockchainBlock: Math.floor(4890000 + Math.random() * 5000),
          buyerConfirmation: {
            confirmed: true,
            confirmedAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            receiptOfGoods: goodsDelivered ?? true,
            confirmedAmount: confirmedAmount || inv.amount
          }
        };
      }
      return inv;
    }));
    logAction('Buyer Portal', 'CONFIRM_INVOICE', invoiceId, `Confirmed: Rs. ${(confirmedAmount || 0).toLocaleString()}`);
    logAction('InvoiceRegistry Contract', 'REGISTER_BLOCKCHAIN', invoiceId, `Tx: ${blockchainTx.slice(0, 10)}...`);
    notify(`Invoice ${invoiceId} confirmed by buyer and registered on blockchain!`);
  };

  const rejectInvoice = (invoiceId, reason) => {
    setInvoices(prev => prev.map(inv => {
      if (inv.id === invoiceId) {
        return {
          ...inv,
          status: 'Rejected',
          buyerConfirmation: {
            confirmed: false,
            confirmedAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            receiptOfGoods: false,
            rejectionReason: reason || 'Goods not delivered or invoice mismatch'
          }
        };
      }
      return inv;
    }));
    logAction('Buyer Portal', 'REJECT_INVOICE', invoiceId, `Reason: ${reason}`);
    notify(`Invoice ${invoiceId} rejected with reason logged.`);
  };

  // 3. Lender Financing Offers
  const submitOffer = (invoiceId, { lenderId, lenderName, advanceRate = 85, feeRate = 2 }) => {
    const inv = invoices.find(i => i.id === invoiceId);
    if (!inv) return;

    const advanceAmount = Math.round(inv.amount * (advanceRate / 100));
    const feeAmount = Math.round(inv.amount * (feeRate / 100));
    const reserveAmount = inv.amount - advanceAmount;
    const supplierReceivesAtSettlement = reserveAmount - feeAmount;

    const offer = {
      id: `off_${Date.now()}`,
      lenderId: lenderId || 'usr_len_303',
      lenderName: lenderName || 'Apex Capital Partners',
      advanceAmount,
      advanceRate,
      feeAmount,
      feeRate,
      reserveAmount,
      supplierReceivesAtSettlement,
      status: 'Active',
      expiresAt: '10 Days'
    };

    setInvoices(prev => prev.map(i => {
      if (i.id === invoiceId) {
        return {
          ...i,
          financingOffers: [...(i.financingOffers || []), offer]
        };
      }
      return i;
    }));

    logAction(`${offer.lenderName} (Lender)`, 'SUBMIT_FINANCING_OFFER', invoiceId, `Advance: Rs. ${advanceAmount.toLocaleString()} @ ${feeRate}%`);
    notify(`Financing offer submitted for ${invoiceId}.`);
  };

  // 4. Supplier Accepts Offer (DUPLICATE FINANCING PREVENTION GUARANTEED)
  const acceptOffer = (invoiceId, offerId) => {
    const inv = invoices.find(i => i.id === invoiceId);
    if (!inv) return;

    // Guard: Prevent double-financing
    if (inv.status === 'Financed' || inv.financingRecord) {
      notify('Error: This invoice is already financed! Double-financing rejected by platform registry.');
      return false;
    }

    const offer = (inv.financingOffers || []).find(o => o.id === offerId);
    if (!offer) return;

    const record = {
      lenderName: offer.lenderName,
      advanceDisbursed: offer.advanceAmount,
      financingFee: offer.feeAmount,
      reserveHeld: offer.reserveAmount,
      disbursedDate: 'Today',
      expectedSettlementDate: inv.due,
      status: 'Active'
    };

    setInvoices(prev => prev.map(i => {
      if (i.id === invoiceId) {
        return {
          ...i,
          status: 'Financed',
          financingRecord: record,
          financingOffers: i.financingOffers.map(o => o.id === offerId ? { ...o, status: 'Accepted' } : { ...o, status: 'Expired' })
        };
      }
      return i;
    }));

    logAction('Smart Contract / InvoiceRegistry', 'EXECUTE_FINANCING', invoiceId, `Disbursed Rs. ${offer.advanceAmount.toLocaleString()} -> Status FINANCED`);
    notify(`Offer accepted! Rs. ${offer.advanceAmount.toLocaleString()} disbursed. Invoice is now FINANCED.`);
    return true;
  };

  // 5. Settlement
  const settleInvoice = (invoiceId) => {
    setInvoices(prev => prev.map(i => {
      if (i.id === invoiceId) {
        return {
          ...i,
          status: 'Settled',
          financingRecord: i.financingRecord ? { ...i.financingRecord, status: 'Settled' } : null
        };
      }
      return i;
    }));
    logAction('Escrow Settlement', 'SETTLE_INVOICE', invoiceId, 'Buyer payment received and settled.');
    notify(`Invoice ${invoiceId} marked as settled.`);
  };

  return (
    <InvoiceContext.Provider value={{
      invoices,
      auditLogs,
      toast,
      notify,
      uploadInvoice,
      confirmInvoice,
      rejectInvoice,
      submitOffer,
      acceptOffer,
      settleInvoice
    }}>
      {children}
    </InvoiceContext.Provider>
  );
}

export function useInvoices() {
  const context = useContext(InvoiceContext);
  if (!context) {
    throw new Error('useInvoices must be used within an InvoiceProvider');
  }
  return context;
}
