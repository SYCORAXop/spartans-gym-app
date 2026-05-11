"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Settings, Save, Clock, MapPin, Phone, Mail, Globe, Shield } from "lucide-react";
import { toast, Toaster } from "sonner";

export default function SettingsPage() {
  const [loading, setLoading] = useState(false);
  const [gymData, setGymData] = useState({
    name: "SPARTANS Hardcore & Fitness",
    tagline: "Unisex Gym",
    phone: "+91 9594321999",
    email: "spartansgym.dombivli@gmail.com",
    address: "Near Dominos Pizza, Dombivli East, Maharashtra - 421201",
    instagram: "@spartans.g",
    website: "",
    openingMorning: "05:30",
    closingMorning: "11:00",
    openingEvening: "16:00",
    closingEvening: "22:00",
    closedDay: "Sunday",
    adminEmail: "admin@spartansgym.com",
  });

  const update = (field: string, value: string) =>
    setGymData((prev) => ({ ...prev, [field]: value }));

  const handleSave = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    toast.success("Settings saved", { description: "Gym profile updated successfully" });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-text-primary">
            Settings
          </h1>
          <p className="text-text-muted text-sm mt-1">Manage gym profile and operating hours</p>
        </div>
        <button
          onClick={handleSave}
          disabled={loading}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-accent to-accent-light text-bg-primary font-semibold text-sm rounded-xl hover:shadow-lg hover:shadow-accent/20 transition-all disabled:opacity-50"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-bg-primary/30 border-t-bg-primary rounded-full animate-spin" />
          ) : (
            <Save size={16} />
          )}
          Save Changes
        </button>
      </motion.div>

      {/* Gym Profile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl bg-bg-card border border-white/5 p-6"
      >
        <div className="flex items-center gap-2 mb-5">
          <Settings size={18} className="text-accent" />
          <h2 className="font-display text-lg font-semibold uppercase tracking-wider">Gym Profile</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="text-text-muted text-xs block mb-1.5">Gym Name</label>
            <input type="text" value={gymData.name} onChange={(e) => update("name", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" />
          </div>
          <div>
            <label className="text-text-muted text-xs block mb-1.5">Tagline</label>
            <input type="text" value={gymData.tagline} onChange={(e) => update("tagline", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" />
          </div>
          <div>
            <label className="text-text-muted text-xs block mb-1.5">Instagram</label>
            <input type="text" value={gymData.instagram} onChange={(e) => update("instagram", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" />
          </div>
        </div>
      </motion.div>

      {/* Contact Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl bg-bg-card border border-white/5 p-6"
      >
        <div className="flex items-center gap-2 mb-5">
          <Phone size={18} className="text-accent" />
          <h2 className="font-display text-lg font-semibold uppercase tracking-wider">Contact Info</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-text-muted text-xs flex items-center gap-1.5 mb-1.5">
              <Phone size={10} /> Phone
            </label>
            <input type="tel" value={gymData.phone} onChange={(e) => update("phone", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" />
          </div>
          <div>
            <label className="text-text-muted text-xs flex items-center gap-1.5 mb-1.5">
              <Mail size={10} /> Email
            </label>
            <input type="email" value={gymData.email} onChange={(e) => update("email", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-text-muted text-xs flex items-center gap-1.5 mb-1.5">
              <MapPin size={10} /> Address
            </label>
            <input type="text" value={gymData.address} onChange={(e) => update("address", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" />
          </div>
        </div>
      </motion.div>

      {/* Operating Hours */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl bg-bg-card border border-white/5 p-6"
      >
        <div className="flex items-center gap-2 mb-5">
          <Clock size={18} className="text-accent" />
          <h2 className="font-display text-lg font-semibold uppercase tracking-wider">Operating Hours</h2>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4 items-end">
            <p className="text-sm text-text-secondary font-medium">🌅 Morning</p>
            <div>
              <label className="text-text-muted text-xs block mb-1.5">Opens</label>
              <input type="time" value={gymData.openingMorning} onChange={(e) => update("openingMorning", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" />
            </div>
            <div>
              <label className="text-text-muted text-xs block mb-1.5">Closes</label>
              <input type="time" value={gymData.closingMorning} onChange={(e) => update("closingMorning", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 items-end">
            <p className="text-sm text-text-secondary font-medium">🌙 Evening</p>
            <div>
              <label className="text-text-muted text-xs block mb-1.5">Opens</label>
              <input type="time" value={gymData.openingEvening} onChange={(e) => update("openingEvening", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" />
            </div>
            <div>
              <label className="text-text-muted text-xs block mb-1.5">Closes</label>
              <input type="time" value={gymData.closingEvening} onChange={(e) => update("closingEvening", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" />
            </div>
          </div>
          <div>
            <label className="text-text-muted text-xs block mb-1.5">Closed Day</label>
            <select value={gymData.closedDay} onChange={(e) => update("closedDay", e.target.value)} className="w-full sm:w-48 px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50">
              {["None", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      {/* Admin Access */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl bg-bg-card border border-white/5 p-6"
      >
        <div className="flex items-center gap-2 mb-5">
          <Shield size={18} className="text-accent" />
          <h2 className="font-display text-lg font-semibold uppercase tracking-wider">Admin Access</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-text-muted text-xs block mb-1.5">Admin Email</label>
            <input type="email" value={gymData.adminEmail} onChange={(e) => update("adminEmail", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" />
          </div>
          <div>
            <label className="text-text-muted text-xs block mb-1.5">Password</label>
            <input type="password" value="••••••••" readOnly className="w-full px-4 py-2.5 rounded-xl bg-bg-secondary border border-white/10 text-text-muted text-sm" />
          </div>
        </div>
        <p className="text-text-muted text-xs mt-3">
          To change password, use the Supabase Dashboard → Authentication
        </p>
      </motion.div>

      {/* Supabase Connection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-2xl bg-bg-card border border-white/5 p-6"
      >
        <div className="flex items-center gap-2 mb-5">
          <Globe size={18} className="text-accent" />
          <h2 className="font-display text-lg font-semibold uppercase tracking-wider">Database Connection</h2>
        </div>
        <div className="flex items-center gap-3 p-4 rounded-xl bg-warning/5 border border-warning/10">
          <div className="w-3 h-3 rounded-full bg-warning animate-pulse shrink-0" />
          <div>
            <p className="text-sm text-warning font-medium">Demo Mode Active</p>
            <p className="text-xs text-text-muted mt-0.5">
              Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local to connect
            </p>
          </div>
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
