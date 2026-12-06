import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_STUDENT,
  INITIAL_ATTENDANCE_RECORDS,
  INITIAL_BOOKINGS,
  INITIAL_COMPLAINTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAYMENTS,
  MENU_ITEMS,
} from '../data/initialData';
import type {
  AttendanceRecord,
  ComplaintTicket,
  FeedbackEntry,
  MealBooking,
  MealCategory,
  MenuFilter,
  NotificationItem,
  PaymentTransaction,
  ScreenRoute,
  StudentProfile,
} from '../types';

interface PersistedState {
  isAuthenticated: boolean;
  student: StudentProfile;
  messBalance: number;
  pendingDue: number;
  bookings: MealBooking[];
  payments: PaymentTransaction[];
  notifications: NotificationItem[];
  complaints: ComplaintTicket[];
  attendanceRecords: AttendanceRecord[];
  feedbackEntries: FeedbackEntry[];
  nextTokenNumber: number;
  nextTicketNumber: number;
}

interface MessContextValue extends PersistedState {
  currentRoute: ScreenRoute;
  previousRoute: ScreenRoute;
  menuFilter: MenuFilter;
  selectedBookingCategory: MealCategory;
  selectedBookingDate: string;
  navigate: (route: ScreenRoute, options?: { menuFilter?: MenuFilter; bookingCategory?: MealCategory }) => void;
  goBack: (fallback: ScreenRoute) => void;
  setMenuFilter: (filter: MenuFilter) => void;
  setSelectedBookingCategory: (category: MealCategory) => void;
  setSelectedBookingDate: (dateLabel: string) => void;
  login: (usn: string) => void;
  register: (profile: StudentProfile) => void;
  logout: () => void;
  updateStudent: (updates: Partial<StudentProfile>) => void;
  bookMeal: (dateLabel: string, category: MealCategory) => MealBooking;
  cancelBooking: (bookingId: string) => void;
  payPendingDues: () => PaymentTransaction;
  submitFeedback: (entry: Omit<FeedbackEntry, 'id' | 'dateLabel'>) => void;
  submitComplaint: (category: string, description: string) => ComplaintTicket;
  markAllNotificationsRead: () => void;
  unreadCount: number;
}

const STORAGE_KEY = 'campus_mess_app_state_v1';

const DEFAULT_PERSISTED_STATE: PersistedState = {
  isAuthenticated: false,
  student: DEFAULT_STUDENT,
  messBalance: 3250,
  pendingDue: 1200,
  bookings: INITIAL_BOOKINGS,
  payments: INITIAL_PAYMENTS,
  notifications: INITIAL_NOTIFICATIONS,
  complaints: INITIAL_COMPLAINTS,
  attendanceRecords: INITIAL_ATTENDANCE_RECORDS,
  feedbackEntries: [],
  nextTokenNumber: 408,
  nextTicketNumber: 214,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_PERSISTED_STATE,
      ...parsed,
      student: { ...DEFAULT_STUDENT, ...(parsed.student ?? {}) },
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

const MessContext = createContext<MessContextValue | null>(null);

export function MessProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [currentRoute, setCurrentRoute] = useState<ScreenRoute>(() =>
    state.isAuthenticated ? 'home' : 'splash'
  );
  const [previousRoute, setPreviousRoute] = useState<ScreenRoute>('home');
  const [menuFilter, setMenuFilter] = useState<MenuFilter>('all');
  const [selectedBookingCategory, setSelectedBookingCategory] = useState<MealCategory>('Lunch');
  const [selectedBookingDate, setSelectedBookingDate] = useState<string>('Sat, 6 Dec');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const navigate = (
    route: ScreenRoute,
    options?: { menuFilter?: MenuFilter; bookingCategory?: MealCategory }
  ) => {
    if (options?.menuFilter) {
      setMenuFilter(options.menuFilter);
    }
    if (options?.bookingCategory) {
      setSelectedBookingCategory(options.bookingCategory);
    }
    setPreviousRoute(currentRoute);
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = (fallback: ScreenRoute) => {
    const target =
      previousRoute && previousRoute !== currentRoute && previousRoute !== 'splash'
        ? previousRoute
        : fallback;
    setCurrentRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const login = (usn: string) => {
    const trimmed = usn.trim().toUpperCase();
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      student: {
        ...prev.student,
        usn: trimmed || prev.student.usn,
      },
    }));
    setCurrentRoute('home');
    window.scrollTo({ top: 0 });
  };

  const register = (profile: StudentProfile) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      student: profile,
    }));
    setCurrentRoute('home');
    window.scrollTo({ top: 0 });
  };

  const logout = () => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
    setCurrentRoute('login');
    window.scrollTo({ top: 0 });
  };

  const updateStudent = (updates: Partial<StudentProfile>) => {
    setState((prev) => ({
      ...prev,
      student: { ...prev.student, ...updates },
    }));
  };

  const bookMeal = (dateLabel: string, category: MealCategory): MealBooking => {
    const mealMap: Record<MealCategory, { title: string; time: string }> = {
      Breakfast: {
        title: MENU_ITEMS.find((m) => m.id === 'masala-dosa')?.name ?? 'Masala Dosa & Sambar',
        time: '7:30 AM – 9:30 AM',
      },
      Lunch: {
        title: MENU_ITEMS.find((m) => m.id === 'special-thali')?.name ?? 'Weekend Paneer Special Thali',
        time: '12:30 PM – 2:30 PM',
      },
      Snacks: {
        title: MENU_ITEMS.find((m) => m.id === 'samosa-chai')?.name ?? 'Samosa & Masala Chai',
        time: '4:30 PM – 5:45 PM',
      },
      Dinner: {
        title:
          MENU_ITEMS.find((m) => m.id === 'paneer-phulka')?.name ?? 'Paneer Butter Masala & Phulka',
        time: '7:30 PM – 9:30 PM',
      },
    };

    const chosen = mealMap[category];
    const token = `#CM-${state.nextTokenNumber}`;
    const newBooking: MealBooking = {
      id: `bk-${Date.now()}`,
      token,
      category,
      mealName: `${category} — ${chosen.title}`,
      dateLabel: dateLabel === 'Sat, 6 Dec' ? 'Today, 6 Dec' : dateLabel,
      timeRange: chosen.time,
      diningHall: 'Dining Hall A',
      status: 'Booked',
    };

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'booking',
      title: 'Meal Slot Reserved',
      timeLabel: 'Just now',
      message: `Your ${category} slot for ${chosen.title} (${token}) on ${dateLabel} is confirmed.`,
      unread: true,
    };

    setState((prev) => ({
      ...prev,
      nextTokenNumber: prev.nextTokenNumber + 1,
      bookings: [newBooking, ...prev.bookings],
      notifications: [newNotif, ...prev.notifications],
    }));

    return newBooking;
  };

  const cancelBooking = (bookingId: string) => {
    setState((prev) => {
      const target = prev.bookings.find((b) => b.id === bookingId);
      const updatedBookings = prev.bookings.map((b) =>
        b.id === bookingId ? { ...b, status: 'Cancelled' as const } : b
      );
      const notif: NotificationItem | null = target
        ? {
            id: `notif-${Date.now()}`,
            type: 'booking',
            title: 'Booking Cancelled',
            timeLabel: 'Just now',
            message: `${target.mealName} (${target.token}) for ${target.dateLabel} was cancelled.`,
            unread: true,
          }
        : null;

      return {
        ...prev,
        bookings: updatedBookings,
        notifications: notif ? [notif, ...prev.notifications] : prev.notifications,
      };
    });
  };

  const payPendingDues = (): PaymentTransaction => {
    const paidAmount = state.pendingDue || 1200;
    const newTxn: PaymentTransaction = {
      id: `pay-${Date.now()}`,
      title: 'January Mess Advance',
      dateLabel: '06 Dec 2026',
      method: 'UPI',
      txnId: '#TXN-9084',
      amount: paidAmount,
      status: 'Paid',
    };

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'payment',
      title: 'Payment Successful',
      timeLabel: 'Just now',
      message: `January Mess Advance of ₹${paidAmount.toLocaleString('en-IN')} paid. Receipt #TXN-9084 generated.`,
      unread: true,
    };

    setState((prev) => ({
      ...prev,
      pendingDue: 0,
      messBalance: prev.messBalance + paidAmount,
      payments: [newTxn, ...prev.payments],
      notifications: [newNotif, ...prev.notifications],
    }));

    return newTxn;
  };

  const submitFeedback = (entry: Omit<FeedbackEntry, 'id' | 'dateLabel'>) => {
    const newEntry: FeedbackEntry = {
      ...entry,
      id: `fb-${Date.now()}`,
      dateLabel: '06 Dec 2026',
    };
    setState((prev) => ({
      ...prev,
      feedbackEntries: [newEntry, ...prev.feedbackEntries],
    }));
  };

  const submitComplaint = (category: string, description: string): ComplaintTicket => {
    const ticketCode = `#CMP-${state.nextTicketNumber}`;
    const trimmed = description.trim();
    const titleSnippet =
      trimmed.length > 36 ? `${trimmed.slice(0, 36).trim()}...` : trimmed || `${category} Issue`;

    const ticket: ComplaintTicket = {
      id: `cmp-${Date.now()}`,
      ticketCode,
      dateLabel: '06 Dec 2026',
      category,
      title: `${category} — ${titleSnippet}`,
      description: trimmed,
      status: 'In Progress',
    };

    setState((prev) => ({
      ...prev,
      nextTicketNumber: prev.nextTicketNumber + 1,
      complaints: [ticket, ...prev.complaints],
    }));

    return ticket;
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  };

  const unreadCount = state.notifications.filter((n) => n.unread).length;

  return (
    <MessContext.Provider
      value={{
        ...state,
        currentRoute,
        previousRoute,
        menuFilter,
        selectedBookingCategory,
        selectedBookingDate,
        navigate,
        goBack,
        setMenuFilter,
        setSelectedBookingCategory,
        setSelectedBookingDate,
        login,
        register,
        logout,
        updateStudent,
        bookMeal,
        cancelBooking,
        payPendingDues,
        submitFeedback,
        submitComplaint,
        markAllNotificationsRead,
        unreadCount,
      }}
    >
      {children}
    </MessContext.Provider>
  );
}

export function useMess() {
  const ctx = useContext(MessContext);
  if (!ctx) {
    throw new Error('useMess must be used within a MessProvider');
  }
  return ctx;
}
