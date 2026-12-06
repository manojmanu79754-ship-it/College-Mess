import { useState } from 'react';
import { Bell, CheckCircle2, CreditCard, ReceiptText, X } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useMess } from '../context/MessContext';
import type { PaymentTransaction } from '../types';

export function PaymentScreen() {
  const { messBalance, pendingDue, payments, student, payPendingDues, navigate, unreadCount } =
    useMess();
  const [recentPaidTxn, setRecentPaidTxn] = useState<PaymentTransaction | null>(null);
  const [selectedReceipt, setSelectedReceipt] = useState<PaymentTransaction | null>(null);

  const handlePayNow = () => {
    const txn = payPendingDues();
    setRecentPaidTxn(txn);
  };

  return (
    <AppShell activeTab="payment">
      {/* Top Header */}
      <header className="px-4 lg:px-0 pt-5 lg:pt-0 pb-3 flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-[12px] leading-[16px] text-on-surface-muted">
            Mess Wallet &amp; Dues
          </span>
          <h1 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
            Mess Payments
          </h1>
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

      <main className="px-4 lg:px-0 flex flex-col lg:grid lg:grid-cols-12 gap-5 items-start">
        <div className="w-full lg:col-span-5 flex flex-col gap-5">
          {/* Current Mess Balance Card */}
          <article className="bg-surface-card rounded-3xl p-5 border border-outline shadow-sm flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[12px] font-semibold text-on-surface-muted">
                  Current Mess Balance
                </span>
                <p className="font-display text-[28px] leading-[34px] font-bold text-on-surface tabular-nums mt-0.5">
                  ₹{messBalance.toLocaleString('en-IN')}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-accent-container text-on-accent-container text-[11px] font-semibold">
                Active Plan
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-outline">
              <div className="flex flex-col">
                <span className="text-[12px] text-on-surface-muted">Monthly Mess Fee</span>
                <span className="font-title text-[16px] font-semibold text-on-surface tabular-nums">
                  ₹3,500 / mo
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[12px] text-on-surface-muted">Pending Payment</span>
                <span
                  className={`font-title text-[16px] font-semibold tabular-nums ${
                    pendingDue > 0 ? 'text-primary-text' : 'text-accent-text'
                  }`}
                >
                  ₹{pendingDue.toLocaleString('en-IN')} due
                </span>
              </div>
            </div>
          </article>

          {/* Pending Dues Action Card */}
          {pendingDue > 0 && (
            <article className="bg-primary-container rounded-3xl p-4 border border-outline flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold text-on-primary-container">
                    Due by 10 Dec 2026
                  </span>
                  <h2 className="font-title text-[16px] font-semibold text-on-primary-container">
                    January Mess Advance
                  </h2>
                </div>
                <span className="font-title text-[18px] font-semibold text-on-primary-container tabular-nums">
                  ₹{pendingDue.toLocaleString('en-IN')}
                </span>
              </div>
              <button
                type="button"
                onClick={handlePayNow}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-primary text-on-primary text-[14px] font-semibold shadow-sm transition-transform active:scale-[0.98] hover:brightness-[0.98] cursor-pointer"
              >
                <CreditCard className="w-5 h-5" aria-hidden="true" />
                <span>Pay ₹{pendingDue.toLocaleString('en-IN')} Now</span>
              </button>
            </article>
          )}

          {/* Payment Success Notice */}
          {recentPaidTxn && (
            <div className="rounded-2xl p-3.5 bg-accent-container text-on-accent-container flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-semibold">
                Payment of ₹{recentPaidTxn.amount.toLocaleString('en-IN')} successful! Receipt{' '}
                {recentPaidTxn.txnId} generated.
              </span>
            </div>
          )}
        </div>

        {/* Payment History */}
        <section className="w-full lg:col-span-7 flex flex-col gap-3">
          <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
            Payment History
          </h2>

          <div className="flex flex-col gap-3">
            {payments.map((txn) => (
              <article
                key={txn.id}
                className="bg-surface-card rounded-2xl p-4 border border-outline shadow-sm flex flex-col gap-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-title text-[16px] leading-[22px] font-semibold text-on-surface">
                      {txn.title}
                    </h3>
                    <p className="text-[12px] text-on-surface-muted tabular-nums">
                      {txn.dateLabel} · {txn.method} {txn.txnId}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="font-title text-[16px] font-semibold text-on-surface tabular-nums">
                      ₹{txn.amount.toLocaleString('en-IN')}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-accent-container text-on-accent-container text-[11px] font-semibold">
                      {txn.status}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-end pt-2 border-t border-outline">
                  <button
                    type="button"
                    onClick={() => setSelectedReceipt(txn)}
                    className="inline-flex items-center gap-1.5 text-primary-text text-[12px] font-semibold hover:underline cursor-pointer"
                  >
                    <ReceiptText className="w-[18px] h-[18px]" aria-hidden="true" />
                    <span>View Receipt</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* In-App Receipt Modal */}
      {selectedReceipt && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="receipt-modal-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedReceipt(null)}
        >
          <div
            className="w-full max-w-sm bg-surface-card rounded-3xl p-6 border border-outline shadow-lg flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ReceiptText className="w-5 h-5 text-primary-text" aria-hidden="true" />
                <h3
                  id="receipt-modal-title"
                  className="font-title text-[17px] font-semibold text-on-surface"
                >
                  Payment Receipt
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close receipt"
                onClick={() => setSelectedReceipt(null)}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-2xl bg-surface p-4 border border-outline flex flex-col gap-2.5 text-[13px]">
              <div className="flex justify-between">
                <span className="text-on-surface-muted">Transaction ID</span>
                <span className="font-semibold text-on-surface tabular-nums">
                  {selectedReceipt.txnId}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-muted">Student</span>
                <span className="font-semibold text-on-surface">{student.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-muted">USN</span>
                <span className="font-semibold text-on-surface tabular-nums">
                  {student.usn}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-muted">Description</span>
                <span className="font-semibold text-on-surface">{selectedReceipt.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-muted">Payment Date</span>
                <span className="font-semibold text-on-surface tabular-nums">
                  {selectedReceipt.dateLabel}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-outline">
                <span className="font-semibold text-on-surface">Amount Paid</span>
                <span className="font-title text-[16px] font-bold text-accent-text tabular-nums">
                  ₹{selectedReceipt.amount.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedReceipt(null)}
              className="w-full min-h-[44px] rounded-full bg-primary text-on-primary text-[14px] font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
