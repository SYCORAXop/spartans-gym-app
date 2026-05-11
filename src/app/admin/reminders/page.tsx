"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Bell, Send, MessageCircle, Mail, Phone, Filter, RefreshCw, Clock, CheckCircle2, AlertCircle, Search } from "lucide-react";
import { getReminders, formatDate } from "@/lib/data";
import type { Reminder } from "@/types";
import { toast, Toaster } from "sonner";

export default function RemindersPage() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [channelFilter, setChannelFilter] = useState("all");

  const load = useCallback(async () => { setReminders(await getReminders()); }, []);
  useEffect(() => { load(); }, [load]);

  const filtered = reminders.filter((r) => {
    return (typeFilter === "all" || r.type === typeFilter) &&
      (statusFilter === "all" || r.status === statusFilter) &&
      (channelFilter === "all" || r.channel === channelFilter);
  });

  const stats = {
    total: reminders.length,
    pending: reminders.filter((r) => r.status === "pending").length,
    sent: reminders.filter((r) => r.status === "sent").length,
    failed: reminders.filter((r) => r.status === "failed").length,
  };

  const getChannelIcon = (channel: string) => {
    switch (channel) { case "whatsapp": return <MessageCircle size={14} className="text-green-400" />; case "sms": return <Phone size={14} className="text-blue-400" />; case "email": return <Mail size={14} className="text-purple-400" />; default: return <Bell size={14} />; }
  };

  const getStatusStyle = (status: string) => {
    switch (status) { case "sent": return "bg-success/10 text-success"; case "pending": return "bg-warning/10 text-warning"; case "failed": return "bg-danger/10 text-danger"; default: return "bg-white/10 text-text-muted"; }
  };

  const handleSend = (r: Reminder) => {
    if (r.channel === "whatsapp" && r.member) {
      const phone = r.member.phone.replace(/[\s+]/g, "");
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(r.message)}`, "_blank");
      toast.success("WhatsApp opened");
    } else {
      toast.success(`${r.channel} reminder sent`);
    }
  };

  return (
    <div className="space-y-6">
      <Toaster theme="dark" position="top-right" richColors />
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-text-primary">Reminders</h1>
        <p className="text-text-muted text-sm mt-1">WhatsApp, SMS & Email notifications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total", value: stats.total, icon: Bell, color: "bg-accent/10 text-accent" },
          { label: "Pending", value: stats.pending, icon: Clock, color: "bg-warning/10 text-warning" },
          { label: "Sent", value: stats.sent, icon: CheckCircle2, color: "bg-success/10 text-success" },
          { label: "Failed", value: stats.failed, icon: AlertCircle, color: "bg-danger/10 text-danger" },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl bg-bg-card border border-white/5 p-4">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2 ${s.color}`}><s.icon size={18} /></div>
            <p className="font-display text-2xl font-bold text-text-primary">{s.value}</p>
            <p className="text-text-muted text-xs">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-3 py-2 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none">
          <option value="all">All Types</option><option value="expiry">Expiry</option><option value="payment">Payment</option><option value="birthday">Birthday</option><option value="custom">Custom</option>
        </select>
        <select value={channelFilter} onChange={(e) => setChannelFilter(e.target.value)} className="px-3 py-2 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none">
          <option value="all">All Channels</option><option value="whatsapp">WhatsApp</option><option value="sms">SMS</option><option value="email">Email</option>
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none">
          <option value="all">All Status</option><option value="pending">Pending</option><option value="sent">Sent</option><option value="failed">Failed</option>
        </select>
      </div>

      {/* Reminders List */}
      <div className="rounded-2xl bg-bg-card border border-white/5 overflow-hidden">
        {filtered.map((r, i) => (
          <motion.div key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }} className="flex items-center gap-4 p-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
            <div className="w-10 h-10 rounded-xl bg-bg-secondary flex items-center justify-center shrink-0">{getChannelIcon(r.channel)}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <p className="text-sm font-medium text-text-primary truncate">{r.member?.full_name || "Unknown"}</p>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${getStatusStyle(r.status)}`}>{r.status}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-text-muted">{r.type}</span>
              </div>
              <p className="text-xs text-text-muted truncate">{r.message}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-text-muted">{formatDate(r.scheduled_for, { year: undefined })}</p>
              {r.status === "pending" && (
                <button onClick={() => handleSend(r)} className="mt-1 text-xs px-3 py-1 rounded-lg bg-accent/10 text-accent hover:bg-accent/20 transition-colors">Send Now</button>
              )}
              {r.status === "failed" && (
                <button onClick={() => handleSend(r)} className="mt-1 text-xs px-3 py-1 rounded-lg bg-danger/10 text-danger hover:bg-danger/20 transition-colors flex items-center gap-1"><RefreshCw size={10} />Retry</button>
              )}
            </div>
          </motion.div>
        ))}
        {filtered.length === 0 && <div className="py-12 text-center text-text-muted">No reminders found</div>}
      </div>
    </div>
  );
}
