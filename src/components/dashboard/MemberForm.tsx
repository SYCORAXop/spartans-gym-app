"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, UserPlus, Save } from "lucide-react";
import type { Member, Gender } from "@/types";

interface MemberFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (member: Partial<Member>) => void;
  member?: Member | null;
  trainers: { id: string; full_name: string }[];
}

export default function MemberForm({ isOpen, onClose, onSave, member, trainers }: MemberFormProps) {
  const isEdit = !!member;
  const [formData, setFormData] = useState({
    full_name: member?.full_name || "",
    phone: member?.phone || "",
    email: member?.email || "",
    gender: (member?.gender || "male") as Gender,
    date_of_birth: member?.date_of_birth || "",
    address: member?.address || "",
    emergency_contact: member?.emergency_contact || "",
    health_notes: member?.health_notes || "",
    assigned_trainer_id: member?.assigned_trainer_id || "",
    status: member?.status || "active",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSave(formData);
    setLoading(false);
    onClose();
  };

  const update = (field: string, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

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
            className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-lg z-50 rounded-2xl bg-bg-secondary border border-white/10 overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <div className="flex items-center gap-3">
                <UserPlus size={20} className="text-accent" />
                <h2 className="font-display text-xl font-semibold uppercase tracking-wider">
                  {isEdit ? "Edit Member" : "Add Member"}
                </h2>
              </div>
              <button onClick={onClose} className="text-text-muted hover:text-text-primary">
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-text-muted text-xs block mb-1.5">Full Name *</label>
                  <input type="text" required value={formData.full_name} onChange={(e) => update("full_name", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" placeholder="Enter full name" />
                </div>
                <div>
                  <label className="text-text-muted text-xs block mb-1.5">Phone *</label>
                  <input type="tel" required value={formData.phone} onChange={(e) => update("phone", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div>
                  <label className="text-text-muted text-xs block mb-1.5">Email</label>
                  <input type="email" value={formData.email} onChange={(e) => update("email", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" placeholder="email@example.com" />
                </div>
                <div>
                  <label className="text-text-muted text-xs block mb-1.5">Gender *</label>
                  <select value={formData.gender} onChange={(e) => update("gender", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50">
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-text-muted text-xs block mb-1.5">Date of Birth</label>
                  <input type="date" value={formData.date_of_birth} onChange={(e) => update("date_of_birth", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" />
                </div>
                <div className="col-span-2">
                  <label className="text-text-muted text-xs block mb-1.5">Address</label>
                  <input type="text" value={formData.address} onChange={(e) => update("address", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" placeholder="Enter address" />
                </div>
                <div>
                  <label className="text-text-muted text-xs block mb-1.5">Emergency Contact</label>
                  <input type="tel" value={formData.emergency_contact} onChange={(e) => update("emergency_contact", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div>
                  <label className="text-text-muted text-xs block mb-1.5">Assign Trainer</label>
                  <select value={formData.assigned_trainer_id} onChange={(e) => update("assigned_trainer_id", e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50">
                    <option value="">No trainer</option>
                    {trainers.map((t) => (
                      <option key={t.id} value={t.id}>{t.full_name}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="text-text-muted text-xs block mb-1.5">Health Notes</label>
                  <textarea value={formData.health_notes} onChange={(e) => update("health_notes", e.target.value)} rows={2} className="w-full px-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:outline-none focus:border-accent/50 resize-none" placeholder="Any health conditions or injuries..." />
                </div>
              </div>
            </form>

            {/* Footer */}
            <div className="p-5 border-t border-white/5 flex gap-3">
              <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 text-text-secondary text-sm font-medium hover:bg-white/10 transition-colors">
                Cancel
              </button>
              <button onClick={handleSubmit} disabled={loading || !formData.full_name || !formData.phone} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-accent to-accent-light text-bg-primary text-sm font-bold hover:shadow-lg hover:shadow-accent/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? (
                  <div className="w-4 h-4 border-2 border-bg-primary/30 border-t-bg-primary rounded-full animate-spin" />
                ) : (
                  <>
                    <Save size={16} />
                    {isEdit ? "Update" : "Add Member"}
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
