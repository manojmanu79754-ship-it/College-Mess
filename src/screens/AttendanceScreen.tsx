import { useState } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useMess } from '../context/MessContext';
import { DECEMBER_CALENDAR_DAYS } from '../data/initialData';

export function AttendanceScreen() {
  const { student, attendanceRecords, bookings, goBack } = useMess();
  const [selectedDay, setSelectedDay] = useState<number>(6);

  const newlyBookedCount = bookings.filter((b) => b.status === 'Booked').length - 1;
  const totalBooked = 72 + Math.max(0, newlyBookedCount);
  const consumed = 66;
  const missed = 6;
  const pct = Math.round((consumed / totalBooked) * 100);

  const activeDayInfo = DECEMBER_CALENDAR_DAYS.find((d) => d.day === selectedDay);

  return (
    <AppShell showBottomNav={false}>
      {/* Top Contextual Header */}
      <header className="px-4 lg:px-0 pt-5 lg:pt-0 pb-3 flex items-center gap-3">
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
            Meal Attendance
          </h1>
          <p className="text-[12px] leading-[16px] text-on-surface-muted">
            December 2026 · {student.name}
          </p>
        </div>
      </header>

      <main className="px-4 lg:px-0 flex flex-col lg:grid lg:grid-cols-12 gap-5 items-start">
        <div className="w-full lg:col-span-6 flex flex-col gap-5">
          {/* Monthly Attendance Percentage Hero Card */}
          <section className="bg-surface-card rounded-3xl p-5 border border-outline shadow-sm flex items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold text-on-surface-muted">
                Monthly Attendance
              </span>
              <span className="font-display text-[28px] leading-[34px] font-bold text-on-surface tabular-nums">
                {pct}%
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent-container text-on-accent-container text-[11px] font-semibold w-fit">
                Excellent Streak
              </span>
            </div>
            <div className="w-20 h-20 rounded-full border-4 border-accent bg-accent-container flex flex-col items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7 text-on-accent-container" aria-hidden="true" />
              <span className="text-[11px] font-semibold text-on-accent-container tabular-nums">
                {consumed}/{totalBooked}
              </span>
            </div>
          </section>

          {/* Analytics Cards */}
          <section className="grid grid-cols-3 gap-2.5 items-stretch">
            <article className="bg-surface-card rounded-2xl p-3.5 border border-outline shadow-sm flex flex-col justify-between gap-1 h-full">
              <span className="text-[11px] font-semibold text-on-surface-muted">
                Total Booked
              </span>
              <span className="font-headline text-[20px] font-semibold text-on-surface tabular-nums">
                {totalBooked}
              </span>
              <span className="text-[12px] text-primary-text">Meals</span>
            </article>
            <article className="bg-surface-card rounded-2xl p-3.5 border border-outline shadow-sm flex flex-col justify-between gap-1 h-full">
              <span className="text-[11px] font-semibold text-on-surface-muted">
                Consumed
              </span>
              <span className="font-headline text-[20px] font-semibold text-accent-text tabular-nums">
                {consumed}
              </span>
              <span className="text-[12px] text-accent-text">Scanned</span>
            </article>
            <article className="bg-surface-card rounded-2xl p-3.5 border border-outline shadow-sm flex flex-col justify-between gap-1 h-full">
              <span className="text-[11px] font-semibold text-on-surface-muted">
                Missed
              </span>
              <span className="font-headline text-[20px] font-semibold text-on-error-container tabular-nums">
                {missed}
              </span>
              <span className="text-[12px] text-on-surface-muted">Unclaimed</span>
            </article>
          </section>

          {/* Monthly Calendar Grid */}
          <section className="bg-surface-card rounded-3xl p-4 border border-outline shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-[16px] font-semibold text-on-surface">
                December Calendar
              </h2>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-on-surface-muted">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                  Present
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-on-surface-muted">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  Missed
                </span>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1.5 text-center">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, idx) => (
                <span
                  key={`${d}-${idx}`}
                  className="text-[11px] font-semibold text-on-surface-muted py-1"
                >
                  {d}
                </span>
              ))}

              {/* Dec 1, 2026 starts on Tuesday */}
              <span className="py-1.5" />

              {DECEMBER_CALENDAR_DAYS.map((dayObj) => {
                const isSelected = selectedDay === dayObj.day;
                let styleClass =
                  'bg-surface-container text-on-surface-muted hover:text-on-surface';
                if (dayObj.status === 'present') {
                  styleClass = 'bg-accent-container text-on-accent-container';
                } else if (dayObj.status === 'missed') {
                  styleClass = 'bg-primary-container text-on-primary-container';
                } else if (dayObj.status === 'today') {
                  styleClass = 'bg-primary text-on-primary';
                }

                return (
                  <button
                    key={dayObj.day}
                    type="button"
                    onClick={() => setSelectedDay(dayObj.day)}
                    className={`py-1.5 rounded-lg text-[11px] font-semibold tabular-nums transition-transform cursor-pointer ${styleClass} ${
                      isSelected ? 'ring-2 ring-on-surface ring-offset-1' : ''
                    }`}
                  >
                    {dayObj.day}
                  </button>
                );
              })}
            </div>

            {activeDayInfo && (
              <p className="text-[12px] text-on-surface-muted pt-2 border-t border-outline">
                <span className="font-semibold text-on-surface">
                  Dec {activeDayInfo.day}:
                </span>{' '}
                {activeDayInfo.summary}
              </p>
            )}
          </section>
        </div>

        {/* Attendance History */}
        <section className="w-full lg:col-span-6 flex flex-col gap-2.5">
          <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
            Attendance History
          </h2>
          <div className="bg-surface-card rounded-3xl border border-outline shadow-sm divide-y divide-outline">
            {attendanceRecords.map((rec) => (
              <div
                key={rec.id}
                className="p-4 flex items-center justify-between gap-3"
              >
                <div className="flex flex-col">
                  <span className="font-title text-[16px] leading-[22px] font-semibold text-on-surface">
                    {rec.mealLabel}
                  </span>
                  <span className="text-[12px] text-on-surface-muted tabular-nums">
                    {rec.dateTimeLabel}
                  </span>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                    rec.status === 'Present'
                      ? 'bg-accent-container text-on-accent-container'
                      : 'bg-error-container text-on-error-container'
                  }`}
                >
                  {rec.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </AppShell>
  );
}
