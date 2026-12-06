import React from 'react';
import {
  BarChart3,
  Bell,
  CalendarDays,
  Home,
  MessageSquareWarning,
  Star,
  User,
  Utensils,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react';
import { useMess } from '../context/MessContext';
import type { ScreenRoute } from '../types';
import { StudentAvatar } from './StudentAvatar';

interface AppShellProps {
  children: React.ReactNode;
  showBottomNav?: boolean;
  activeTab?: 'home' | 'menu' | 'booking' | 'payment' | 'profile';
}

const PRIMARY_TABS: Array<{
  id: 'home' | 'menu' | 'booking' | 'payment' | 'profile';
  label: string;
  route: ScreenRoute;
  icon: typeof Home;
}> = [
  { id: 'home', label: 'Home', route: 'home', icon: Home },
  { id: 'menu', label: 'Menu', route: 'menu', icon: UtensilsCrossed },
  { id: 'booking', label: 'Bookings', route: 'booking', icon: CalendarDays },
  { id: 'payment', label: 'Payments', route: 'payment', icon: Wallet },
  { id: 'profile', label: 'Profile', route: 'profile', icon: User },
];

export function AppShell({
  children,
  showBottomNav = true,
  activeTab,
}: AppShellProps) {
  const { currentRoute, navigate, student, unreadCount } = useMess();

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <div className="w-full max-w-[430px] lg:max-w-6xl mx-auto lg:grid lg:grid-cols-[248px_1fr] lg:gap-8 lg:px-8 lg:py-6">
        {/* Desktop Left Navigation Rail */}
        <aside className="hidden lg:flex flex-col justify-between bg-surface-card border border-outline rounded-2xl p-5 shadow-sm sticky top-6 h-[calc(100vh-3rem)]">
          <div className="flex flex-col gap-6">
            {/* Brand Wordmark */}
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-primary rounded-xl"
            >
              <span className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-sm shrink-0">
                <Utensils className="w-5 h-5 text-on-primary" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="font-title text-[17px] font-semibold text-on-surface leading-tight whitespace-nowrap">
                  Campus Mess
                </span>
                <span className="text-[11px] font-semibold text-primary-text">
                  Hostel Dining
                </span>
              </span>
            </button>

            {/* Primary Nav Links */}
            <nav aria-label="Sidebar primary navigation" className="flex flex-col gap-1">
              {PRIMARY_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id || currentRoute === tab.route;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => navigate(tab.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-primary-container text-primary-text'
                        : 'text-on-surface-muted hover:bg-surface-container hover:text-on-surface'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Secondary Mess Tools */}
            <div className="pt-4 border-t border-outline flex flex-col gap-1">
              <span className="px-3.5 pb-1 text-[11px] font-semibold text-on-surface-muted">
                Mess Services
              </span>
              <button
                type="button"
                onClick={() => navigate('attendance')}
                aria-current={currentRoute === 'attendance' ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-colors whitespace-nowrap ${
                  currentRoute === 'attendance'
                    ? 'bg-primary-container text-primary-text'
                    : 'text-on-surface-muted hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <BarChart3 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Meal Attendance</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('notifications')}
                aria-current={currentRoute === 'notifications' ? 'page' : undefined}
                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-colors whitespace-nowrap ${
                  currentRoute === 'notifications'
                    ? 'bg-primary-container text-primary-text'
                    : 'text-on-surface-muted hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Bell className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Notifications</span>
                </span>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary text-[11px] font-bold tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('feedback')}
                aria-current={currentRoute === 'feedback' ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-colors whitespace-nowrap ${
                  currentRoute === 'feedback'
                    ? 'bg-primary-container text-primary-text'
                    : 'text-on-surface-muted hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <Star className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Food Feedback</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('complaint')}
                aria-current={currentRoute === 'complaint' ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-colors whitespace-nowrap ${
                  currentRoute === 'complaint'
                    ? 'bg-primary-container text-primary-text'
                    : 'text-on-surface-muted hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                <MessageSquareWarning className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Raise a Complaint</span>
              </button>
            </div>
          </div>

          {/* Student Summary Footer */}
          <button
            type="button"
            onClick={() => navigate('profile')}
            className="flex items-center gap-3 p-2.5 rounded-xl bg-surface hover:bg-surface-container border border-outline transition-colors text-left"
          >
            <StudentAvatar name={student.name} sizeClass="w-10 h-10" />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-on-surface truncate">
                {student.name}
              </p>
              <p className="text-[11px] text-primary-text font-semibold tabular-nums truncate">
                {student.usn}
              </p>
            </div>
          </button>
        </aside>

        {/* Main Screen Container */}
        <div
          className={`min-h-screen lg:min-h-0 flex flex-col ${
            showBottomNav ? 'pb-24 lg:pb-8' : 'pb-8'
          }`}
        >
          {children}
        </div>
      </div>

      {/* Fixed Bottom Navigation Bar (Mobile / Tablet) */}
      {showBottomNav && (
        <nav
          aria-label="Primary navigation"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-40 max-w-[430px] mx-auto bg-surface-card border-t border-outline px-2 py-2 shadow-sm"
        >
          <div className="grid grid-cols-5 items-center">
            {PRIMARY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate(tab.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex flex-col items-center justify-center gap-1 py-1 min-h-[44px] rounded-lg transition-colors ${
                    isActive
                      ? 'text-primary-text'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  <span
                    className={`px-3 py-0.5 rounded-full flex items-center justify-center transition-colors ${
                      isActive ? 'bg-primary-container' : ''
                    }`}
                  >
                    <Icon
                      className="w-[22px] h-[22px]"
                      strokeWidth={isActive ? 2.4 : 1.9}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[11px] leading-[14px] font-semibold whitespace-nowrap">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
