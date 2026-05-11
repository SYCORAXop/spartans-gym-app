"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, Save, Banknote, Smartphone, Building } from "lucide-react";
import type { PaymentMethod } from "@/types";

interface PaymentFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (payment: {
    member_id: string;
    amount: number;
    payment_method: PaymentMethod;
    transaction_id: string;
    notes: string;
  }) => void;
  members: { id: string; full_name: string }[];
  plans: { id: string; name: string; price: number }[];
}

const METHODS: { value: PaymentMethod; label: string; icon: React.ElementType }[] = [
  { value: "cash", label: "Cash", icon: Banknote },
  { value: "upi", label: "UPI", icon: Smartphone },
  { value: "card", label: "Card", icon: CreditCard },
  { value: "bank_transfer", label: "Bank Transfer", icon: Building },
];

export default function PaymentForm({ isOpen, onClose, onSave, members, plans }: PaymentFormProps) {
  const [memberId, setMemberId] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [transactionId, setTransactionId] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePlanChange = (planId: string) => {
    setSelectedPlan(planId);
    const plan = plans.find((p) => p.id === planId);
    if (plan) setAmount(String(plan.price));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSave({
      member_id: memberId,
      amount: Number(amount),
      payment_method: method,
      transaction_id: transactionId,
      notes,
    });
    setLoading(false);
    // Reset
    setMemberId("");
    setSelectedPlan("");
    setAmount("");
    setMethod("cash");
    setTransactionId("");
    setNotes("");
    onClose();
  };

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
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <div className="flex items-center gap-3">
                <CreditCard size={20} className="text-accent" />
                <h2 className="font-display text-xl font-semibold uppercase tracking-wider">
                  Record Payment
                </h2>
              </div>
              <button onClick={onClose} className="text-text-muted hover:text-text-primary">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
              <div>
                <label className="text-text-muted text-xs block mb-1.5">Member *</label>
                <select required value={memberId} onChange={(e) => setMemberId(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50">
                  <option value="">Select member</option>
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>{m.full_name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-text-muted text-xs block mb-1.5">Plan</label>
                <select value={selectedPlan} onChange={(e) => handlePlanChange(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50">
                  <option value="">Select plan (auto-fills amount)</option>
                  {plans.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} — ₹{p.price.toLocaleString("en-IN")}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-text-muted text-xs block mb-1.5">Amount (₹) *</label>
                <input type="number" required min={1} value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" placeholder="Enter amount" />
              </div>

              <div>
                <label className="text-text-muted text-xs block mb-2">Payment Method *</label>
                <div className="grid grid-cols-4 gap-2">
                  {METHODS.map((m) => (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => setMethod(m.value)}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        method === m.value
                          ? "border-accent/30 bg-accent/10 text-accent"
                          : "border-white/5 bg-bg-card text-text-muted hover:border-white/15"
                      }`}
                    >
                      <m.icon size={18} className="mx-auto mb-1" />
                      <span className="text-xs">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {method !== "cash" && (
                <div>
                  <label className="text-text-muted text-xs block mb-1.5">Transaction ID</label>
                  <input type="text" value={transactionId} onChange={(e) => setTransactionId(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" placeholder="Enter transaction/reference ID" />
                </div>
              )}

              <div>
                <label className="text-text-muted text-xs block mb-1.5">Notes</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50 resize-none" placeholder="Optional notes..." />
              </div>
            </form>

            <div className="p-5 border-t border-white/5 flex gap-3">
              <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 text-text-secondary text-sm font-medium hover:bg-white/10 transition-colors">
                Cancel
              </button>
              <button onClick={handleSubmit} disabled={loading || !memberId || !amount} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-accent to-accent-light text-bg-primary text-sm font-bold hover:shadow-lg hover:shadow-accent/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? (
                  <div className="w-4 h-4 border-2 border-bg-primary/30 border-t-bg-primary rounded-full animate-spin" />
                ) : (
                  <>
                    <Save size={16} />
                    Record Payment
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
