"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Users,
  CreditCard,
  CalendarCheck,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  UserPlus,
  Clock,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import {
  getDashboardStats,
  getRevenueData,
  getAttendanceData,
  getMembers,
  formatCurrency,
  formatDate,
  daysUntil,
} from "@/lib/data";
import type { DashboardStats, RevenueDataPoint, AttendanceDataPoint, Member } from "@/types";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  trend?: { value: number; positive: boolean };
  color: string;
  delay: number;
}

function StatCard({ title, value, subtitle, icon: Icon, trend, color, delay }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="rounded-2xl bg-bg-card border border-white/5 p-5 hover:border-white/10 transition-colors group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={20} />
        </div>
        {trend && (
          <div
            className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
              trend.positive ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
            }`}
          >
            {trend.positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(trend.value)}%
          </div>
        )}
      </div>
      <p className="font-display text-2xl sm:text-3xl font-bold text-text-primary">{value}</p>
      <p className="text-text-muted text-sm mt-1">{title}</p>
      {subtitle && <p className="text-text-muted text-xs mt-0.5">{subtitle}</p>}
    </motion.div>
  );
}

export default function DashboardOverview() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [revenueData, setRevenueData] = useState<RevenueDataPoint[]>([]);
  const [attendanceData, setAttendanceData] = useState<AttendanceDataPoint[]>([]);
  const [members, setMembers] = useState<Member[]>([]);

  const loadData = useCallback(async () => {
    const [s, r, a, m] = await Promise.all([
      getDashboardStats(),
      getRevenueData(),
      getAttendanceData(),
      getMembers(),
    ]);
    setStats(s);
    setRevenueData(r);
    setAttendanceData(a);
    setMembers(m);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (!stats) return null;

  const revenueGrowth = Math.round(
    ((stats.revenueThisMonth - stats.revenueLastMonth) / stats.revenueLastMonth) * 100
  );

  const recentMembers = members
    .filter((m) => m.status === "active")
    .sort((a, b) => new Date(b.joined_at).getTime() - new Date(a.joined_at).getTime())
    .slice(0, 5);

  const expiringMembers = [
    { name: "Vikash Kumar", plan: "Starter", expires: "2025-05-13", daysLeft: 2 },
    { name: "Neha Gupta", plan: "Warrior", expires: "2025-05-14", daysLeft: 3 },
    { name: "Amit Singh", plan: "Starter", expires: "2025-05-15", daysLeft: 4 },
    { name: "Pooja Rao", plan: "Warrior", expires: "2025-05-17", daysLeft: 6 },
  ];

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
            Dashboard
          </h1>
          <p className="text-text-muted text-sm mt-1">
            Welcome back. Here&apos;s what&apos;s happening at SPARTANS.
          </p>
        </div>
        <div className="flex items-center gap-2 text-text-muted text-sm">
          <Clock size={14} />
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Members"
          value={stats.activeMembers}
          subtitle={`${stats.totalMembers} total`}
          icon={Users}
          trend={{ value: 5, positive: true }}
          color="bg-info/10 text-info"
          delay={0}
        />
        <StatCard
          title="Revenue This Month"
          value={formatCurrency(stats.revenueThisMonth)}
          icon={CreditCard}
          trend={{ value: revenueGrowth, positive: revenueGrowth > 0 }}
          color="bg-success/10 text-success"
          delay={0.1}
        />
        <StatCard
          title="Today's Attendance"
          value={stats.todayAttendance}
          icon={CalendarCheck}
          color="bg-accent/10 text-accent"
          delay={0.2}
        />
        <StatCard
          title="Expiring in 7 Days"
          value={stats.expiringIn7Days}
          subtitle={`${stats.pendingPayments} pending payments`}
          icon={AlertTriangle}
          color="bg-warning/10 text-warning"
          delay={0.3}
        />
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl bg-bg-card border border-white/5 p-6"
        >
          <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-text-primary mb-1">
            Revenue Trend
          </h3>
          <p className="text-text-muted text-sm mb-6">Monthly revenue over 6 months</p>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4A853" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#D4A853" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" stroke="#6B6B80" fontSize={12} />
                <YAxis stroke="#6B6B80" fontSize={12} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1A1A24",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    color: "#F5F5F7",
                  }}
                  formatter={(value: unknown) => [formatCurrency(Number(value)), "Revenue"]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#D4A853"
                  strokeWidth={2}
                  fill="url(#revenueGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Attendance Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl bg-bg-card border border-white/5 p-6"
        >
          <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-text-primary mb-1">
            Weekly Attendance
          </h3>
          <p className="text-text-muted text-sm mb-6">Average daily check-ins this week</p>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" stroke="#6B6B80" fontSize={12} />
                <YAxis stroke="#6B6B80" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1A1A24",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    color: "#F5F5F7",
                  }}
                />
                <Bar dataKey="count" fill="#D4A853" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Tables Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Members */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl bg-bg-card border border-white/5 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-text-primary">
              New Members
            </h3>
            <UserPlus size={18} className="text-accent" />
          </div>
          <div className="space-y-3">
            {recentMembers.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.05 }}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-display font-bold text-sm">
                    {m.full_name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{m.full_name}</p>
                    <p className="text-xs text-text-muted">{m.phone}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success">
                    Active
                  </span>
                  <p className="text-xs text-text-muted mt-1">
                    {formatDate(m.joined_at, { year: undefined })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Expiring Soon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="rounded-2xl bg-bg-card border border-white/5 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-text-primary">
              Expiring Soon
            </h3>
            <AlertTriangle size={18} className="text-warning" />
          </div>
          <div className="space-y-3">
            {expiringMembers.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.05 }}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-warning/10 flex items-center justify-center text-warning font-display font-bold text-sm">
                    {m.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{m.name}</p>
                    <p className="text-xs text-text-muted">{m.plan}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      m.daysLeft <= 3
                        ? "bg-danger/10 text-danger"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    {m.daysLeft}d left
                  </span>
                  <p className="text-xs text-text-muted mt-1">
                    {formatDate(m.expires, { year: undefined })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          <button className="w-full mt-4 py-2.5 rounded-xl bg-warning/10 text-warning text-sm font-medium hover:bg-warning/15 transition-colors">
            Send Renewal Reminders
          </button>
        </motion.div>
      </div>
    </div>
  );
}
