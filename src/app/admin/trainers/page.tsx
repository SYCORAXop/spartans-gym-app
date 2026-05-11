"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Dumbbell, Users, Clock, Award, Phone, Calendar, ChevronRight } from "lucide-react";
import { getTrainers, getTrainerMembers, formatCurrency, getInitials } from "@/lib/data";
import type { Trainer, Member } from "@/types";

export default function TrainersPage() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [trainerMembers, setTrainerMembers] = useState<Record<string, Member[]>>({});
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);

  const loadData = useCallback(async () => {
    const t = await getTrainers();
    setTrainers(t);
    const membersMap: Record<string, Member[]> = {};
    for (const trainer of t) {
      membersMap[trainer.id] = await getTrainerMembers(trainer.id);
    }
    setTrainerMembers(membersMap);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  if (selectedTrainer) {
    const members = trainerMembers[selectedTrainer.id] || [];
    return (
      <div className="space-y-6">
        <button onClick={() => setSelectedTrainer(null)} className="flex items-center gap-2 text-text-muted hover:text-accent text-sm transition-colors">← Back to Trainers</button>
        {/* Trainer Profile */}
        <div className="rounded-2xl bg-bg-card border border-white/5 p-6">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center font-display text-3xl font-black text-accent shrink-0">{getInitials(selectedTrainer.full_name)}</div>
            <div className="flex-1">
              <h1 className="font-display text-2xl font-bold uppercase tracking-tight text-text-primary">{selectedTrainer.full_name}</h1>
              <p className="text-accent text-sm font-medium">{selectedTrainer.specialization}</p>
              <p className="text-text-muted text-sm mt-2">{selectedTrainer.bio}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {selectedTrainer.certifications.map((c, i) => (
                  <span key={i} className="flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/10"><Award size={10} />{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats + Schedule */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-bg-card border border-white/5 p-5">
            <p className="text-text-muted text-sm">Active Clients</p>
            <p className="font-display text-3xl font-bold text-accent mt-1">{members.filter(m => m.status === "active").length}</p>
          </div>
          <div className="rounded-2xl bg-bg-card border border-white/5 p-5">
            <p className="text-text-muted text-sm">Monthly Salary</p>
            <p className="font-display text-3xl font-bold text-text-primary mt-1">{selectedTrainer.salary ? formatCurrency(selectedTrainer.salary) : "—"}</p>
          </div>
          <div className="rounded-2xl bg-bg-card border border-white/5 p-5">
            <p className="text-text-muted text-sm">Schedule</p>
            {selectedTrainer.schedule.map((s, i) => (
              <p key={i} className="text-text-primary text-sm mt-1 font-medium">{s.day}: {s.start_time} – {s.end_time}</p>
            ))}
          </div>
        </div>

        {/* Assigned Members */}
        <div className="rounded-2xl bg-bg-card border border-white/5 p-6">
          <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-text-primary mb-4">Assigned Members ({members.length})</h3>
          <div className="space-y-2">
            {members.map((m) => (
              <div key={m.id} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-display font-bold text-xs">{getInitials(m.full_name)}</div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{m.full_name}</p>
                    <p className="text-xs text-text-muted">{m.fitness_goals || "No goals set"}</p>
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${m.status === "active" ? "bg-success/10 text-success" : "bg-white/10 text-text-muted"}`}>{m.status}</span>
              </div>
            ))}
            {members.length === 0 && <p className="text-text-muted text-sm py-4 text-center">No members assigned</p>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-text-primary">Trainers</h1>
        <p className="text-text-muted text-sm mt-1">{trainers.filter(t => t.is_active).length} active trainers</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {trainers.map((trainer, i) => {
          const members = trainerMembers[trainer.id] || [];
          const activeClients = members.filter(m => m.status === "active").length;
          return (
            <motion.div key={trainer.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="group">
              <button onClick={() => setSelectedTrainer(trainer)} className="w-full text-left rounded-2xl bg-bg-card border border-white/5 hover:border-accent/20 transition-all duration-300 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-accent/0 via-accent to-accent/0 group-hover:via-accent-light transition-colors" />
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center font-display text-xl font-black text-accent group-hover:scale-110 transition-transform">{getInitials(trainer.full_name)}</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-lg font-bold uppercase tracking-wider text-text-primary truncate">{trainer.full_name}</h3>
                      <p className="text-accent text-sm">{trainer.specialization}</p>
                    </div>
                  </div>
                  <p className="text-text-muted text-sm mb-4 line-clamp-2">{trainer.bio}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {trainer.certifications.map((c, j) => (
                      <span key={j} className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/10">{c}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
                    <div className="text-center"><p className="font-display text-xl font-bold text-accent">{activeClients}</p><p className="text-text-muted text-[10px]">Clients</p></div>
                    <div className="text-center"><p className="font-display text-xl font-bold text-text-primary">{trainer.schedule[0]?.start_time || "—"}</p><p className="text-text-muted text-[10px]">Start</p></div>
                    <div className="text-center"><p className="font-display text-xl font-bold text-text-primary">{trainer.schedule[0]?.end_time || "—"}</p><p className="text-text-muted text-[10px]">End</p></div>
                  </div>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
