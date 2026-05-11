"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Plus,
  Download,
  CreditCard,
  Banknote,
  Smartphone,
  Building,
  ChevronLeft,
  ChevronRight,
  Receipt,
} from "lucide-react";
import { getPayments, getMembers, getPlans, formatCurrency, formatDate } from "@/lib/data";
import type { Payment, Member, MembershipPlan } from "@/types";
import PaymentForm from "@/components/dashboard/PaymentForm";
import ReceiptViewer from "@/components/dashboard/ReceiptViewer";
import { toast, Toaster } from "sonner";

const METHOD_ICONS: Record<string, React.ElementType> = {
  cash: Banknote,
  upi: Smartphone,
  card: CreditCard,
  bank_transfer: Building,
};

const METHOD_LABELS: Record<string, string> = {
  cash: "Cash",
  upi: "UPI",
  card: "Card",
  bank_transfer: "Bank Transfer",
};

const STATUS_COLORS: Record<string, string> = {
  completed: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  failed: "bg-danger/10 text-danger",
  refunded: "bg-info/10 text-info",
};

export default function PaymentsPage() {
  const [search, setSearch] = useState("");
  const [filterMethod, setFilterMethod] = useState("all");
  const [payments, setPayments] = useState<(Payment & { member?: Member })[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [viewReceipt, setViewReceipt] = useState<(Payment & { member?: Member }) | null>(null);

  const loadData = useCallback(async () => {
    const [p, m, pl] = await Promise.all([getPayments(), getMembers(), getPlans()]);
    setPayments(p);
    setMembers(m);
    setPlans(pl);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filtered = payments.filter((p) => {
    const name = p.member?.full_name || "";
    const matchSearch =
      name.toLowerCase().includes(search.toLowerCase()) ||
      p.receipt_number.toLowerCase().includes(search.toLowerCase());
    const matchMethod = filterMethod === "all" || p.payment_method === filterMethod;
    return matchSearch && matchMethod;
  });

  const totalByMethod = (method: string) =>
    payments
      .filter((p) => p.payment_method === method && p.status === "completed")
      .reduce((s, p) => s + p.amount, 0);

  const totalCompleted = payments
    .filter((p) => p.status === "completed")
    .reduce((s, p) => s + p.amount, 0);

  const handleRecordPayment = async (data: {
    member_id: string;
    amount: number;
    payment_method: string;
    transaction_id: string;
    notes: string;
  }) => {
    const member = members.find((m) => m.id === data.member_id);
    const newPayment: Payment & { member?: Member } = {
      id: `pay${Date.now()}`,
      member_id: data.member_id,
      membership_id: null,
      amount: data.amount,
      payment_method: data.payment_method as Payment["payment_method"],
      transaction_id: data.transaction_id || null,
      payment_date: new Date().toISOString().split("T")[0],
      receipt_number: `SPT-${new Date().getFullYear()}-${Math.floor(Math.random() * 9000) + 1000}`,
      status: "completed",
      notes: data.notes || null,
      collected_by: null,
      created_at: new Date().toISOString(),
      member,
    };
    setPayments([newPayment, ...payments]);
    toast.success("Payment recorded", {
      description: `${formatCurrency(data.amount)} from ${member?.full_name || "member"} — ${newPayment.receipt_number}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-text-primary">
            Payments
          </h1>
          <p className="text-text-muted text-sm mt-1">
            Total collected: <span className="text-accent font-semibold">{formatCurrency(totalCompleted)}</span>
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-bg-card border border-white/10 text-text-secondary text-sm rounded-xl hover:border-accent/30 transition-colors">
            <Download size={16} />
            Export
          </button>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-accent to-accent-light text-bg-primary font-semibold text-sm rounded-xl hover:shadow-lg hover:shadow-accent/20 transition-all hover:scale-105"
          >
            <Plus size={16} />
            Record Payment
          </button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          { label: "Cash", icon: Banknote, amount: totalByMethod("cash"), color: "text-green-400" },
          { label: "UPI", icon: Smartphone, amount: totalByMethod("upi"), color: "text-blue-400" },
          { label: "Card", icon: CreditCard, amount: totalByMethod("card"), color: "text-purple-400" },
          { label: "Bank", icon: Building, amount: totalByMethod("bank_transfer"), color: "text-amber-400" },
        ].map((item, i) => (
          <div key={i} className="rounded-xl bg-bg-card border border-white/5 p-4">
            <div className="flex items-center gap-2 mb-2">
              <item.icon size={16} className={item.color} />
              <span className="text-xs text-text-muted">{item.label}</span>
            </div>
            <p className="font-display text-lg font-bold text-text-primary">
              {formatCurrency(item.amount)}
            </p>
          </div>
        ))}
      </motion.div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or receipt number..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent/50 transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {["all", "cash", "upi", "card", "bank_transfer"].map((method) => (
            <button
              key={method}
              onClick={() => setFilterMethod(method)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                filterMethod === method
                  ? "bg-accent/10 text-accent border border-accent/20"
                  : "bg-bg-card border border-white/5 text-text-muted hover:text-text-primary"
              }`}
            >
              {method === "all" ? "All" : METHOD_LABELS[method]}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl bg-bg-card border border-white/5 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left py-4 px-4 text-text-muted font-medium text-xs uppercase tracking-wider">Receipt</th>
                <th className="text-left py-4 px-4 text-text-muted font-medium text-xs uppercase tracking-wider">Member</th>
                <th className="text-right py-4 px-4 text-text-muted font-medium text-xs uppercase tracking-wider">Amount</th>
                <th className="text-left py-4 px-4 text-text-muted font-medium text-xs uppercase tracking-wider hidden md:table-cell">Method</th>
                <th className="text-left py-4 px-4 text-text-muted font-medium text-xs uppercase tracking-wider hidden lg:table-cell">Date</th>
                <th className="text-left py-4 px-4 text-text-muted font-medium text-xs uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((payment, i) => {
                const MethodIcon = METHOD_ICONS[payment.payment_method];
                return (
                  <motion.tr
                    key={payment.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.03 * i }}
                    className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Receipt size={14} className="text-text-muted shrink-0" />
                        <button
                          onClick={() => setViewReceipt(payment)}
                          className="text-accent font-mono text-xs hover:underline"
                        >
                          {payment.receipt_number}
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center text-accent font-display font-bold text-xs shrink-0">
                          {(payment.member?.full_name || "?")[0]}
                        </div>
                        <span className="text-text-primary font-medium">{payment.member?.full_name || "Unknown"}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className="font-display font-semibold text-text-primary">
                        {formatCurrency(payment.amount)}
                      </span>
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell">
                      <div className="flex items-center gap-2 text-text-secondary">
                        {MethodIcon && <MethodIcon size={14} />}
                        <span className="text-xs">{METHOD_LABELS[payment.payment_method]}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-text-muted text-xs hidden lg:table-cell">
                      {formatDate(payment.payment_date, { year: undefined })}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${STATUS_COLORS[payment.status]}`}>
                        {payment.status}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-text-muted">
                    No payments found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-4 py-3 border-t border-white/5">
          <p className="text-xs text-text-muted">Showing {filtered.length} payments</p>
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded-lg bg-white/5 text-text-muted" disabled>
              <ChevronLeft size={16} />
            </button>
            <span className="text-xs px-3 py-1 rounded-lg bg-accent/10 text-accent">1</span>
            <button className="p-1.5 rounded-lg bg-white/5 text-text-muted" disabled>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Record Payment Modal */}
      <PaymentForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSave={handleRecordPayment}
        members={members.map((m) => ({ id: m.id, full_name: m.full_name }))}
        plans={plans.map((p) => ({ id: p.id, name: p.name, price: p.price }))}
      />

      {/* Receipt Viewer */}
      <ReceiptViewer
        isOpen={!!viewReceipt}
        onClose={() => setViewReceipt(null)}
        receipt={
          viewReceipt
            ? {
                receiptNumber: viewReceipt.receipt_number,
                memberName: viewReceipt.member?.full_name || "Unknown",
                phone: viewReceipt.member?.phone || "",
                planName: "Membership",
                amount: viewReceipt.amount,
                paymentMethod: viewReceipt.payment_method,
                transactionId: viewReceipt.transaction_id || undefined,
                paymentDate: viewReceipt.payment_date,
              }
            : null
        }
      />

      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            background: "#1A1A24",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#F5F5F7",
          },
        }}
      />
    </div>
  );
}
