// User and Authentication Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

// Staff Types
export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: 'Active' | 'Inactive';
  avatar?: string;
}

// Leave Types
export interface LeaveRequest {
  id: string;
  employeeName: string;
  type: 'Annual Leave' | 'Sick Leave' | 'Maternity' | 'Paternity' | 'Compassionate';
  startDate: string;
  endDate: string;
  days: number;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface LeaveBalance {
  type: string;
  used: number;
  total: number;
  icon: string;
  color: 'primary' | 'success' | 'warning';
}

// Timesheet Types
export interface TimesheetEntry {
  id: string;
  projectCode: string;
  projectName: string;
  task: string;
  hours: number[];
}

// Project Types
export interface Project {
  id: string;
  code: string;
  name: string;
  funder: string;
  status: 'Active' | 'Completed' | 'On Hold';
  progress: number;
  budgetUsed: number;
  budgetTotal: number;
  startDate: string;
  endDate: string;
  icon: string;
}

export interface ProjectActivity {
  id: string;
  name: string;
  deadline: string;
  status: 'Ongoing' | 'Completed' | 'Not Started';
  evidenceCount: number;
  evidenceRequired: number;
}

// Report Types
export interface Report {
  id: string;
  title: string;
  projectRef: string;
  submittedBy: string;
  submittedByInitials: string;
  date: string;
  status: 'Pending Review' | 'In Review' | 'Approved' | 'Rejected';
  type: 'pdf' | 'excel' | 'document';
}

// Beneficiary Types
export interface Beneficiary {
  id: string;
  name: string;
  location: string;
  project: string;
  phone: string;
}

// Chat Types
export interface ChatGroup {
  id: string;
  name: string;
  initial: string;
  color: string;
  lastMessage: string;
  lastMessageBy: string;
  lastMessageTime: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  senderAvatar: string;
  content: string;
  time: string;
  isOwn: boolean;
}

// Policy Types
export interface Policy {
  id: string;
  title: string;
  description: string;
  icon: string;
  signed: boolean;
}

// KPI Types
export interface KPI {
  id: string;
  name: string;
  current: number;
  target: number;
  color: string;
}

// Finance Types
export interface PayrollEntry {
  id: string;
  employeeName: string;
  basicPay: number;
  allowances: number;
  paye: number;
  nssf: number;
  netPay: number;
  status: 'Calculated' | 'Approved' | 'Paid';
}

// Navigation Types
export type ViewId = 
  | 'dashboard' 
  | 'staff' 
  | 'leave' 
  | 'timesheet' 
  | 'policies' 
  | 'chat' 
  | 'approvals'
  | 'projects' 
  | 'beneficiaries' 
  | 'finance' 
  | 'monitoring';

export interface NavItem {
  id: ViewId;
  label: string;
  icon: string;
  section?: string;
}

