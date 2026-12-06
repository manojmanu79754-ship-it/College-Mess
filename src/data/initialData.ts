import type {
  AttendanceRecord,
  CalendarDay,
  ComplaintTicket,
  DateOption,
  MealBooking,
  MenuItem,
  NotificationItem,
  PaymentTransaction,
  StudentProfile,
} from '../types';

export const IMAGES = {
  splashBowl: '/src/assets/images/splash_food_bowl_1796550205620.jpg',
  specialThali: '/src/assets/images/special_paneer_thali_1796550207143.jpg',
  masalaDosa: '/src/assets/images/masala_dosa_sambar_1796550207348.jpg',
  rajmaChawal: '/src/assets/images/rajma_chawal_lunch_1796550206897.jpg',
  samosaChai: '/src/assets/images/samosa_masala_chai_1796550207707.jpg',
  paneerPhulka: '/src/assets/images/paneer_butter_phulka_1796550208020.jpg',
} as const;

export const DEFAULT_STUDENT: StudentProfile = {
  name: 'Manoj Kumar',
  usn: '1MS23CS042',
  email: 'manoj.cs23@campus.edu',
  phone: '+91 98765 43210',
  department: 'Computer Science & Engineering',
  hostelBlock: 'Hostel Block B',
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'special-thali',
    category: 'Lunch',
    name: 'Weekend Paneer Special Thali',
    shortName: 'Special Thali',
    shortDesc: 'Paneer butter masala, garlic naan, jeera rice & gulab jamun',
    fullDesc:
      'Festive weekend thali with rich paneer butter masala, butter garlic naan, fragrant jeera rice, cucumber raita, and warm gulab jamun.',
    timeRange: '12:30 PM – 2:30 PM',
    statusLabel: 'Available',
    statusTone: 'accent',
    dietTag: 'Pure Veg',
    diningHall: 'Dining Hall A',
    imageUrl: IMAGES.specialThali,
    isSpecial: true,
    popularOnMenu: true,
  },
  {
    id: 'masala-dosa',
    category: 'Breakfast',
    name: 'Masala Dosa & Sambar',
    shortName: 'Masala Dosa',
    shortDesc: 'Crispy golden dosa with coconut chutney',
    fullDesc:
      'Crispy golden dosa stuffed with spiced potato, served with coconut chutney, hot sambar, and filter coffee.',
    timeRange: '7:30 AM – 9:30 AM',
    statusLabel: 'Served Now',
    statusTone: 'accent',
    dietTag: 'Veg',
    diningHall: 'Dining Hall A',
    imageUrl: IMAGES.masalaDosa,
    isFeaturedOnHome: true,
    popularOnMenu: true,
  },
  {
    id: 'kanda-poha',
    category: 'Breakfast',
    name: 'Kanda Poha & Sev',
    shortName: 'Kanda Poha',
    shortDesc: 'Flattened rice with roasted peanuts & fresh coriander',
    fullDesc:
      'Light tempered flattened rice tossed with caramelized onions, roasted peanuts, curry leaves, fresh coriander, and crisp nylon sev.',
    timeRange: '7:30 AM – 9:30 AM',
    statusLabel: 'Available',
    statusTone: 'accent',
    dietTag: 'Veg',
    diningHall: 'Dining Hall A',
  },
  {
    id: 'rajma-chawal',
    category: 'Lunch',
    name: 'Punjabi Rajma Chawal',
    shortName: 'Rajma Chawal',
    shortDesc: 'Slow-cooked kidney beans & basmati rice',
    fullDesc:
      'Slow-simmered red kidney beans curry with steamed basmati rice, boondi raita, and mint chutney.',
    timeRange: '12:30 PM – 2:30 PM',
    statusLabel: 'Available',
    statusTone: 'accent',
    dietTag: 'Veg',
    diningHall: 'Dining Hall A',
    imageUrl: IMAGES.rajmaChawal,
    isFeaturedOnHome: true,
  },
  {
    id: 'samosa-chai',
    category: 'Snacks',
    name: 'Samosa & Masala Chai',
    shortName: 'Samosa & Chai',
    shortDesc: 'Hot crispy samosas with mint chutney',
    fullDesc:
      'Crispy punjabi samosas stuffed with spiced potatoes and peas, served with tamarind & mint chutneys and hot masala chai.',
    timeRange: '4:30 PM – 5:45 PM',
    statusLabel: 'Opens 4 PM',
    statusTone: 'warning',
    dietTag: 'Veg',
    diningHall: 'Dining Hall A',
    imageUrl: IMAGES.samosaChai,
    isFeaturedOnHome: true,
  },
  {
    id: 'paneer-phulka',
    category: 'Dinner',
    name: 'Paneer Butter Masala & Phulka',
    shortName: 'Paneer & Phulka',
    shortDesc: 'Creamy paneer gravy with 4 soft whole-wheat phulkas',
    fullDesc:
      'Creamy cottage cheese gravy, 4 soft whole-wheat phulkas, yellow dal tadka, and fresh green salad.',
    timeRange: '7:30 PM – 9:30 PM',
    statusLabel: 'Pre-Book',
    statusTone: 'accent',
    dietTag: 'Veg',
    diningHall: 'Dining Hall A',
    imageUrl: IMAGES.paneerPhulka,
  },
];

export const BOOKING_DATES: DateOption[] = [
  { id: '2026-12-06', dayShort: 'SAT', dayNum: 6, label: 'Sat, 6 Dec' },
  { id: '2026-12-07', dayShort: 'SUN', dayNum: 7, label: 'Sun, 7 Dec' },
  { id: '2026-12-08', dayShort: 'MON', dayNum: 8, label: 'Mon, 8 Dec' },
  { id: '2026-12-09', dayShort: 'TUE', dayNum: 9, label: 'Tue, 9 Dec' },
  { id: '2026-12-10', dayShort: 'WED', dayNum: 10, label: 'Wed, 10 Dec' },
];

export const INITIAL_BOOKINGS: MealBooking[] = [
  {
    id: 'bk-1',
    token: '#CM-392',
    category: 'Dinner',
    mealName: 'Dinner — Paneer Butter Masala',
    dateLabel: 'Today, 6 Dec',
    timeRange: '7:30 PM – 9:30 PM',
    diningHall: 'Dining Hall A',
    status: 'Booked',
  },
  {
    id: 'bk-2',
    token: '#CM-371',
    category: 'Breakfast',
    mealName: 'Breakfast — Masala Dosa',
    dateLabel: 'Today, 6 Dec',
    timeRange: '7:30 AM – 9:30 AM',
    diningHall: 'Dining Hall A',
    status: 'Consumed',
  },
];

export const INITIAL_PAYMENTS: PaymentTransaction[] = [
  {
    id: 'pay-1',
    title: 'December Mess Fee',
    dateLabel: '01 Dec 2026',
    method: 'UPI',
    txnId: '#TXN-8841',
    amount: 3500,
    status: 'Paid',
  },
  {
    id: 'pay-2',
    title: 'November Mess Fee',
    dateLabel: '02 Nov 2026',
    method: 'UPI',
    txnId: '#TXN-7910',
    amount: 3500,
    status: 'Paid',
  },
];

export const INITIAL_ATTENDANCE_RECORDS: AttendanceRecord[] = [
  {
    id: 'att-1',
    mealLabel: 'Breakfast • Masala Dosa',
    dateTimeLabel: 'Sat, 6 Dec • 8:15 AM',
    status: 'Present',
  },
  {
    id: 'att-2',
    mealLabel: 'Dinner • Dal Makhani & Rice',
    dateTimeLabel: 'Fri, 5 Dec • 8:10 PM',
    status: 'Present',
  },
  {
    id: 'att-3',
    mealLabel: 'Snacks • Veg Cutlet & Tea',
    dateTimeLabel: 'Thu, 4 Dec • 5:00 PM',
    status: 'Missed',
  },
];

export const DECEMBER_CALENDAR_DAYS: CalendarDay[] = [
  { day: 1, status: 'present', summary: 'Breakfast, Lunch & Dinner scanned (3/3)' },
  { day: 2, status: 'present', summary: 'All 4 daily meal slots scanned (4/4)' },
  { day: 3, status: 'missed', summary: 'Lunch slot missed; Breakfast & Dinner scanned (2/3)' },
  { day: 4, status: 'present', summary: 'Breakfast, Lunch & Dinner scanned (3/4)' },
  { day: 5, status: 'present', summary: 'All booked meals scanned (4/4)' },
  { day: 6, status: 'today', summary: 'Breakfast scanned at 8:15 AM · Dinner booked' },
  { day: 7, status: 'upcoming', summary: 'Sunday Special Feast pre-booking open' },
  { day: 8, status: 'upcoming', summary: 'Regular weekday menu schedule' },
  { day: 9, status: 'upcoming', summary: 'Regular weekday menu schedule' },
  { day: 10, status: 'upcoming', summary: 'January mess advance due date' },
  { day: 11, status: 'upcoming', summary: 'Regular weekday menu schedule' },
  { day: 12, status: 'upcoming', summary: 'Regular weekday menu schedule' },
  { day: 13, status: 'upcoming', summary: 'Weekend special dinner scheduled' },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'booking',
    title: 'Booking Confirmed',
    timeLabel: '10m ago',
    message:
      'Your Lunch slot for Weekend Paneer Special Thali (Token #CM-408) is confirmed for 12:30 PM.',
    unread: true,
  },
  {
    id: 'notif-2',
    type: 'menu',
    title: 'Menu Update',
    timeLabel: '2h ago',
    message:
      'Evening Snacks today will feature hot Punjabi Samosas & Masala Chai from 4:30 PM.',
    unread: true,
  },
  {
    id: 'notif-3',
    type: 'payment',
    title: 'Payment Reminder',
    timeLabel: 'Yesterday',
    message:
      'January mess advance of ₹1,200 is due by 10 Dec 2026 to keep auto-booking active.',
    unread: false,
  },
  {
    id: 'notif-4',
    type: 'announcement',
    title: 'Mess Announcement',
    timeLabel: '04 Dec',
    message:
      'Sunday Special Feast pre-booking closes tonight at 10:00 PM. Reserve early!',
    unread: false,
  },
];

export const INITIAL_COMPLAINTS: ComplaintTicket[] = [
  {
    id: 'cmp-1',
    ticketCode: '#CMP-209',
    dateLabel: '03 Dec 2026',
    category: 'Food Hygiene',
    title: 'Water Cooler Maintenance',
    description: 'Dining Hall A water dispenser filter needs replacement.',
    status: 'In Progress',
  },
  {
    id: 'cmp-2',
    ticketCode: '#CMP-188',
    dateLabel: '22 Nov 2026',
    category: 'Billing Issue',
    title: 'Double Meal Deduction',
    description: 'Duplicate lunch scan refunded to mess balance.',
    status: 'Resolved',
  },
];
