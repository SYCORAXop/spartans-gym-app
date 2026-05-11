"use client";

import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Printer, Download } from "lucide-react";

interface ReceiptData {
  receiptNumber: string;
  memberName: string;
  phone: string;
  planName: string;
  amount: number;
  paymentMethod: string;
  transactionId?: string;
  paymentDate: string;
  collectedBy?: string;
}

interface ReceiptViewerProps {
  isOpen: boolean;
  onClose: () => void;
  receipt: ReceiptData | null;
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(amount);
}

export default function ReceiptViewer({ isOpen, onClose, receipt }: ReceiptViewerProps) {
  const receiptRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    if (!receiptRef.current) return;
    const printContent = receiptRef.current.innerHTML;
    const win = window.open("", "_blank", "width=400,height=600");
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Receipt ${receipt?.receiptNumber}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Segoe UI', system-ui, sans-serif; padding: 24px; background: white; color: #111; }
          .receipt { max-width: 350px; margin: 0 auto; }
          .header { text-align: center; border-bottom: 2px dashed #ddd; padding-bottom: 16px; margin-bottom: 16px; }
          .logo { font-size: 24px; font-weight: 900; letter-spacing: 2px; color: #B8941F; margin-bottom: 4px; }
          .subtitle { font-size: 10px; color: #888; }
          .receipt-no { text-align: center; font-size: 11px; color: #666; margin-bottom: 16px; }
          .row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 13px; }
          .row .label { color: #888; }
          .row .value { font-weight: 600; text-align: right; max-width: 60%; }
          .divider { border-top: 1px dashed #ddd; margin: 12px 0; }
          .total { display: flex; justify-content: space-between; padding: 12px 0; font-size: 18px; font-weight: 900; border-top: 2px solid #B8941F; border-bottom: 2px solid #B8941F; margin: 12px 0; }
          .total .amount { color: #B8941F; }
          .footer { text-align: center; font-size: 10px; color: #aaa; margin-top: 20px; padding-top: 12px; border-top: 1px dashed #ddd; }
          .footer p { margin-bottom: 4px; }
          @media print { body { padding: 0; } }
        </style>
      </head>
      <body>
        ${printContent}
        <script>window.onload = function() { window.print(); }</script>
      </body>
      </html>
    `);
    win.document.close();
  };

  if (!receipt) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-md z-50 rounded-2xl bg-bg-secondary border border-white/10 overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/5">
              <h2 className="font-display text-lg font-semibold uppercase tracking-wider">
                Payment Receipt
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent/10 text-accent text-xs font-medium hover:bg-accent/15 transition-colors"
                >
                  <Printer size={14} />
                  Print
                </button>
                <button onClick={onClose} className="text-text-muted hover:text-text-primary">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Receipt Content */}
            <div className="flex-1 overflow-y-auto p-5">
              <div ref={receiptRef}>
                <div className="receipt">
                  <div className="header">
                    <div className="logo">SPARTANS</div>
                    <div className="subtitle">Hardcore & Fitness Unisex Gym</div>
                    <div className="subtitle">Dombivli East, Maharashtra</div>
                  </div>

                  <div className="receipt-no">
                    Receipt: <strong>{receipt.receiptNumber}</strong>
                  </div>

                  <div className="row">
                    <span className="label">Member</span>
                    <span className="value">{receipt.memberName}</span>
                  </div>
                  <div className="row">
                    <span className="label">Phone</span>
                    <span className="value">{receipt.phone}</span>
                  </div>

                  <div className="divider" />

                  <div className="row">
                    <span className="label">Plan</span>
                    <span className="value">{receipt.planName}</span>
                  </div>
                  <div className="row">
                    <span className="label">Payment Method</span>
                    <span className="value" style={{ textTransform: "capitalize" }}>
                      {receipt.paymentMethod.replace("_", " ")}
                    </span>
                  </div>
                  {receipt.transactionId && (
                    <div className="row">
                      <span className="label">Transaction ID</span>
                      <span className="value" style={{ fontFamily: "monospace", fontSize: "11px" }}>
                        {receipt.transactionId}
                      </span>
                    </div>
                  )}
                  <div className="row">
                    <span className="label">Date</span>
                    <span className="value">
                      {new Date(receipt.paymentDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="total">
                    <span>TOTAL PAID</span>
                    <span className="amount">{formatCurrency(receipt.amount)}</span>
                  </div>

                  <div className="footer">
                    <p>Thank you for choosing SPARTANS!</p>
                    <p>📞 +91 9594321999</p>
                    <p>This is a computer-generated receipt.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Preview Styling (dark theme for on-screen view) */}
            <style jsx>{`
              .receipt { max-width: 350px; margin: 0 auto; }
              .header { text-align: center; border-bottom: 2px dashed rgba(255,255,255,0.1); padding-bottom: 16px; margin-bottom: 16px; }
              .logo { font-size: 24px; font-weight: 900; letter-spacing: 3px; color: #D4A853; margin-bottom: 4px; font-family: var(--font-display); }
              .subtitle { font-size: 11px; color: #6B6B80; }
              .receipt-no { text-align: center; font-size: 12px; color: #9B9BB0; margin-bottom: 16px; }
              .receipt-no strong { color: #F5F5F7; }
              .row { display: flex; justify-content: space-between; padding: 5px 0; font-size: 13px; }
              .row .label { color: #6B6B80; }
              .row .value { font-weight: 600; color: #F5F5F7; text-align: right; max-width: 60%; }
              .divider { border-top: 1px dashed rgba(255,255,255,0.08); margin: 10px 0; }
              .total { display: flex; justify-content: space-between; padding: 12px 0; font-size: 18px; font-weight: 900; border-top: 2px solid #D4A853; border-bottom: 2px solid #D4A853; margin: 14px 0; color: #F5F5F7; }
              .total .amount { color: #D4A853; }
              .footer { text-align: center; font-size: 10px; color: #4A4A5E; margin-top: 16px; padding-top: 12px; border-top: 1px dashed rgba(255,255,255,0.08); }
              .footer p { margin-bottom: 3px; }
            `}</style>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
