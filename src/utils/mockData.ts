import type {
  Employee,
  Transaction,
  Employer,
  WorkDay,
  Testimonial,
  FinancialTip,
  ParticipationData,
  VolumeData,
  DistributionData,
} from '../types';

// Helper Functions
export function calculateFee(amount: number, payoutMethod: 'ach' | 'instant'): number {
  if (payoutMethod === 'ach') return 0;
  if (amount <= 100) return 1.99;
  if (amount <= 250) return 2.99;
  return 3.99;
}

export function calculateAvailableBalance(
  hoursWorked: number,
  hourlyRate: number,
  advancedAmount: number = 0
): number {
  const totalEarned = hoursWorked * hourlyRate;
  const maxAvailable = totalEarned * 0.8; // 80% available
  const available = maxAvailable - advancedAmount;
  return Math.max(0, Math.round(available * 100) / 100);
}

export function generateEstimatedArrival(payoutMethod: 'ach' | 'instant'): string {
  const now = new Date();
  if (payoutMethod === 'instant') {
    now.setMinutes(now.getMinutes() + 30);
  } else {
    now.setDate(now.getDate() + 2);
  }
  return now.toISOString();
}

// Mock Employees
export const mockEmployees: Employee[] = [
  {
    id: 'emp-001',
    name: 'Sarah Johnson',
    email: 'sarah.j@techcorp.com',
    employerId: 'emp-techcorp',
    employerName: 'TechCorp Inc.',
    hourlyRate: 25,
    payPeriod: 'bi-weekly',
    nextPayday: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    hoursWorkedThisPeriod: 64,
    totalHoursInPeriod: 80,
    availableBalance: 800,
    totalEarned: 1600,
    lifetimeAdvances: 5400,
    memberSince: '2024-06-15',
  },
  {
    id: 'emp-002',
    name: 'Marcus Williams',
    email: 'marcus.w@techcorp.com',
    employerId: 'emp-techcorp',
    employerName: 'TechCorp Inc.',
    hourlyRate: 22,
    payPeriod: 'bi-weekly',
    nextPayday: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    hoursWorkedThisPeriod: 72,
    totalHoursInPeriod: 80,
    availableBalance: 950,
    totalEarned: 1584,
    lifetimeAdvances: 3200,
    memberSince: '2024-08-20',
  },
  {
    id: 'emp-003',
    name: 'Jennifer Lopez',
    email: 'jennifer.l@techcorp.com',
    employerId: 'emp-techcorp',
    employerName: 'TechCorp Inc.',
    hourlyRate: 28,
    payPeriod: 'bi-weekly',
    nextPayday: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    hoursWorkedThisPeriod: 68,
    totalHoursInPeriod: 80,
    availableBalance: 1200,
    totalEarned: 1904,
    lifetimeAdvances: 7200,
    memberSince: '2024-03-10',
  },
];

// Mock Transactions
export const mockTransactions: Transaction[] = [
  {
    id: 'txn-001',
    employeeId: 'emp-001',
    amount: 150,
    fee: 0,
    status: 'completed',
    payoutMethod: 'ach',
    requestedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    estimatedArrival: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'txn-002',
    employeeId: 'emp-001',
    amount: 200,
    fee: 2.99,
    status: 'completed',
    payoutMethod: 'instant',
    requestedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    estimatedArrival: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'txn-003',
    employeeId: 'emp-001',
    amount: 300,
    fee: 0,
    status: 'completed',
    payoutMethod: 'ach',
    requestedAt: new Date(Date.now() - 17 * 24 * 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    estimatedArrival: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'txn-004',
    employeeId: 'emp-001',
    amount: 250,
    fee: 2.99,
    status: 'completed',
    payoutMethod: 'instant',
    requestedAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    estimatedArrival: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'txn-005',
    employeeId: 'emp-001',
    amount: 175,
    fee: 0,
    status: 'completed',
    payoutMethod: 'ach',
    requestedAt: new Date(Date.now() - 32 * 24 * 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    estimatedArrival: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Mock Employer Data
export const mockEmployer: Employer = {
  id: 'emp-techcorp',
  companyName: 'TechCorp Inc.',
  industry: 'Technology',
  totalEmployees: 250,
  activeEWAUsers: 187,
  participationRate: 74.8,
  totalAdvancesThisMonth: 45000,
  averageAdvance: 240,
  employeeSatisfactionScore: 4.6,
};

// Mock Work Days
export function generateWorkDays(startDate: Date, endDate: Date, hoursWorked: number): WorkDay[] {
  const days: WorkDay[] = [];
  const currentDate = new Date(startDate);
  const today = new Date();
  let remainingHours = hoursWorked;

  while (currentDate <= endDate) {
    const dayOfWeek = currentDate.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    let status: 'completed' | 'current' | 'future' = 'future';
    let hours = 0;

    if (currentDate < today) {
      status = 'completed';
      hours = isWeekend ? 0 : Math.min(8, remainingHours);
      remainingHours -= hours;
    } else if (currentDate.toDateString() === today.toDateString()) {
      status = 'current';
      hours = Math.min(8, remainingHours);
    }

    days.push({
      date: currentDate.toISOString(),
      hoursWorked: hours,
      earnings: hours * 25, // Assuming $25/hr
      status,
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return days;
}

// Mock Testimonials
export const mockTestimonials: Testimonial[] = [
  {
    id: 'test-001',
    employeeName: 'Sarah J.',
    role: 'Customer Service Rep',
    quote:
      'Having access to my earned wages has been a lifesaver. No more payday loans or overdraft fees!',
    rating: 5,
  },
  {
    id: 'test-002',
    employeeName: 'Marcus W.',
    role: 'Warehouse Associate',
    quote: 'The instant transfer is amazing. When my car broke down, I had the money in 30 minutes.',
    rating: 5,
  },
  {
    id: 'test-003',
    employeeName: 'Jennifer L.',
    role: 'Team Lead',
    quote:
      'Best benefit my company has added. Makes budgeting so much easier knowing I can access my pay anytime.',
    rating: 5,
  },
];

// Mock Financial Tips
export const mockFinancialTips: FinancialTip[] = [
  {
    id: 'tip-001',
    category: 'saving',
    title: 'Build an Emergency Fund',
    description:
      "Try to save just $10 from each paycheck. In 6 months, you'll have $130 for unexpected expenses!",
    icon: 'piggy-bank',
  },
  {
    id: 'tip-002',
    category: 'budgeting',
    title: 'Track Your Spending',
    description: 'Understanding where your money goes is the first step to better financial health.',
    icon: 'chart-line',
  },
  {
    id: 'tip-003',
    category: 'debt',
    title: 'Avoid High-Interest Debt',
    description: 'Payday loans can charge 400% APR. Using EWA saves you from these predatory fees.',
    icon: 'shield-check',
  },
];

// Mock Participation Data
export const mockParticipationData: ParticipationData[] = [
  { month: 'May', users: 85, participation: 34 },
  { month: 'Jun', users: 102, participation: 40.8 },
  { month: 'Jul', users: 128, participation: 51.2 },
  { month: 'Aug', users: 149, participation: 59.6 },
  { month: 'Sep', users: 171, participation: 68.4 },
  { month: 'Oct', users: 187, participation: 74.8 },
];

// Mock Volume Data
export const mockVolumeData: VolumeData[] = [
  { month: 'May', amount: 28000, count: 120 },
  { month: 'Jun', amount: 32000, count: 138 },
  { month: 'Jul', amount: 36500, count: 152 },
  { month: 'Aug', amount: 39000, count: 161 },
  { month: 'Sep', amount: 42000, count: 169 },
  { month: 'Oct', amount: 45000, count: 177 },
];

// Mock Distribution Data
export const mockDistributionData: DistributionData[] = [
  { range: '$0-100', value: 30, count: 45 },
  { range: '$100-250', value: 45, count: 68 },
  { range: '$250-500', value: 20, count: 30 },
  { range: '$500+', value: 5, count: 9 },
];

// localStorage utilities
export const STORAGE_KEYS = {
  EMPLOYEE_PROFILE: 'ewa_employee_profile',
  TRANSACTIONS: 'ewa_transactions',
  ROLE: 'ewa_current_role',
} as const;

export function loadEmployeeProfile(): Employee | null {
  const stored = localStorage.getItem(STORAGE_KEYS.EMPLOYEE_PROFILE);
  if (!stored) return null;
  return JSON.parse(stored);
}

export function saveEmployeeProfile(profile: Employee): void {
  localStorage.setItem(STORAGE_KEYS.EMPLOYEE_PROFILE, JSON.stringify(profile));
}

export function loadTransactions(): Transaction[] {
  const stored = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
  if (!stored) return [];
  return JSON.parse(stored);
}

export function saveTransactions(transactions: Transaction[]): void {
  localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
}

export function addTransaction(transaction: Transaction): void {
  const transactions = loadTransactions();
  transactions.unshift(transaction);
  saveTransactions(transactions);
}

export function resetDemoData(): void {
  localStorage.clear();
  window.location.reload();
}

// Initialize demo data
export function initializeDemoData(): void {
  if (!loadEmployeeProfile()) {
    saveEmployeeProfile(mockEmployees[0]);
  }
  if (loadTransactions().length === 0) {
    saveTransactions(mockTransactions);
  }
}
