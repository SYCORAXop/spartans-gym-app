export type UserRole = "owner" | "admin" | "trainer" | "receptionist";
export type MemberStatus = "active" | "inactive" | "frozen" | "expired";
export type MembershipStatus = "active" | "expired" | "frozen" | "cancelled";
export type PaymentMethod = "cash" | "upi" | "card" | "bank_transfer";
export type PaymentStatus = "completed" | "pending" | "failed" | "refunded";
export type ReminderType = "expiry" | "payment" | "birthday" | "custom";
export type ReminderChannel = "whatsapp" | "sms" | "email";
export type ReminderStatus = "pending" | "sent" | "failed";
export type AttendanceMethod = "manual" | "qr" | "biometric";
export type Gender = "male" | "female" | "other";
export type InvoiceStatus = "paid" | "unpaid" | "overdue" | "partial";

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  phone: string | null;
  avatar_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Member {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  gender: Gender;
  date_of_birth: string | null;
  address: string | null;
  emergency_contact: string | null;
  photo_url: string | null;
  health_notes: string | null;
  medical_conditions: string | null;
  fitness_goals: string | null;
  blood_group: string | null;
  weight_kg: number | null;
  height_cm: number | null;
  assigned_trainer_id: string | null;
  status: MemberStatus;
  joined_at: string;
  created_at: string;
  updated_at: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  description: string | null;
  duration_days: number;
  price: number;
  features: string[];
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface Membership {
  id: string;
  member_id: string;
  plan_id: string;
  start_date: string;
  end_date: string;
  status: MembershipStatus;
  amount_paid: number;
  discount: number;
  notes: string | null;
  created_at: string;
  // Joined
  member?: Member;
  plan?: MembershipPlan;
}

export interface Payment {
  id: string;
  member_id: string;
  membership_id: string | null;
  amount: number;
  payment_method: PaymentMethod;
  transaction_id: string | null;
  payment_date: string;
  receipt_number: string;
  status: PaymentStatus;
  notes: string | null;
  collected_by: string | null;
  created_at: string;
  // Joined
  member?: Member;
}

export interface Invoice {
  id: string;
  member_id: string;
  invoice_number: string;
  amount: number;
  due_date: string;
  status: InvoiceStatus;
  items: InvoiceItem[];
  payment_id: string | null;
  notes: string | null;
  created_at: string;
  member?: Member;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unit_price: number;
  total: number;
}

export interface Attendance {
  id: string;
  member_id: string;
  date: string;
  check_in: string;
  check_out: string | null;
  method: AttendanceMethod;
  marked_by: string | null;
  created_at: string;
  // Joined
  member?: Member;
}

export interface Trainer {
  id: string;
  user_id: string | null;
  full_name: string;
  phone: string;
  specialization: string | null;
  certifications: string[];
  bio: string | null;
  photo_url: string | null;
  salary: number | null;
  is_active: boolean;
  schedule: TrainerSchedule[];
  created_at: string;
}

export interface TrainerSchedule {
  day: string;
  start_time: string;
  end_time: string;
}

export interface Reminder {
  id: string;
  member_id: string;
  type: ReminderType;
  channel: ReminderChannel;
  message: string;
  status: ReminderStatus;
  scheduled_for: string;
  sent_at: string | null;
  created_at: string;
  member?: Member;
}

export interface DashboardStats {
  totalMembers: number;
  activeMembers: number;
  revenueThisMonth: number;
  revenueLastMonth: number;
  expiringIn7Days: number;
  todayAttendance: number;
  pendingPayments: number;
  newMembersThisMonth: number;
  overdueInvoices: number;
  monthlyGrowthRate: number;
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
}

export interface AttendanceDataPoint {
  date: string;
  count: number;
}

export interface MemberGrowthPoint {
  month: string;
  newMembers: number;
  totalMembers: number;
  churned: number;
}

export interface PlanDistribution {
  name: string;
  count: number;
  percentage: number;
  color: string;
}

export interface AttendanceHeatmapPoint {
  hour: number;
  day: string;
  count: number;
}
