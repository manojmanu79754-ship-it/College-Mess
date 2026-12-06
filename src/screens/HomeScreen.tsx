import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Clock,
  Coffee,
  Croissant,
  Megaphone,
  Search,
  Sunrise,
  UtensilsCrossed,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { FoodImage } from '../components/FoodImage';
import { StudentAvatar } from '../components/StudentAvatar';
import { useMess } from '../context/MessContext';
import { MENU_ITEMS } from '../data/initialData';
import type { MealCategory, MenuFilter } from '../types';

const CATEGORIES: Array<{
  label: MealCategory;
  filter: MenuFilter;
  icon: typeof Sunrise;
}> = [
  { label: 'Breakfast', filter: 'breakfast', icon: Sunrise },
  { label: 'Lunch', filter: 'lunch', icon: UtensilsCrossed },
  { label: 'Snacks', filter: 'snacks', icon: Croissant },
  { label: 'Dinner', filter: 'dinner', icon: Coffee },
];

export function HomeScreen() {
  const { student, messBalance, bookings, unreadCount, navigate } = useMess();
  const [searchQuery, setSearchQuery] = useState('');

  const firstName = student.name.split(' ')[0] || 'Manoj';
  const specialMeal = MENU_ITEMS.find((m) => m.isSpecial) ?? MENU_ITEMS[0];
  const homeMeals = MENU_ITEMS.filter((m) => m.isFeaturedOnHome);
  const filteredMeals = homeMeals.filter((meal) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return `${meal.name} ${meal.shortDesc} ${meal.category}`.toLowerCase().includes(q);
  });

  const activeBookings = bookings.filter((b) => b.status === 'Booked');
  const todayBookedCount = bookings.filter(
    (b) => b.dateLabel.includes('Today') && b.status !== 'Cancelled'
  ).length;
  const upcomingBooking = activeBookings[0];

  return (
    <AppShell activeTab="home">
      {/* Top App Header */}
      <header className="px-4 lg:px-0 pt-5 lg:pt-0 pb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigate('profile')}
            aria-label={`Open ${student.name}'s profile`}
            className="rounded-full shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
          >
            <StudentAvatar name={student.name} sizeClass="w-11 h-11" />
          </button>
          <div className="flex flex-col min-w-0">
            <span className="text-[12px] leading-[16px] text-on-surface-muted truncate">
              Sat, 6 Dec · {student.hostelBlock}
            </span>
            <h1 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface truncate">
              Good Morning, {firstName}!
            </h1>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('notifications')}
          aria-label="Notifications"
          className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card text-on-surface border border-outline shadow-sm shrink-0 hover:bg-surface-container cursor-pointer"
        >
          <Bell className="w-[22px] h-[22px]" aria-hidden="true" />
          {unreadCount > 0 && (
            <span className="w-2.5 h-2.5 rounded-full bg-primary absolute top-2.5 right-2.5 border-2 border-surface-card" />
          )}
        </button>
      </header>

      <main className="px-4 lg:px-0 flex flex-col gap-6">
        {/* Search Bar */}
        <section>
          <label className="relative flex items-center w-full">
            <Search
              className="w-5 h-5 text-primary-text absolute left-4 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your favourite meals"
              className="w-full min-h-[48px] pl-11 pr-4 py-3 rounded-full bg-surface-card border border-outline shadow-sm text-[14px] text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
            />
          </label>
        </section>

        {/* Top Desktop Split: Today's Special + Mess Overview & Categories */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 items-start">
          {/* Today's Special Banner */}
          <section className="w-full lg:col-span-7 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                Today&apos;s Special
              </h2>
              <button
                type="button"
                onClick={() => navigate('menu', { menuFilter: 'all' })}
                className="text-[12px] font-semibold text-primary-text hover:underline cursor-pointer"
              >
                See menu
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate('booking', { bookingCategory: specialMeal.category })}
              className="w-full text-left rounded-3xl overflow-hidden bg-surface-card border border-outline shadow-sm block hover:border-primary transition-colors cursor-pointer"
            >
              <FoodImage
                src={specialMeal.imageUrl}
                alt={specialMeal.name}
                className="w-full h-44 lg:h-56 object-cover"
              />
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-semibold">
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container">
                      Chef&apos;s Pick
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-accent-container text-on-accent-container">
                      {specialMeal.dietTag}
                    </span>
                  </div>
                  <h3 className="font-title text-[16px] leading-[22px] font-semibold text-on-surface mt-1">
                    {specialMeal.name}
                  </h3>
                  <p className="text-[12px] leading-[16px] text-on-surface-muted">
                    {specialMeal.shortDesc}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>
            </button>
          </section>

          {/* Categories + Mess Overview */}
          <div className="w-full lg:col-span-5 flex flex-col gap-6">
            {/* Food Categories */}
            <section className="flex flex-col gap-3">
              <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                Food Categories
              </h2>
              <div className="grid grid-cols-4 gap-2">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.label}
                      type="button"
                      onClick={() => navigate('menu', { menuFilter: cat.filter })}
                      className="bg-surface-card rounded-2xl p-2 border border-outline shadow-sm flex flex-col items-center gap-1.5 text-center hover:border-primary transition-colors min-w-0 min-h-[44px] cursor-pointer"
                    >
                      <span className="w-10 h-10 rounded-full bg-primary-container text-primary-text flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] leading-[14px] font-semibold text-on-surface whitespace-nowrap">
                        {cat.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Mess Information Summary */}
            <section className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                  Mess Overview
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('attendance')}
                  className="text-[12px] font-semibold text-primary-text hover:underline cursor-pointer"
                >
                  Attendance 92%
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2.5 items-stretch">
                <button
                  type="button"
                  onClick={() => navigate('payment')}
                  className="bg-surface-card rounded-2xl p-3 border border-outline shadow-sm flex flex-col justify-between gap-1 h-full text-left hover:border-primary transition-colors cursor-pointer"
                >
                  <span className="text-[11px] font-semibold text-on-surface-muted">
                    Mess Balance
                  </span>
                  <span className="font-title text-[18px] leading-[24px] font-semibold text-on-surface tabular-nums">
                    ₹{messBalance.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] font-semibold text-accent-text">
                    Active
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('booking')}
                  className="bg-surface-card rounded-2xl p-3 border border-outline shadow-sm flex flex-col justify-between gap-1 h-full text-left hover:border-primary transition-colors cursor-pointer"
                >
                  <span className="text-[11px] font-semibold text-on-surface-muted">
                    Today&apos;s Status
                  </span>
                  <span className="font-title text-[16px] leading-[22px] font-semibold text-accent-text tabular-nums">
                    {todayBookedCount} Booked
                  </span>
                  <span className="text-[12px] text-on-surface-muted truncate">
                    Bfast &amp; Lunch
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('booking')}
                  className="bg-surface-card rounded-2xl p-3 border border-outline shadow-sm flex flex-col justify-between gap-1 h-full text-left hover:border-primary transition-colors cursor-pointer"
                >
                  <span className="text-[11px] font-semibold text-on-surface-muted">
                    Upcoming
                  </span>
                  <span className="font-title text-[16px] leading-[22px] font-semibold text-on-surface">
                    {upcomingBooking ? upcomingBooking.category : 'Lunch'}
                  </span>
                  <span className="text-[12px] text-primary-text tabular-nums">
                    {upcomingBooking
                      ? upcomingBooking.timeRange.split(' – ')[0]
                      : '12:30 PM'}
                  </span>
                </button>
              </div>
            </section>
          </div>
        </div>

        {/* Today's Menu Cards */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
              Today&apos;s Menu
            </h2>
            <button
              type="button"
              onClick={() => navigate('menu', { menuFilter: 'all' })}
              className="text-[12px] font-semibold text-primary-text hover:underline cursor-pointer"
            >
              View all
            </button>
          </div>

          {filteredMeals.length === 0 ? (
            <div className="bg-surface-card rounded-2xl p-6 border border-outline text-center flex flex-col items-center gap-2">
              <p className="text-[14px] font-semibold text-on-surface">
                No meals matched &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[12px] font-semibold text-primary-text hover:underline cursor-pointer"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              {filteredMeals.map((meal) => (
                <button
                  key={meal.id}
                  type="button"
                  onClick={() => navigate('booking', { bookingCategory: meal.category })}
                  className="bg-surface-card rounded-2xl p-3 border border-outline shadow-sm flex items-center gap-3.5 text-left hover:border-primary transition-colors cursor-pointer"
                >
                  <FoodImage
                    src={meal.imageUrl}
                    alt={meal.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 flex flex-col gap-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-title text-[16px] leading-[22px] font-semibold text-on-surface truncate">
                        {meal.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-accent-container text-on-accent-container text-[11px] font-semibold shrink-0">
                        {meal.dietTag}
                      </span>
                    </div>
                    <p className="text-[12px] leading-[16px] text-on-surface-muted line-clamp-2">
                      {meal.shortDesc}
                    </p>
                    <div className="flex items-center gap-1.5 text-primary-text">
                      <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="text-[11px] font-semibold tabular-nums">
                        {meal.timeRange}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Announcements */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
              Announcements
            </h2>
            <button
              type="button"
              onClick={() => navigate('notifications')}
              className="text-[12px] font-semibold text-primary-text hover:underline cursor-pointer"
            >
              All updates
            </button>
          </div>
          <article className="bg-primary-container rounded-2xl p-4 border border-outline flex items-start gap-3">
            <Megaphone
              className="w-[22px] h-[22px] text-on-primary-container shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-[16px] leading-[22px] font-semibold text-on-primary-container">
                Sunday Feast Pre-Booking Open
              </h3>
              <p className="text-[12px] leading-[16px] text-on-primary-container">
                Reserve your Sunday Special Lunch slot before 10:00 PM tonight to confirm your seat.
              </p>
            </div>
          </article>
        </section>
      </main>
    </AppShell>
  );
}
