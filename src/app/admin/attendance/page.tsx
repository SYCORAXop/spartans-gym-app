"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Search,
  UserCheck,
  Clock,
  CalendarCheck,
  QrCode,
  LogIn,
  LogOut,
} from "lucide-react";
import { getMembers, getInitials } from "@/lib/data";
import type { Member } from "@/types";
import { toast, Toaster } from "sonner";

interface AttendanceEntry {
  id: string;
  memberId: string;
  name: string;
  checkIn: string;
  checkOut: string | null;
  method: "Manual" | "QR";
}

export default function AttendancePage() {
  const [search, setSearch] = useState("");
  const [members, setMembers] = useState<Member[]>([]);
  const [log, setLog] = useState<AttendanceEntry[]>([
    { id: "a1", memberId: "m1", name: "Arjun Patel", checkIn: "6:15 AM", checkOut: "7:45 AM", method: "Manual" },
    { id: "a2", memberId: "m2", name: "Meera Shah", checkIn: "6:30 AM", checkOut: "8:00 AM", method: "Manual" },
    { id: "a3", memberId: "m3", name: "Karan Joshi", checkIn: "7:00 AM", checkOut: null, method: "QR" },
    { id: "a4", memberId: "m4", name: "Priya Nair", checkIn: "7:15 AM", checkOut: "8:30 AM", method: "Manual" },
    { id: "a5", memberId: "m5", name: "Rahul Desai", checkIn: "5:45 AM", checkOut: "7:15 AM", method: "Manual" },
    { id: "a6", memberId: "m9", name: "Vikash Kumar", checkIn: "6:00 AM", checkOut: "7:30 AM", method: "QR" },
    { id: "a7", memberId: "m10", name: "Neha Gupta", checkIn: "4:30 PM", checkOut: null, method: "Manual" },
    { id: "a8", memberId: "m8", name: "Pooja Rao", checkIn: "5:00 PM", checkOut: null, method: "Manual" },
  ]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const loadData = useCallback(async () => {
    const m = await getMembers();
    setMembers(m);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const present = log.length;
  const checkedOut = log.filter((l) => l.checkOut).length;
  const stillIn = present - checkedOut;

  const filtered = log.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase())
  );

  // Members not yet checked in today
  const uncheckedMembers = members.filter(
    (m) => m.status === "active" && !log.some((l) => l.memberId === m.id)
  );
  const filteredSuggestions = uncheckedMembers.filter((m) =>
    m.full_name.toLowerCase().includes(search.toLowerCase())
  );

  const handleCheckIn = (member: Member) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
    const newEntry: AttendanceEntry = {
      id: `a${Date.now()}`,
      memberId: member.id,
      name: member.full_name,
      checkIn: timeStr,
      checkOut: null,
      method: "Manual",
    };
    setLog([newEntry, ...log]);
    setSearch("");
    setShowSuggestions(false);
    toast.success("Checked in", { description: `${member.full_name} at ${timeStr}` });
  };

  const handleCheckOut = (id: string) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
    setLog(log.map((l) => l.id === id ? { ...l, checkOut: timeStr } : l));
    const entry = log.find((l) => l.id === id);
    toast.success("Checked out", { description: `${entry?.name} at ${timeStr}` });
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-text-primary">
            Attendance
          </h1>
          <p className="text-text-muted text-sm mt-1">
            Today&apos;s check-in log · {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
          </p>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Checked In", value: present, icon: CalendarCheck, color: "text-accent bg-accent/10" },
          { label: "Checked Out", value: checkedOut, icon: UserCheck, color: "text-success bg-success/10" },
          { label: "Still In Gym", value: stillIn, icon: Clock, color: "text-info bg-info/10" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="rounded-xl bg-bg-card border border-white/5 p-4 text-center"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2 ${stat.color}`}>
              <stat.icon size={20} />
            </div>
            <p className="font-display text-2xl font-bold text-text-primary">{stat.value}</p>
            <p className="text-text-muted text-xs">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Check-in */}
      <div className="relative">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setShowSuggestions(true); }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search member to check in..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>
        </div>

        {/* Autocomplete suggestions */}
        {showSuggestions && search.length > 0 && filteredSuggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 mt-2 z-20 rounded-xl bg-bg-secondary border border-white/10 py-1 shadow-xl max-h-48 overflow-y-auto"
          >
            {filteredSuggestions.slice(0, 5).map((m) => (
              <button
                key={m.id}
                onClick={() => handleCheckIn(m)}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-white/5 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-display font-bold text-xs">
                  {getInitials(m.full_name)}
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">{m.full_name}</p>
                  <p className="text-xs text-text-muted">{m.phone}</p>
                </div>
                <LogIn size={14} className="ml-auto text-accent" />
              </button>
            ))}
          </motion.div>
        )}
      </div>

      {/* Log Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl bg-bg-card border border-white/5 overflow-hidden"
      >
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              <th className="text-left py-4 px-4 text-text-muted font-medium text-xs uppercase tracking-wider">Member</th>
              <th className="text-left py-4 px-4 text-text-muted font-medium text-xs uppercase tracking-wider">Check In</th>
              <th className="text-left py-4 px-4 text-text-muted font-medium text-xs uppercase tracking-wider">Check Out</th>
              <th className="text-left py-4 px-4 text-text-muted font-medium text-xs uppercase tracking-wider hidden sm:table-cell">Method</th>
              <th className="text-right py-4 px-4 text-text-muted font-medium text-xs uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry, i) => (
              <motion.tr
                key={entry.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.03 * i }}
                className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-display font-bold text-xs">
                      {entry.name[0]}
                    </div>
                    <span className="text-text-primary font-medium">{entry.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5">
                    <LogIn size={12} className="text-success" />
                    <span className="text-accent font-display font-semibold">{entry.checkIn}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-text-secondary">
                  {entry.checkOut ? (
                    <div className="flex items-center gap-1.5">
                      <LogOut size={12} className="text-text-muted" />
                      <span>{entry.checkOut}</span>
                    </div>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="py-3 px-4 hidden sm:table-cell">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    entry.method === "QR"
                      ? "bg-info/10 text-info"
                      : "bg-white/5 text-text-muted"
                  }`}>
                    {entry.method === "QR" && <QrCode size={10} className="inline mr-1" />}
                    {entry.method}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  {!entry.checkOut ? (
                    <button
                      onClick={() => handleCheckOut(entry.id)}
                      className="text-xs px-3 py-1.5 rounded-lg bg-warning/10 text-warning hover:bg-warning/15 transition-colors"
                    >
                      Check Out
                    </button>
                  ) : (
                    <span className="text-xs px-2.5 py-1 rounded-full bg-success/10 text-success flex items-center gap-1 w-fit ml-auto">
                      <UserCheck size={10} /> Done
                    </span>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>

        <div className="px-4 py-3 border-t border-white/5">
          <p className="text-xs text-text-muted">
            Showing {filtered.length} of {log.length} entries
          </p>
        </div>
      </motion.div>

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
