"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  CalendarCheck,
  Dumbbell,
  BarChart3,
  Bell,
  Settings,
  Menu,
  X,
  LogOut,
  Shield,
  ChevronLeft,
} from "lucide-react";

const SIDEBAR_ITEMS = [
  { label: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Members", href: "/admin/members", icon: Users },
  { label: "Payments", href: "/admin/payments", icon: CreditCard },
  { label: "Attendance", href: "/admin/attendance", icon: CalendarCheck },
  { label: "Trainers", href: "/admin/trainers", icon: Dumbbell },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Reminders", href: "/admin/reminders", icon: Bell },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg-primary flex">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed top-0 left-0 h-screen bg-bg-secondary border-r border-white/5 transition-all duration-300 z-30 ${
          collapsed ? "w-[72px]" : "w-[260px]"
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/5">
          {!collapsed && (
            <Link href="/admin/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-light flex items-center justify-center font-display font-bold text-bg-primary text-sm">
                S
              </div>
              <span className="font-display text-lg font-bold tracking-wider text-text-primary">
                SPARTANS
              </span>
            </Link>
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-light flex items-center justify-center font-display font-bold text-bg-primary text-sm mx-auto">
              S
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`text-text-muted hover:text-text-primary transition-colors ${collapsed ? "hidden" : ""}`}
          >
            <ChevronLeft size={18} />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? "bg-accent/10 text-accent"
                    : "text-text-muted hover:text-text-primary hover:bg-white/5"
                }`}
                title={collapsed ? item.label : undefined}
              >
                <item.icon
                  size={20}
                  className={`shrink-0 ${isActive ? "text-accent" : "text-text-muted group-hover:text-text-primary"}`}
                />
                {!collapsed && <span>{item.label}</span>}
                {isActive && !collapsed && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-white/5">
          {!collapsed && (
            <div className="flex items-center gap-3 px-3 py-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                <Shield size={14} className="text-accent" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">Admin</p>
                <p className="text-xs text-text-muted truncate">Super Admin</p>
              </div>
            </div>
          )}
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-text-muted hover:text-danger hover:bg-danger/5 transition-all"
          >
            <LogOut size={18} className="shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 glass-strong z-30 flex items-center justify-between px-4">
        <button onClick={() => setMobileOpen(true)} className="text-text-primary">
          <Menu size={22} />
        </button>
        <span className="font-display text-lg font-bold tracking-wider text-text-primary">
          SPARTANS
        </span>
        <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
          <Shield size={14} className="text-accent" />
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed top-0 left-0 h-screen w-[260px] bg-bg-secondary border-r border-white/5 z-50 lg:hidden flex flex-col"
            >
              <div className="h-14 flex items-center justify-between px-4 border-b border-white/5">
                <span className="font-display text-lg font-bold tracking-wider text-text-primary">
                  SPARTANS
                </span>
                <button onClick={() => setMobileOpen(false)} className="text-text-muted">
                  <X size={20} />
                </button>
              </div>
              <nav className="flex-1 py-4 px-2 space-y-1">
                {SIDEBAR_ITEMS.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? "bg-accent/10 text-accent"
                          : "text-text-muted hover:text-text-primary hover:bg-white/5"
                      }`}
                    >
                      <item.icon size={20} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main
        className={`flex-1 transition-all duration-300 ${
          collapsed ? "lg:ml-[72px]" : "lg:ml-[260px]"
        } pt-14 lg:pt-0`}
      >
        <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px]">{children}</div>
      </main>
    </div>
  );
}
