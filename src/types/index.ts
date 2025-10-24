export interface Employee {
  id: string;
  name: string;
  email: string;
  employerId: string;
  employerName: string;
  hourlyRate: number;
  payPeriod: 'weekly' | 'bi-weekly' | 'semi-monthly' | 'monthly';
  nextPayday: string;
  hoursWorkedThisPeriod: number;
  totalHoursInPeriod: number;
  availableBalance: number;
  totalEarned: number;
  lifetimeAdvances: number;
  memberSince: string;
  avatar?: string;
}

export interface Transaction {
  id: string;
  employeeId: string;
  amount: number;
  fee: number;
  status: 'pending' | 'completed' | 'cancelled' | 'failed';
  payoutMethod: 'ach' | 'instant';
  requestedAt: string;
  completedAt?: string;
  estimatedArrival?: string;
}

export interface Employer {
  id: string;
  companyName: string;
  industry: string;
  totalEmployees: number;
  activeEWAUsers: number;
  participationRate: number;
  totalAdvancesThisMonth: number;
  averageAdvance: number;
  employeeSatisfactionScore: number;
  logo?: string;
}

export interface AdvanceRequest {
  amount: number;
  payoutMethod: 'ach' | 'instant';
  fee: number;
  estimatedArrival: string;
}

export interface WorkDay {
  date: string;
  hoursWorked: number;
  earnings: number;
  status: 'completed' | 'current' | 'future';
}

export interface Testimonial {
  id: string;
  employeeName: string;
  role: string;
  quote: string;
  rating: number;
  avatar?: string;
}

export interface FinancialTip {
  id: string;
  category: 'saving' | 'budgeting' | 'debt' | 'planning';
  title: string;
  description: string;
  icon: string;
}

export interface ParticipationData {
  month: string;
  users: number;
  participation: number;
}

export interface VolumeData {
  month: string;
  amount: number;
  count: number;
}

export interface DistributionData {
  range: string;
  value: number;
  count: number;
}

export type Role = 'employee' | 'employer' | 'guest';
