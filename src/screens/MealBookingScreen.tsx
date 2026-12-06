import { useState } from 'react';
import { BarChart3, CheckCircle2, QrCode, ShieldCheck, X } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { FoodImage } from '../components/FoodImage';
import { useMess } from '../context/MessContext';
import { BOOKING_DATES, MENU_ITEMS } from '../data/initialData';
import type { MealBooking, MealCategory } from '../types';

const MEAL_CATEGORIES: MealCategory[] = ['Breakfast', 'Lunch', 'Snacks', 'Dinner'];

const SLOT_MEAL_MAP: Record<
  MealCategory,
  { title: string; time: string; imageUrl?: string; dietTag: string }
> = {
  Breakfast: {
    title: 'Masala Dosa & Sambar',
    time: '7:30 AM – 9:30 AM',
    imageUrl: MENU_ITEMS.find((m) => m.id === 'masala-dosa')?.imageUrl,
    dietTag: 'Veg',
  },
  Lunch: {
    title: 'Weekend Paneer Special Thali',
    time: '12:30 PM – 2:30 PM',
    imageUrl: MENU_ITEMS.find((m) => m.id === 'special-thali')?.imageUrl,
    dietTag: 'Pure Veg',
  },
  Snacks: {
    title: 'Samosa & Masala Chai',
    time: '4:30 PM – 5:45 PM',
    imageUrl: MENU_ITEMS.find((m) => m.id === 'samosa-chai')?.imageUrl,
    dietTag: 'Veg',
  },
  Dinner: {
    title: 'Paneer Butter Masala & Phulka',
    time: '7:30 PM – 9:30 PM',
    imageUrl: MENU_ITEMS.find((m) => m.id === 'paneer-phulka')?.imageUrl,
    dietTag: 'Veg',
  },
};

export function MealBookingScreen() {
  const {
    bookings,
    student,
    selectedBookingDate,
    setSelectedBookingDate,
    selectedBookingCategory,
    setSelectedBookingCategory,
    bookMeal,
    cancelBooking,
    navigate,
  } = useMess();

  const [confirmedBooking, setConfirmedBooking] = useState<MealBooking | null>(null);
  const [qrModalBooking, setQrModalBooking] = useState<MealBooking | null>(null);

  const selectedSlot = SLOT_MEAL_MAP[selectedBookingCategory];

  const handleBookMeal = () => {
    const created = bookMeal(selectedBookingDate, selectedBookingCategory);
    setConfirmedBooking(created);
  };

  return (
    <AppShell activeTab="booking">
      {/* Top Header */}
      <header className="px-4 lg:px-0 pt-5 lg:pt-0 pb-3 flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-[12px] leading-[16px] text-on-surface-muted">
            Reserve Your Seat
          </span>
          <h1 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
            Meal Booking
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('attendance')}
          className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-full bg-surface-card border border-outline text-on-surface shadow-sm hover:bg-surface-container cursor-pointer"
        >
          <BarChart3 className="w-[18px] h-[18px] text-primary-text" aria-hidden="true" />
          <span className="text-[11px] font-semibold">Attendance</span>
        </button>
      </header>

      <main className="px-4 lg:px-0 flex flex-col lg:grid lg:grid-cols-12 gap-5 items-start">
        <div className="w-full lg:col-span-7 flex flex-col gap-5">
          {/* Calendar Selector */}
          <section className="bg-surface-card rounded-3xl p-4 border border-outline shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-[16px] leading-[22px] font-semibold text-on-surface">
                December 2026
              </h2>
              <span className="text-[11px] font-semibold text-primary-text">
                Select Date
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {BOOKING_DATES.map((dateOpt) => {
                const isSelected = selectedBookingDate === dateOpt.label;
                return (
                  <button
                    key={dateOpt.id}
                    type="button"
                    onClick={() => {
                      setSelectedBookingDate(dateOpt.label);
                      setConfirmedBooking(null);
                    }}
                    className={`rounded-2xl py-2.5 px-1 flex flex-col items-center gap-0.5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface border border-outline text-on-surface hover:border-primary'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-semibold ${
                        isSelected ? 'text-on-primary' : 'text-on-surface-muted'
                      }`}
                    >
                      {dateOpt.dayShort}
                    </span>
                    <span className="font-title text-[16px] font-semibold tabular-nums">
                      {dateOpt.dayNum}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Select Meal Category */}
          <section className="flex flex-col gap-2.5">
            <h2 className="font-title text-[16px] leading-[22px] font-semibold text-on-surface">
              Select Meal Category
            </h2>
            <div className="grid grid-cols-4 gap-2">
              {MEAL_CATEGORIES.map((cat) => {
                const isSelected = selectedBookingCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedBookingCategory(cat);
                      setConfirmedBooking(null);
                    }}
                    className={`min-h-[42px] px-2 py-2 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface-card border border-outline text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Available Meal Details & Book CTA */}
          <article className="bg-surface-card rounded-3xl overflow-hidden border border-outline shadow-sm flex flex-col">
            <FoodImage
              src={selectedSlot.imageUrl}
              alt={selectedSlot.title}
              className="w-full h-40 lg:h-52 object-cover"
            />
            <div className="p-4 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold text-primary-text">
                    {selectedBookingDate} · {selectedBookingCategory}
                  </span>
                  <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                    {selectedSlot.title}
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-accent-container text-on-accent-container text-[11px] font-semibold shrink-0">
                  {selectedSlot.dietTag}
                </span>
              </div>
              <p className="text-[12px] leading-[16px] text-on-surface-muted tabular-nums">
                Serving {selectedSlot.time} · Dining Hall A · Included in Monthly Plan
              </p>

              <button
                type="button"
                onClick={handleBookMeal}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-primary text-on-primary text-[14px] font-semibold shadow-sm transition-transform active:scale-[0.98] hover:brightness-[0.98] cursor-pointer"
              >
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span>Book Meal</span>
              </button>

              {confirmedBooking && (
                <div className="rounded-2xl p-3 bg-accent-container text-on-accent-container flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="text-[12px] font-semibold truncate">
                      Booking Confirmed! Token {confirmedBooking.token}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQrModalBooking(confirmedBooking)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-card text-on-accent-container text-[11px] font-semibold shrink-0 cursor-pointer hover:opacity-90"
                  >
                    <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>QR Ready</span>
                  </button>
                </div>
              )}
            </div>
          </article>
        </div>

        {/* Booking History */}
        <section className="w-full lg:col-span-5 flex flex-col gap-3">
          <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
            Booking History
          </h2>

          <div className="flex flex-col gap-3">
            {bookings.map((bk) => {
              const badgeClass =
                bk.status === 'Booked'
                  ? 'bg-accent-container text-on-accent-container'
                  : bk.status === 'Cancelled'
                    ? 'bg-error-container text-on-error-container'
                    : 'bg-surface-container text-on-surface-muted';

              return (
                <article
                  key={bk.id}
                  className="bg-surface-card rounded-2xl p-4 border border-outline shadow-sm flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-title text-[16px] leading-[22px] font-semibold text-on-surface">
                        {bk.mealName}
                      </h3>
                      <p className="text-[12px] leading-[16px] text-on-surface-muted tabular-nums">
                        {bk.dateLabel} · {bk.timeRange}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${badgeClass}`}
                    >
                      {bk.status}
                    </span>
                  </div>

                  {bk.status !== 'Consumed' && (
                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-outline">
                      <button
                        type="button"
                        onClick={() => setQrModalBooking(bk)}
                        className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary-text tabular-nums hover:underline cursor-pointer"
                      >
                        <QrCode className="w-4 h-4" aria-hidden="true" />
                        <span>Token {bk.token}</span>
                      </button>

                      <button
                        type="button"
                        disabled={bk.status === 'Cancelled'}
                        onClick={() => cancelBooking(bk.id)}
                        className={`px-4 py-2 min-h-[38px] rounded-full text-[12px] font-semibold transition-opacity ${
                          bk.status === 'Cancelled'
                            ? 'bg-error-container text-on-error-container opacity-50 cursor-not-allowed'
                            : 'bg-error-container text-on-error-container hover:opacity-90 cursor-pointer'
                        }`}
                      >
                        Cancel Booking
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </main>

      {/* QR Token Pass Modal */}
      {qrModalBooking && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setQrModalBooking(null)}
        >
          <div
            className="w-full max-w-sm bg-surface-card rounded-3xl p-6 border border-outline shadow-lg flex flex-col items-center gap-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between">
              <span className="text-[12px] font-semibold text-primary-text">
                Dining Hall Entry Pass
              </span>
              <button
                type="button"
                aria-label="Close QR pass"
                onClick={() => setQrModalBooking(null)}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-surface border border-outline">
              <svg viewBox="0 0 120 120" className="w-36 h-36 text-on-surface" aria-hidden="true">
                <rect x="8" y="8" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="18" y="18" width="12" height="12" fill="currentColor" />
                <rect x="80" y="8" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="90" y="18" width="12" height="12" fill="currentColor" />
                <rect x="8" y="80" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="18" y="90" width="12" height="12" fill="currentColor" />
                <rect x="50" y="14" width="8" height="8" fill="currentColor" />
                <rect x="62" y="24" width="8" height="8" fill="currentColor" />
                <rect x="48" y="48" width="24" height="24" rx="4" fill="#FF6B35" />
                <rect x="14" y="52" width="10" height="10" fill="currentColor" />
                <rect x="30" y="60" width="10" height="10" fill="currentColor" />
                <rect x="84" y="52" width="10" height="10" fill="currentColor" />
                <rect x="98" y="64" width="10" height="10" fill="currentColor" />
                <rect x="54" y="84" width="10" height="10" fill="currentColor" />
                <rect x="74" y="92" width="14" height="10" fill="currentColor" />
                <rect x="96" y="84" width="12" height="24" fill="currentColor" />
              </svg>
            </div>

            <div className="flex flex-col gap-1">
              <h3 id="qr-modal-title" className="font-title text-[18px] font-semibold text-on-surface">
                {qrModalBooking.mealName}
              </h3>
              <p className="text-[12px] text-on-surface-muted tabular-nums">
                {student.name} ({student.usn}) · {qrModalBooking.dateLabel}
              </p>
              <span className="mt-1 inline-flex items-center justify-center px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-[13px] font-bold tabular-nums">
                Token {qrModalBooking.token}
              </span>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
