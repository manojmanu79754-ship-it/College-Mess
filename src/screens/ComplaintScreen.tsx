import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useMess } from '../context/MessContext';
import type { ComplaintTicket } from '../types';

const COMPLAINT_CATEGORIES = [
  'Food Hygiene',
  'Meal Timing',
  'Billing Issue',
  'Staff Behaviour',
];

export function ComplaintScreen() {
  const { complaints, submitComplaint, goBack } = useMess();
  const [selectedCategory, setSelectedCategory] = useState(COMPLAINT_CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [lastTicket, setLastTicket] = useState<ComplaintTicket | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    const ticket = submitComplaint(selectedCategory, description);
    setLastTicket(ticket);
    setDescription('');
  };

  return (
    <AppShell showBottomNav={false}>
      {/* Top Contextual Header */}
      <header className="px-4 lg:px-0 pt-5 lg:pt-0 pb-3 flex items-center gap-3">
        <button
          type="button"
          onClick={() => goBack('profile')}
          aria-label="Back to Profile"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card text-on-surface border border-outline shadow-sm shrink-0 hover:bg-surface-container cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <div className="flex flex-col">
          <h1 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
            Raise a Complaint
          </h1>
          <p className="text-[12px] leading-[16px] text-on-surface-muted">
            Direct escalation to Hostel Mess Warden
          </p>
        </div>
      </header>

      <main className="px-4 lg:px-0 flex flex-col lg:grid lg:grid-cols-12 gap-5 items-start">
        <form
          onSubmit={handleSubmit}
          className="w-full lg:col-span-6 bg-surface-card rounded-3xl p-5 border border-outline shadow-sm flex flex-col gap-4"
        >
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-on-surface">
              Complaint Category
            </span>
            <div className="flex flex-wrap gap-2">
              {COMPLAINT_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 min-h-[38px] rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface border border-outline text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-on-surface">
              Description
            </span>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue with date, meal slot, and dining hall..."
              className="w-full p-3.5 rounded-xl bg-surface border border-outline text-[14px] text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-full bg-primary text-on-primary text-[14px] font-semibold shadow-sm transition-transform active:scale-[0.98] hover:brightness-[0.98] cursor-pointer"
          >
            Submit Complaint
          </button>

          {lastTicket && (
            <div className="rounded-2xl p-3 bg-accent-container text-on-accent-container flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-semibold">
                Ticket {lastTicket.ticketCode} logged. Warden will respond within 24h.
              </span>
            </div>
          )}
        </form>

        {/* Previous Complaints */}
        <section className="w-full lg:col-span-6 flex flex-col gap-3">
          <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
            Previous Complaints
          </h2>

          <div className="flex flex-col gap-3">
            {complaints.map((ticket) => (
              <article
                key={ticket.id}
                className="bg-surface-card rounded-2xl p-4 border border-outline shadow-sm flex flex-col gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        ticket.status === 'In Progress'
                          ? 'text-primary-text'
                          : 'text-on-surface-muted'
                      }`}
                    >
                      {ticket.ticketCode} · {ticket.dateLabel}
                    </span>
                    <h3 className="font-title text-[16px] leading-[22px] font-semibold text-on-surface">
                      {ticket.title}
                    </h3>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                      ticket.status === 'Resolved'
                        ? 'bg-accent-container text-on-accent-container'
                        : 'bg-warning-container text-on-warning-container'
                    }`}
                  >
                    {ticket.status}
                  </span>
                </div>
                <p className="text-[12px] leading-[16px] text-on-surface-muted">
                  {ticket.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </AppShell>
  );
}
