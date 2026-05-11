"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Plus, Search, X, Edit3, Trash2, MoreVertical, Filter,
  Heart, Target, Shield, Calendar, Phone, Mail, MapPin, Activity,
  ChevronRight, User as UserIcon,
} from "lucide-react";
import { getMembers, getTrainers, getPlans, getMemberMembership, createMember, updateMember, deleteMember, formatDate, getInitials, getMemberStatusColor, getMembershipColor, daysUntil } from "@/lib/data";
import type { Member, Trainer, MembershipPlan, Membership } from "@/types";
import { toast, Toaster } from "sonner";

type ViewMode = "table" | "profile";

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);
  const [editMember, setEditMember] = useState<Member | null>(null);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [memberMembership, setMemberMembership] = useState<(Membership & { plan?: MembershipPlan }) | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [actionMenu, setActionMenu] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    const [m, t, p] = await Promise.all([getMembers(), getTrainers(), getPlans()]);
    setMembers(m); setTrainers(t); setPlans(p);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const loadMemberProfile = async (member: Member) => {
    setSelectedMember(member);
    setViewMode("profile");
    const ms = await getMemberMembership(member.id);
    setMemberMembership(ms);
  };

  const filtered = members.filter((m) => {
    const matchSearch = m.full_name.toLowerCase().includes(search.toLowerCase()) || m.phone.includes(search);
    const matchStatus = statusFilter === "all" || m.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statusCounts = {
    all: members.length,
    active: members.filter((m) => m.status === "active").length,
    expired: members.filter((m) => m.status === "expired").length,
    frozen: members.filter((m) => m.status === "frozen").length,
  };

  const handleSave = async (formData: FormData) => {
    const data: Record<string, unknown> = {};
    formData.forEach((val, key) => { data[key] = val; });
    if (editMember) {
      await updateMember(editMember.id, data as Partial<Member>);
      toast.success("Member updated");
    } else {
      await createMember(data as Parameters<typeof createMember>[0]);
      toast.success("Member added");
    }
    setShowForm(false); setEditMember(null); loadData();
  };

  const handleDelete = async (id: string) => {
    await deleteMember(id);
    toast.success("Member deleted");
    loadData();
  };

  // ── Profile View ──
  if (viewMode === "profile" && selectedMember) {
    const trainer = trainers.find((t) => t.id === selectedMember.assigned_trainer_id);
    const dLeft = memberMembership ? daysUntil(memberMembership.end_date) : -1;
    return (
      <div className="space-y-6">
        <Toaster theme="dark" position="top-right" richColors />
        {/* Back bar */}
        <button onClick={() => setViewMode("table")} className="flex items-center gap-2 text-text-muted hover:text-accent text-sm transition-colors">
          ← Back to Members
        </button>

        {/* Header Card */}
        <div className="rounded-2xl bg-bg-card border border-white/5 p-6 flex flex-col sm:flex-row items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center font-display text-3xl font-black text-accent shrink-0">
            {getInitials(selectedMember.full_name)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="font-display text-2xl font-bold uppercase tracking-tight text-text-primary">{selectedMember.full_name}</h1>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${getMemberStatusColor(selectedMember.status)}`}>{selectedMember.status}</span>
            </div>
            <p className="text-text-muted text-sm mt-1">Member since {formatDate(selectedMember.joined_at)}</p>
            <div className="flex flex-wrap gap-4 mt-3 text-sm text-text-secondary">
              <span className="flex items-center gap-1.5"><Phone size={13} />{selectedMember.phone}</span>
              {selectedMember.email && <span className="flex items-center gap-1.5"><Mail size={13} />{selectedMember.email}</span>}
              {selectedMember.address && <span className="flex items-center gap-1.5"><MapPin size={13} />{selectedMember.address}</span>}
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button onClick={() => { setEditMember(selectedMember); setShowForm(true); }} className="px-4 py-2 rounded-xl bg-accent/10 text-accent text-sm font-medium hover:bg-accent/20 transition-colors">
              <Edit3 size={14} className="inline mr-1.5" />Edit
            </button>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Membership Card */}
          <div className="rounded-2xl bg-bg-card border border-white/5 p-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-text-primary mb-3 flex items-center gap-2"><Calendar size={15} className="text-accent" />Membership</h3>
            {memberMembership ? (
              <div className="space-y-2">
                <div className="flex justify-between"><span className="text-text-muted text-sm">Plan</span><span className="text-text-primary text-sm font-medium">{memberMembership.plan?.name}</span></div>
                <div className="flex justify-between"><span className="text-text-muted text-sm">Expires</span><span className="text-text-primary text-sm">{formatDate(memberMembership.end_date)}</span></div>
                <div className="flex justify-between"><span className="text-text-muted text-sm">Status</span><span className={`text-xs px-2 py-0.5 rounded-full ${getMembershipColor(dLeft)}`}>{dLeft > 0 ? `${dLeft} days left` : "Expired"}</span></div>
                <div className="flex justify-between"><span className="text-text-muted text-sm">Paid</span><span className="text-accent text-sm font-bold">₹{memberMembership.amount_paid.toLocaleString()}</span></div>
              </div>
            ) : <p className="text-text-muted text-sm">No active membership</p>}
          </div>

          {/* Medical Card */}
          <div className="rounded-2xl bg-bg-card border border-white/5 p-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-text-primary mb-3 flex items-center gap-2"><Heart size={15} className="text-danger" />Medical Info</h3>
            <div className="space-y-2">
              <div className="flex justify-between"><span className="text-text-muted text-sm">Blood Group</span><span className="text-text-primary text-sm">{selectedMember.blood_group || "—"}</span></div>
              <div className="flex justify-between"><span className="text-text-muted text-sm">Weight</span><span className="text-text-primary text-sm">{selectedMember.weight_kg ? `${selectedMember.weight_kg} kg` : "—"}</span></div>
              <div className="flex justify-between"><span className="text-text-muted text-sm">Height</span><span className="text-text-primary text-sm">{selectedMember.height_cm ? `${selectedMember.height_cm} cm` : "—"}</span></div>
              {selectedMember.medical_conditions && <div className="mt-2 p-2 rounded-lg bg-danger/5 border border-danger/10 text-xs text-danger">{selectedMember.medical_conditions}</div>}
            </div>
          </div>

          {/* Goals & Trainer Card */}
          <div className="rounded-2xl bg-bg-card border border-white/5 p-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-text-primary mb-3 flex items-center gap-2"><Target size={15} className="text-accent" />Goals & Trainer</h3>
            <div className="space-y-2">
              <div><span className="text-text-muted text-sm block">Goals</span><span className="text-text-primary text-sm">{selectedMember.fitness_goals || "Not set"}</span></div>
              <div className="flex justify-between"><span className="text-text-muted text-sm">Trainer</span><span className="text-accent text-sm font-medium">{trainer?.full_name || "Unassigned"}</span></div>
              {selectedMember.health_notes && <div className="mt-2 p-2 rounded-lg bg-info/5 border border-info/10 text-xs text-info">{selectedMember.health_notes}</div>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Table View ──
  return (
    <div className="space-y-6">
      <Toaster theme="dark" position="top-right" richColors />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-text-primary">Members</h1>
          <p className="text-text-muted text-sm mt-1">{statusCounts.active} active of {statusCounts.all} total</p>
        </div>
        <button onClick={() => { setEditMember(null); setShowForm(true); }} className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-accent to-accent-light text-bg-primary font-bold text-sm rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all">
          <Plus size={16} />Add Member
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input type="text" placeholder="Search by name or phone..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none" />
        </div>
        <div className="flex gap-1.5 overflow-x-auto">
          {(["all", "active", "expired", "frozen"] as const).map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`px-4 py-2.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${statusFilter === s ? "bg-accent/10 text-accent" : "bg-bg-card text-text-muted hover:text-text-primary"}`}>
              {s.charAt(0).toUpperCase() + s.slice(1)} ({statusCounts[s as keyof typeof statusCounts] ?? 0})
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-bg-card border border-white/5 overflow-hidden min-w-0">
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wider px-5 py-3">Member</th>
                <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wider px-5 py-3 hidden md:table-cell">Phone</th>
                <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Trainer</th>
                <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wider px-5 py-3">Status</th>
                <th className="text-left text-xs font-semibold text-text-muted uppercase tracking-wider px-5 py-3 hidden sm:table-cell">Joined</th>
                <th className="text-right text-xs font-semibold text-text-muted uppercase tracking-wider px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => {
                const trainer = trainers.find((t) => t.id === m.assigned_trainer_id);
                return (
                  <tr key={m.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3.5">
                      <button onClick={() => loadMemberProfile(m)} className="flex items-center gap-3 text-left group">
                        <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center text-accent font-display font-bold text-sm shrink-0">{getInitials(m.full_name)}</div>
                        <div>
                          <p className="text-sm font-medium text-text-primary group-hover:text-accent transition-colors">{m.full_name}</p>
                          <p className="text-xs text-text-muted">{m.email || m.gender}</p>
                        </div>
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-text-secondary hidden md:table-cell">{m.phone}</td>
                    <td className="px-5 py-3.5 text-sm text-text-secondary hidden lg:table-cell">{trainer?.full_name || "—"}</td>
                    <td className="px-5 py-3.5"><span className={`text-xs px-2.5 py-1 rounded-full font-medium ${getMemberStatusColor(m.status)}`}>{m.status}</span></td>
                    <td className="px-5 py-3.5 text-sm text-text-muted hidden sm:table-cell">{formatDate(m.joined_at, { year: undefined })}</td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="relative inline-block">
                        <button onClick={() => setActionMenu(actionMenu === m.id ? null : m.id)} className="p-1.5 rounded-lg hover:bg-white/5 text-text-muted"><MoreVertical size={16} /></button>
                        {actionMenu === m.id && (
                          <div className="absolute right-0 mt-1 w-40 rounded-xl bg-bg-elevated border border-white/10 shadow-xl z-20 py-1">
                            <button onClick={() => { loadMemberProfile(m); setActionMenu(null); }} className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:bg-white/5 flex items-center gap-2"><UserIcon size={14} />View Profile</button>
                            <button onClick={() => { setEditMember(m); setShowForm(true); setActionMenu(null); }} className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:bg-white/5 flex items-center gap-2"><Edit3 size={14} />Edit</button>
                            <button onClick={() => { handleDelete(m.id); setActionMenu(null); }} className="w-full text-left px-4 py-2 text-sm text-danger hover:bg-danger/5 flex items-center gap-2"><Trash2 size={14} />Delete</button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="text-center py-12 text-text-muted">No members found</div>}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" onClick={() => setShowForm(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-bg-secondary border border-white/10 rounded-2xl p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-bold uppercase tracking-wider text-text-primary">{editMember ? "Edit" : "Add"} Member</h2>
                <button onClick={() => setShowForm(false)} className="text-text-muted hover:text-text-primary"><X size={20} /></button>
              </div>
              <form action={handleSave} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2"><label className="text-xs text-text-muted block mb-1">Full Name *</label><input name="full_name" defaultValue={editMember?.full_name} required className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none" /></div>
                  <div><label className="text-xs text-text-muted block mb-1">Phone *</label><input name="phone" defaultValue={editMember?.phone} required className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none" /></div>
                  <div><label className="text-xs text-text-muted block mb-1">Email</label><input name="email" defaultValue={editMember?.email || ""} className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none" /></div>
                  <div><label className="text-xs text-text-muted block mb-1">Gender</label><select name="gender" defaultValue={editMember?.gender || "male"} className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none"><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select></div>
                  <div><label className="text-xs text-text-muted block mb-1">Date of Birth</label><input name="date_of_birth" type="date" defaultValue={editMember?.date_of_birth || ""} className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none" /></div>
                  <div><label className="text-xs text-text-muted block mb-1">Blood Group</label><input name="blood_group" defaultValue={editMember?.blood_group || ""} placeholder="e.g. B+" className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none" /></div>
                  <div><label className="text-xs text-text-muted block mb-1">Weight (kg)</label><input name="weight_kg" type="number" defaultValue={editMember?.weight_kg || ""} className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none" /></div>
                  <div><label className="text-xs text-text-muted block mb-1">Height (cm)</label><input name="height_cm" type="number" defaultValue={editMember?.height_cm || ""} className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none" /></div>
                  <div><label className="text-xs text-text-muted block mb-1">Trainer</label><select name="assigned_trainer_id" defaultValue={editMember?.assigned_trainer_id || ""} className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none"><option value="">Unassigned</option>{trainers.map((t) => <option key={t.id} value={t.id}>{t.full_name}</option>)}</select></div>
                  <div className="col-span-2"><label className="text-xs text-text-muted block mb-1">Address</label><input name="address" defaultValue={editMember?.address || ""} className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none" /></div>
                  <div className="col-span-2"><label className="text-xs text-text-muted block mb-1">Fitness Goals</label><textarea name="fitness_goals" rows={2} defaultValue={editMember?.fitness_goals || ""} placeholder="e.g. Muscle gain, weight loss..." className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none resize-none" /></div>
                  <div className="col-span-2"><label className="text-xs text-text-muted block mb-1">Medical Conditions</label><textarea name="medical_conditions" rows={2} defaultValue={editMember?.medical_conditions || ""} placeholder="Any injuries, allergies, conditions..." className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none resize-none" /></div>
                  <div><label className="text-xs text-text-muted block mb-1">Emergency Contact</label><input name="emergency_contact" defaultValue={editMember?.emergency_contact || ""} className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none" /></div>
                  <div><label className="text-xs text-text-muted block mb-1">Status</label><select name="status" defaultValue={editMember?.status || "active"} className="w-full px-3 py-2.5 rounded-xl bg-bg-card border border-white/10 text-text-primary text-sm focus:border-accent/40 focus:outline-none"><option value="active">Active</option><option value="inactive">Inactive</option><option value="frozen">Frozen</option><option value="expired">Expired</option></select></div>
                </div>
                <button type="submit" className="w-full py-3 bg-gradient-to-r from-accent to-accent-light text-bg-primary font-bold text-sm rounded-xl hover:shadow-lg hover:shadow-accent/25 transition-all mt-4">
                  {editMember ? "Update Member" : "Add Member"}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
