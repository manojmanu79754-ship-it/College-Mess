export type ScreenRoute =
  | 'splash'
  | 'login'
  | 'register'
  | 'home'
  | 'menu'
  | 'booking'
  | 'payment'
  | 'attendance'
  | 'notifications'
  | 'profile'
  | 'feedback'
  | 'complaint';

export type MealCategory = 'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner';

export type MenuFilter = 'all' | 'breakfast' | 'lunch' | 'snacks' | 'dinner';

export interface StudentProfile {
  name: string;
  usn: string;
  email: string;
  phone: string;
  department: string;
  hostelBlock: string;
}

export interface MenuItem {
  id: string;
  category: MealCategory;
  name: string;
  shortName: string;
  shortDesc: string;
  fullDesc: string;
  timeRange: string;
  statusLabel: string;
  statusTone: 'accent' | 'warning' | 'primary';
  dietTag: string;
  diningHall: string;
  imageUrl?: string;
  isFeaturedOnHome?: boolean;
  isSpecial?: boolean;
  popularOnMenu?: boolean;
}

export interface DateOption {
  id: string;
  dayShort: string;
  dayNum: number;
  label: string;
}

export interface MealBooking {
  id: string;
  token: string;
  category: MealCategory;
  mealName: string;
  dateLabel: string;
  timeRange: string;
  diningHall: string;
  status: 'Booked' | 'Consumed' | 'Cancelled';
}

export interface PaymentTransaction {
  id: string;
  title: string;
  dateLabel: string;
  method: string;
  txnId: string;
  amount: number;
  status: 'Paid';
}

export interface AttendanceRecord {
  id: string;
  mealLabel: string;
  dateTimeLabel: string;
  status: 'Present' | 'Missed';
}

export interface CalendarDay {
  day: number;
  status: 'present' | 'missed' | 'today' | 'upcoming';
  summary: string;
}

export interface NotificationItem {
  id: string;
  type: 'booking' | 'menu' | 'payment' | 'announcement';
  title: string;
  timeLabel: string;
  message: string;
  unread: boolean;
}

export interface ComplaintTicket {
  id: string;
  ticketCode: string;
  dateLabel: string;
  category: string;
  title: string;
  description: string;
  status: 'In Progress' | 'Resolved' | 'Open';
}

export interface FeedbackEntry {
  id: string;
  dateLabel: string;
  quality: number;
  taste: number;
  cleanliness: number;
  service: number;
  comments: string;
}
