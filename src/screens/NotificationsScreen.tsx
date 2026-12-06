import {
  ArrowLeft,
  CheckCheck,
  CheckCircle2,
  CreditCard,
  Megaphone,
  UtensilsCrossed,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useMess } from '../context/MessContext';
import type { NotificationItem } from '../types';

function NotificationIcon({ type }: { type: NotificationItem['type'] }) {
  if (type === 'booking') {
    return (
      <span className="w-10 h-10 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
        <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
      </span>
    );
  }
  if (type === 'payment') {
    return (
      <span className="w-10 h-10 rounded-full bg-warning-container text-on-warning-container flex items-center justify-center shrink-0">
        <CreditCard className="w-5 h-5" aria-hidden="true" />
      </span>
    );
  }
  if (type === 'announcement') {
    return (
      <span className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
        <Megaphone className="w-5 h-5" aria-hidden="true" />
      </span>
    );
  }
  return (
    <span className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
      <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />
    </span>
  );
}

export function NotificationsScreen() {
  const { notifications, unreadCount, markAllNotificationsRead, goBack } = useMess();

  return (
    <AppShell showBottomNav={false}>
      {/* Top Contextual Header */}
      <header className="px-4 lg:px-0 pt-5 lg:pt-0 pb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => goBack('home')}
            aria-label="Back"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card text-on-surface border border-outline shadow-sm shrink-0 hover:bg-surface-container cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex flex-col">
            <h1 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
              Notifications
            </h1>
            <p className="text-[12px] leading-[16px] text-on-surface-muted">
              Bookings, menu updates &amp; reminders
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-full bg-surface-card border border-outline text-primary-text text-[12px] font-semibold hover:bg-surface-container cursor-pointer shrink-0"
          >
            <CheckCheck className="w-4 h-4" aria-hidden="true" />
            <span>Mark read</span>
          </button>
        )}
      </header>

      <main className="px-4 lg:px-0 flex flex-col gap-3 max-w-2xl">
        {notifications.map((item) => (
          <article
            key={item.id}
            className={`bg-surface-card rounded-2xl p-4 border shadow-sm flex items-start gap-3 transition-colors ${
              item.unread ? 'border-primary/40' : 'border-outline'
            }`}
          >
            <NotificationIcon type={item.type} />
            <div className="flex-1 flex flex-col gap-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-title text-[16px] leading-[22px] font-semibold text-on-surface">
                  {item.title}
                </h2>
                <span className="text-[12px] text-on-surface-muted tabular-nums shrink-0">
                  {item.timeLabel}
                </span>
              </div>
              <p className="text-[12px] leading-[18px] text-on-surface-muted">
                {item.message}
              </p>
            </div>
          </article>
        ))}
      </main>
    </AppShell>
  );
}
