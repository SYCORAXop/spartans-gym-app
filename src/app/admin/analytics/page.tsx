"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Users, CreditCard, BarChart3, PieChart as PieIcon, Activity } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";
import { getDashboardStats, getRevenueData, getAttendanceData, getMemberGrowthData, getPlanDistribution, formatCurrency } from "@/lib/data";
import type { DashboardStats, RevenueDataPoint, AttendanceDataPoint, MemberGrowthPoint, PlanDistribution } from "@/types";

const CHART_STYLE = { backgroundColor: "#1A1A24", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#F5F5F7" };

export default function AnalyticsPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [revenue, setRevenue] = useState<RevenueDataPoint[]>([]);
  const [attendance, setAttendance] = useState<AttendanceDataPoint[]>([]);
  const [growth, setGrowth] = useState<MemberGrowthPoint[]>([]);
  const [plans, setPlans] = useState<PlanDistribution[]>([]);

  const load = useCallback(async () => {
    const [s, r, a, g, p] = await Promise.all([getDashboardStats(), getRevenueData(), getAttendanceData(), getMemberGrowthData(), getPlanDistribution()]);
    setStats(s); setRevenue(r); setAttendance(a); setGrowth(g); setPlans(p);
  }, []);
  useEffect(() => { load(); }, [load]);

  if (!stats) return null;

  const kpis = [
    { label: "Monthly Revenue", value: formatCurrency(stats.revenueThisMonth), trend: "+9.2%", color: "text-success", icon: CreditCard, bg: "bg-success/10" },
    { label: "Active Members", value: stats.activeMembers, trend: "+5%", color: "text-info", icon: Users, bg: "bg-info/10" },
    { label: "Growth Rate", value: `${stats.monthlyGrowthRate}%`, trend: "+2.1%", color: "text-accent", icon: TrendingUp, bg: "bg-accent/10" },
    { label: "Overdue Invoices", value: stats.overdueInvoices, trend: "", color: "text-warning", icon: BarChart3, bg: "bg-warning/10" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-text-primary">Analytics</h1>
        <p className="text-text-muted text-sm mt-1">Business performance & insights</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="rounded-2xl bg-bg-card border border-white/5 p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${kpi.bg}`}><kpi.icon size={20} className={kpi.color} /></div>
            <p className="font-display text-2xl font-bold text-text-primary">{kpi.value}</p>
            <div className="flex items-center justify-between mt-1">
              <p className="text-text-muted text-xs">{kpi.label}</p>
              {kpi.trend && <span className="text-xs text-success">{kpi.trend}</span>}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-2xl bg-bg-card border border-white/5 p-6">
          <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-text-primary mb-1">Revenue Trend</h3>
          <p className="text-text-muted text-sm mb-6">Monthly revenue (₹)</p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenue}>
                <defs><linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#D4A853" stopOpacity={0.3} /><stop offset="95%" stopColor="#D4A853" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" stroke="#6B6B80" fontSize={12} /><YAxis stroke="#6B6B80" fontSize={12} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip contentStyle={CHART_STYLE} formatter={(v: unknown) => [formatCurrency(Number(v)), "Revenue"]} />
                <Area type="monotone" dataKey="revenue" stroke="#D4A853" strokeWidth={2} fill="url(#revGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Member Growth */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="rounded-2xl bg-bg-card border border-white/5 p-6">
          <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-text-primary mb-1">Member Growth</h3>
          <p className="text-text-muted text-sm mb-6">New members vs churned</p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={growth}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#6B6B80" fontSize={12} /><YAxis stroke="#6B6B80" fontSize={12} />
                <Tooltip contentStyle={CHART_STYLE} />
                <Legend wrapperStyle={{ fontSize: "12px", color: "#A0A0B0" }} />
                <Bar dataKey="newMembers" name="New" fill="#22C55E" radius={[4, 4, 0, 0]} />
                <Bar dataKey="churned" name="Churned" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Plan Distribution */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="rounded-2xl bg-bg-card border border-white/5 p-6">
          <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-text-primary mb-4">Plan Distribution</h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={plans} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="count" paddingAngle={4} strokeWidth={0}>{plans.map((p, i) => <Cell key={i} fill={p.color} />)}</Pie></PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {plans.map((p, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} /><span className="text-text-secondary text-sm">{p.name}</span></div>
                <span className="text-text-primary text-sm font-medium">{p.count} ({p.percentage}%)</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Attendance */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="rounded-2xl bg-bg-card border border-white/5 p-6">
          <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-text-primary mb-1">Weekly Attendance</h3>
          <p className="text-text-muted text-sm mb-6">Daily check-ins</p>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendance}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" stroke="#6B6B80" fontSize={12} /><YAxis stroke="#6B6B80" fontSize={12} />
                <Tooltip contentStyle={CHART_STYLE} />
                <Bar dataKey="count" fill="#D4A853" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Quick Insights */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="rounded-2xl bg-bg-card border border-white/5 p-6">
          <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-text-primary mb-4">Quick Insights</h3>
          <div className="space-y-4">
            {[
              { label: "Avg Revenue/Member", value: formatCurrency(Math.round(stats.revenueThisMonth / stats.activeMembers)), icon: CreditCard },
              { label: "Retention Rate", value: "87%", icon: Users },
              { label: "Avg Attendance/Day", value: `${Math.round(attendance.reduce((s, a) => s + a.count, 0) / (attendance.length || 1))}`, icon: Activity },
              { label: "Popular Plan", value: "Warrior (44%)", icon: PieIcon },
              { label: "New This Month", value: `${stats.newMembersThisMonth}`, icon: TrendingUp },
            ].map((insight, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div className="flex items-center gap-3"><insight.icon size={16} className="text-accent" /><span className="text-text-secondary text-sm">{insight.label}</span></div>
                <span className="text-text-primary text-sm font-bold">{insight.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
