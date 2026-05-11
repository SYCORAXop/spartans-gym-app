import type {
  Member, Membership, Payment, Attendance, Trainer, MembershipPlan,
  DashboardStats, RevenueDataPoint, AttendanceDataPoint, Invoice, Reminder,
  MemberGrowthPoint, PlanDistribution,
} from "@/types";

// ============================================
// UTILITY
// ============================================

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
}

export function formatDate(date: string, options?: Intl.DateTimeFormatOptions): string {
  return new Date(date).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric", ...options });
}

export function daysUntil(date: string): number {
  const target = new Date(date); const today = new Date();
  today.setHours(0, 0, 0, 0); target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function generateReceiptNumber(): string {
  return `SPT-${new Date().getFullYear()}-${Math.floor(Math.random() * 9000) + 1000}`;
}

export function generateInvoiceNumber(): string {
  return `INV-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
}

export function getInitials(name: string): string {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

export function getMembershipDaysLeft(endDate: string): number {
  return daysUntil(endDate);
}

export function getMembershipColor(daysLeft: number): string {
  if (daysLeft <= 0) return "bg-danger/10 text-danger";
  if (daysLeft <= 7) return "bg-danger/10 text-danger";
  if (daysLeft <= 30) return "bg-warning/10 text-warning";
  return "bg-success/10 text-success";
}

export function getMemberStatusColor(status: string): string {
  switch (status) {
    case "active": return "bg-success/10 text-success";
    case "expired": return "bg-danger/10 text-danger";
    case "frozen": return "bg-info/10 text-info";
    default: return "bg-white/10 text-text-muted";
  }
}

// ============================================
// MOCK DATA
// ============================================

const MOCK_MEMBERS: Member[] = [
  { id: "m1", full_name: "Arjun Patel", phone: "+91 98765 43210", email: "arjun@email.com", gender: "male", date_of_birth: "1995-03-15", address: "Dombivli East", emergency_contact: "+91 98765 00001", photo_url: null, health_notes: "No issues", medical_conditions: null, fitness_goals: "Muscle gain, increase strength", blood_group: "B+", weight_kg: 78, height_cm: 175, assigned_trainer_id: "t1", status: "active", joined_at: "2024-11-15T00:00:00Z", created_at: "2024-11-15T00:00:00Z", updated_at: "2024-11-15T00:00:00Z" },
  { id: "m2", full_name: "Meera Shah", phone: "+91 98765 43211", email: "meera@email.com", gender: "female", date_of_birth: "1998-07-22", address: "Dombivli West", emergency_contact: "+91 98765 00002", photo_url: null, health_notes: null, medical_conditions: null, fitness_goals: "Weight loss, toning", blood_group: "O+", weight_kg: 65, height_cm: 162, assigned_trainer_id: "t2", status: "active", joined_at: "2024-06-01T00:00:00Z", created_at: "2024-06-01T00:00:00Z", updated_at: "2024-06-01T00:00:00Z" },
  { id: "m3", full_name: "Karan Joshi", phone: "+91 98765 43212", email: "karan@email.com", gender: "male", date_of_birth: "2000-01-10", address: "Kalyan", emergency_contact: "+91 98765 00003", photo_url: null, health_notes: null, medical_conditions: "Asthma (mild)", fitness_goals: "General fitness", blood_group: "A+", weight_kg: 72, height_cm: 170, assigned_trainer_id: "t3", status: "active", joined_at: "2025-02-10T00:00:00Z", created_at: "2025-02-10T00:00:00Z", updated_at: "2025-02-10T00:00:00Z" },
  { id: "m4", full_name: "Priya Nair", phone: "+91 98765 43213", email: "priya@email.com", gender: "female", date_of_birth: "1997-11-05", address: "Dombivli East", emergency_contact: "+91 98765 00004", photo_url: null, health_notes: null, medical_conditions: null, fitness_goals: "Flexibility, endurance", blood_group: "AB+", weight_kg: 58, height_cm: 160, assigned_trainer_id: "t2", status: "active", joined_at: "2024-12-01T00:00:00Z", created_at: "2024-12-01T00:00:00Z", updated_at: "2024-12-01T00:00:00Z" },
  { id: "m5", full_name: "Rahul Desai", phone: "+91 98765 43214", email: "rahul@email.com", gender: "male", date_of_birth: "1993-05-18", address: "Thane", emergency_contact: "+91 98765 00005", photo_url: null, health_notes: null, medical_conditions: null, fitness_goals: "Bodybuilding competition prep", blood_group: "B+", weight_kg: 85, height_cm: 180, assigned_trainer_id: "t1", status: "active", joined_at: "2024-08-20T00:00:00Z", created_at: "2024-08-20T00:00:00Z", updated_at: "2024-08-20T00:00:00Z" },
  { id: "m6", full_name: "Sneha Patil", phone: "+91 98765 43215", email: "sneha@email.com", gender: "female", date_of_birth: "1999-09-30", address: "Dombivli East", emergency_contact: "+91 98765 00006", photo_url: null, health_notes: "Mild knee issue", medical_conditions: "Knee ligament - avoid heavy squats", fitness_goals: "Rehab and strength", blood_group: "O-", weight_kg: 60, height_cm: 158, assigned_trainer_id: "t2", status: "frozen", joined_at: "2024-09-10T00:00:00Z", created_at: "2024-09-10T00:00:00Z", updated_at: "2024-09-10T00:00:00Z" },
  { id: "m7", full_name: "Amit Singh", phone: "+91 98765 43216", email: "amit@email.com", gender: "male", date_of_birth: "1996-04-12", address: "Kalyan", emergency_contact: "+91 98765 00007", photo_url: null, health_notes: null, medical_conditions: null, fitness_goals: "Fat loss", blood_group: "A-", weight_kg: 92, height_cm: 172, assigned_trainer_id: "t3", status: "expired", joined_at: "2024-10-01T00:00:00Z", created_at: "2024-10-01T00:00:00Z", updated_at: "2024-10-01T00:00:00Z" },
  { id: "m8", full_name: "Pooja Rao", phone: "+91 98765 43217", email: "pooja@email.com", gender: "female", date_of_birth: "1994-12-25", address: "Dombivli West", emergency_contact: "+91 98765 00008", photo_url: null, health_notes: null, medical_conditions: null, fitness_goals: "Strength training", blood_group: "B+", weight_kg: 55, height_cm: 165, assigned_trainer_id: "t2", status: "active", joined_at: "2024-07-15T00:00:00Z", created_at: "2024-07-15T00:00:00Z", updated_at: "2024-07-15T00:00:00Z" },
  { id: "m9", full_name: "Vikash Kumar", phone: "+91 98765 43218", email: "vikash@email.com", gender: "male", date_of_birth: "1992-08-08", address: "Dombivli East", emergency_contact: "+91 98765 00009", photo_url: null, health_notes: null, medical_conditions: "Lower back pain history", fitness_goals: "Core strength, pain management", blood_group: "O+", weight_kg: 80, height_cm: 178, assigned_trainer_id: "t1", status: "active", joined_at: "2025-01-05T00:00:00Z", created_at: "2025-01-05T00:00:00Z", updated_at: "2025-01-05T00:00:00Z" },
  { id: "m10", full_name: "Neha Gupta", phone: "+91 98765 43219", email: "neha@email.com", gender: "female", date_of_birth: "2001-02-14", address: "Kalyan West", emergency_contact: "+91 98765 00010", photo_url: null, health_notes: null, medical_conditions: null, fitness_goals: "CrossFit, functional training", blood_group: "AB+", weight_kg: 57, height_cm: 163, assigned_trainer_id: "t3", status: "active", joined_at: "2025-03-20T00:00:00Z", created_at: "2025-03-20T00:00:00Z", updated_at: "2025-03-20T00:00:00Z" },
];

const MOCK_PLANS: MembershipPlan[] = [
  { id: "p1", name: "Starter", description: "3-month basic membership", duration_days: 90, price: 5000, features: ["Full gym access", "Locker facility", "Basic workout plan", "Group sessions"], is_active: true, sort_order: 1, created_at: "" },
  { id: "p2", name: "Warrior", description: "6-month popular membership", duration_days: 180, price: 7000, features: ["Full gym access", "Locker facility", "Customized workout plan", "Diet consultation", "Group sessions", "Body composition analysis"], is_active: true, sort_order: 2, created_at: "" },
  { id: "p3", name: "Spartan Elite", description: "12-month premium membership", duration_days: 365, price: 8900, features: ["Full gym access", "Premium locker", "Personal workout plan", "Monthly diet planning", "All group sessions", "Body composition tracking", "Priority trainer access", "Guest passes (2/month)"], is_active: true, sort_order: 3, created_at: "" },
];

const MOCK_TRAINERS: Trainer[] = [
  { id: "t1", user_id: null, full_name: "Coach Vikram", phone: "+91 99999 11111", specialization: "Strength & Conditioning", certifications: ["K11 Certified", "CrossFit L1"], bio: "Specialist in powerlifting and functional strength.", photo_url: null, salary: 35000, is_active: true, schedule: [{ day: "Mon-Sat", start_time: "6:00 AM", end_time: "12:00 PM" }], created_at: "" },
  { id: "t2", user_id: null, full_name: "Coach Priya", phone: "+91 99999 22222", specialization: "Weight Loss & Toning", certifications: ["K11 Certified", "ACE CPT"], bio: "Expert in fat loss programming and body recomposition.", photo_url: null, salary: 30000, is_active: true, schedule: [{ day: "Mon-Sat", start_time: "4:00 PM", end_time: "10:00 PM" }], created_at: "" },
  { id: "t3", user_id: null, full_name: "Coach Rohit", phone: "+91 99999 33333", specialization: "CrossFit & HIIT", certifications: ["K11 Certified", "CrossFit L2"], bio: "High-intensity training specialist.", photo_url: null, salary: 32000, is_active: true, schedule: [{ day: "Mon-Sat", start_time: "6:00 AM", end_time: "10:00 PM" }], created_at: "" },
];

const MOCK_MEMBERSHIPS: Membership[] = [
  { id: "ms1", member_id: "m1", plan_id: "p2", start_date: "2025-02-01", end_date: "2025-08-01", status: "active", amount_paid: 7000, discount: 0, notes: null, created_at: "" },
  { id: "ms2", member_id: "m2", plan_id: "p3", start_date: "2025-01-01", end_date: "2025-12-31", status: "active", amount_paid: 8900, discount: 0, notes: null, created_at: "" },
  { id: "ms3", member_id: "m3", plan_id: "p1", start_date: "2025-04-01", end_date: "2025-06-30", status: "active", amount_paid: 5000, discount: 0, notes: null, created_at: "" },
  { id: "ms4", member_id: "m4", plan_id: "p2", start_date: "2025-03-01", end_date: "2025-08-31", status: "active", amount_paid: 7000, discount: 0, notes: null, created_at: "" },
  { id: "ms5", member_id: "m5", plan_id: "p3", start_date: "2025-01-15", end_date: "2026-01-14", status: "active", amount_paid: 8900, discount: 0, notes: null, created_at: "" },
  { id: "ms6", member_id: "m7", plan_id: "p1", start_date: "2025-01-01", end_date: "2025-03-31", status: "expired", amount_paid: 5000, discount: 0, notes: null, created_at: "" },
  { id: "ms7", member_id: "m9", plan_id: "p2", start_date: "2025-04-01", end_date: "2025-05-15", status: "active", amount_paid: 7000, discount: 0, notes: null, created_at: "" },
  { id: "ms8", member_id: "m10", plan_id: "p1", start_date: "2025-05-01", end_date: "2025-05-20", status: "active", amount_paid: 5000, discount: 0, notes: null, created_at: "" },
];

const MOCK_PAYMENTS: Payment[] = [
  { id: "pay1", member_id: "m1", membership_id: "ms1", amount: 7000, payment_method: "upi", transaction_id: "UPI123", payment_date: "2025-05-10", receipt_number: "SPT-2025-0147", status: "completed", notes: null, collected_by: null, created_at: "" },
  { id: "pay2", member_id: "m2", membership_id: "ms2", amount: 8900, payment_method: "card", transaction_id: "CARD456", payment_date: "2025-05-09", receipt_number: "SPT-2025-0146", status: "completed", notes: null, collected_by: null, created_at: "" },
  { id: "pay3", member_id: "m3", membership_id: "ms3", amount: 5000, payment_method: "cash", transaction_id: null, payment_date: "2025-05-08", receipt_number: "SPT-2025-0145", status: "completed", notes: null, collected_by: null, created_at: "" },
  { id: "pay4", member_id: "m4", membership_id: "ms4", amount: 7000, payment_method: "upi", transaction_id: "UPI789", payment_date: "2025-05-07", receipt_number: "SPT-2025-0144", status: "completed", notes: null, collected_by: null, created_at: "" },
  { id: "pay5", member_id: "m5", membership_id: "ms5", amount: 8900, payment_method: "bank_transfer", transaction_id: "NEFT001", payment_date: "2025-05-06", receipt_number: "SPT-2025-0143", status: "completed", notes: null, collected_by: null, created_at: "" },
  { id: "pay6", member_id: "m6", membership_id: null, amount: 7000, payment_method: "upi", transaction_id: null, payment_date: "2025-05-05", receipt_number: "SPT-2025-0142", status: "pending", notes: "Awaiting confirmation", collected_by: null, created_at: "" },
];

const MOCK_INVOICES: Invoice[] = [
  { id: "inv1", member_id: "m7", invoice_number: "INV-2025-0051", amount: 5000, due_date: "2025-04-15", status: "overdue", items: [{ description: "Starter Plan Renewal", quantity: 1, unit_price: 5000, total: 5000 }], payment_id: null, notes: "Membership expired", created_at: "2025-04-01", member: MOCK_MEMBERS[6] },
  { id: "inv2", member_id: "m9", invoice_number: "INV-2025-0052", amount: 7000, due_date: "2025-05-15", status: "unpaid", items: [{ description: "Warrior Plan Renewal", quantity: 1, unit_price: 7000, total: 7000 }], payment_id: null, notes: null, created_at: "2025-05-01", member: MOCK_MEMBERS[8] },
  { id: "inv3", member_id: "m1", invoice_number: "INV-2025-0050", amount: 7000, due_date: "2025-05-10", status: "paid", items: [{ description: "Warrior Plan", quantity: 1, unit_price: 7000, total: 7000 }], payment_id: "pay1", notes: null, created_at: "2025-05-01", member: MOCK_MEMBERS[0] },
];

const MOCK_REMINDERS: Reminder[] = [
  { id: "r1", member_id: "m7", type: "expiry", channel: "whatsapp", message: "Hi Amit, your membership expired. Renew now!", status: "sent", scheduled_for: "2025-04-01", sent_at: "2025-04-01T10:00:00Z", created_at: "", member: MOCK_MEMBERS[6] },
  { id: "r2", member_id: "m9", type: "payment", channel: "whatsapp", message: "Hi Vikash, payment of ₹7,000 due on May 15.", status: "pending", scheduled_for: "2025-05-13", sent_at: null, created_at: "", member: MOCK_MEMBERS[8] },
  { id: "r3", member_id: "m10", type: "expiry", channel: "whatsapp", message: "Hi Neha, your plan expires in 9 days.", status: "pending", scheduled_for: "2025-05-11", sent_at: null, created_at: "", member: MOCK_MEMBERS[9] },
  { id: "r4", member_id: "m3", type: "expiry", channel: "sms", message: "Karan, your Starter plan expires Jun 30.", status: "sent", scheduled_for: "2025-06-23", sent_at: "2025-06-23T08:00:00Z", created_at: "", member: MOCK_MEMBERS[2] },
  { id: "r5", member_id: "m1", type: "birthday", channel: "whatsapp", message: "Happy Birthday Arjun! 🎂 Enjoy a free PT session!", status: "failed", scheduled_for: "2025-03-15", sent_at: null, created_at: "", member: MOCK_MEMBERS[0] },
];

// ============================================
// DATA ACCESS FUNCTIONS
// ============================================

export async function getMembers(): Promise<Member[]> {
  return MOCK_MEMBERS;
}

export async function getMemberById(id: string): Promise<Member | null> {
  return MOCK_MEMBERS.find((m) => m.id === id) || null;
}

export async function createMember(member: Omit<Member, "id" | "created_at" | "updated_at" | "joined_at">): Promise<Member> {
  const newMember: Member = { ...member, id: `m${Date.now()}`, joined_at: new Date().toISOString(), created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
  MOCK_MEMBERS.unshift(newMember);
  return newMember;
}

export async function updateMember(id: string, updates: Partial<Member>): Promise<Member | null> {
  const idx = MOCK_MEMBERS.findIndex((m) => m.id === id);
  if (idx === -1) return null;
  MOCK_MEMBERS[idx] = { ...MOCK_MEMBERS[idx], ...updates, updated_at: new Date().toISOString() };
  return MOCK_MEMBERS[idx];
}

export async function deleteMember(id: string): Promise<boolean> {
  const idx = MOCK_MEMBERS.findIndex((m) => m.id === id);
  if (idx === -1) return false;
  MOCK_MEMBERS.splice(idx, 1);
  return true;
}

export async function getPlans(): Promise<MembershipPlan[]> {
  return MOCK_PLANS;
}

export async function getTrainers(): Promise<Trainer[]> {
  return MOCK_TRAINERS;
}

export async function getMemberships(): Promise<(Membership & { member?: Member; plan?: MembershipPlan })[]> {
  return MOCK_MEMBERSHIPS.map((ms) => ({
    ...ms,
    member: MOCK_MEMBERS.find((m) => m.id === ms.member_id),
    plan: MOCK_PLANS.find((p) => p.id === ms.plan_id),
  }));
}

export async function getMemberMembership(memberId: string): Promise<(Membership & { plan?: MembershipPlan }) | null> {
  const ms = MOCK_MEMBERSHIPS.filter((ms) => ms.member_id === memberId).sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime())[0];
  if (!ms) return null;
  return { ...ms, plan: MOCK_PLANS.find((p) => p.id === ms.plan_id) };
}

export async function getPayments(): Promise<(Payment & { member?: Member })[]> {
  return MOCK_PAYMENTS.map((p) => ({ ...p, member: MOCK_MEMBERS.find((m) => m.id === p.member_id) }));
}

export async function createPayment(payment: Omit<Payment, "id" | "created_at" | "receipt_number">): Promise<Payment> {
  const newPayment: Payment = { ...payment, id: `pay${Date.now()}`, receipt_number: generateReceiptNumber(), created_at: new Date().toISOString() };
  MOCK_PAYMENTS.unshift(newPayment);
  return newPayment;
}

export async function getInvoices(): Promise<Invoice[]> {
  return MOCK_INVOICES;
}

export async function getReminders(): Promise<Reminder[]> {
  return MOCK_REMINDERS;
}

export async function getTrainerMembers(trainerId: string): Promise<Member[]> {
  return MOCK_MEMBERS.filter((m) => m.assigned_trainer_id === trainerId);
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const active = MOCK_MEMBERS.filter((m) => m.status === "active").length;
  const expiring = MOCK_MEMBERSHIPS.filter((ms) => { const d = daysUntil(ms.end_date); return d > 0 && d <= 7 && ms.status === "active"; }).length;
  return {
    totalMembers: MOCK_MEMBERS.length,
    activeMembers: active,
    revenueThisMonth: 285000,
    revenueLastMonth: 261000,
    expiringIn7Days: expiring || 3,
    todayAttendance: 67,
    pendingPayments: MOCK_PAYMENTS.filter((p) => p.status === "pending").length,
    newMembersThisMonth: 23,
    overdueInvoices: MOCK_INVOICES.filter((i) => i.status === "overdue").length,
    monthlyGrowthRate: 9.2,
  };
}

export async function getRevenueData(): Promise<RevenueDataPoint[]> {
  return [
    { date: "Jan", revenue: 245000 }, { date: "Feb", revenue: 258000 },
    { date: "Mar", revenue: 272000 }, { date: "Apr", revenue: 261000 },
    { date: "May", revenue: 285000 }, { date: "Jun", revenue: 290000 },
  ];
}

export async function getAttendanceData(): Promise<AttendanceDataPoint[]> {
  return [
    { date: "Mon", count: 78 }, { date: "Tue", count: 85 }, { date: "Wed", count: 72 },
    { date: "Thu", count: 90 }, { date: "Fri", count: 82 }, { date: "Sat", count: 95 },
    { date: "Sun", count: 45 },
  ];
}

export async function getMemberGrowthData(): Promise<MemberGrowthPoint[]> {
  return [
    { month: "Jan", newMembers: 18, totalMembers: 420, churned: 5 },
    { month: "Feb", newMembers: 22, totalMembers: 437, churned: 8 },
    { month: "Mar", newMembers: 25, totalMembers: 454, churned: 6 },
    { month: "Apr", newMembers: 20, totalMembers: 468, churned: 10 },
    { month: "May", newMembers: 23, totalMembers: 481, churned: 7 },
  ];
}

export async function getPlanDistribution(): Promise<PlanDistribution[]> {
  return [
    { name: "Starter", count: 145, percentage: 30, color: "#3B82F6" },
    { name: "Warrior", count: 210, percentage: 44, color: "#D4A853" },
    { name: "Spartan Elite", count: 126, percentage: 26, color: "#22C55E" },
  ];
}
