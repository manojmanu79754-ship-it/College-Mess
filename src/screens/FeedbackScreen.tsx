import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Star } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useMess } from '../context/MessContext';

type RatingKey = 'quality' | 'taste' | 'cleanliness' | 'service';

const RATING_ROWS: Array<{ key: RatingKey; label: string }> = [
  { key: 'quality', label: 'Food Quality' },
  { key: 'taste', label: 'Taste' },
  { key: 'cleanliness', label: 'Cleanliness' },
  { key: 'service', label: 'Service' },
];

export function FeedbackScreen() {
  const { submitFeedback, goBack } = useMess();
  const [ratings, setRatings] = useState<Record<RatingKey, number>>({
    quality: 4,
    taste: 5,
    cleanliness: 4,
    service: 4,
  });
  const [comments, setComments] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitFeedback({
      ...ratings,
      comments: comments.trim(),
    });
    setSubmitted(true);
    setComments('');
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
            Food Feedback
          </h1>
          <p className="text-[12px] leading-[16px] text-on-surface-muted">
            Help us improve daily mess meals
          </p>
        </div>
      </header>

      <main className="px-4 lg:px-0 max-w-xl">
        <form
          onSubmit={handleSubmit}
          className="bg-surface-card rounded-3xl p-5 border border-outline shadow-sm flex flex-col gap-5"
        >
          {/* Rating Rows */}
          <div className="flex flex-col gap-4">
            {RATING_ROWS.map((row) => (
              <div key={row.key} className="flex items-center justify-between gap-2">
                <span className="font-title text-[16px] font-semibold text-on-surface">
                  {row.label}
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((starVal) => {
                    const active = starVal <= ratings[row.key];
                    return (
                      <button
                        key={starVal}
                        type="button"
                        aria-label={`${row.label}: ${starVal} star${starVal > 1 ? 's' : ''}`}
                        onClick={() => {
                          setRatings((prev) => ({ ...prev, [row.key]: starVal }));
                          setSubmitted(false);
                        }}
                        className="p-0.5 cursor-pointer transition-transform active:scale-90"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            active
                              ? 'text-primary fill-primary'
                              : 'text-outline fill-outline'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Feedback Text Area */}
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-on-surface">
              Additional Comments
            </span>
            <textarea
              rows={4}
              value={comments}
              onChange={(e) => {
                setComments(e.target.value);
                setSubmitted(false);
              }}
              placeholder="Share what you liked or what can be improved..."
              className="w-full p-3.5 rounded-xl bg-surface border border-outline text-[14px] text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-full bg-primary text-on-primary text-[14px] font-semibold shadow-sm transition-transform active:scale-[0.98] hover:brightness-[0.98] cursor-pointer"
          >
            Submit Feedback
          </button>

          {submitted && (
            <div className="rounded-2xl p-3 bg-accent-container text-on-accent-container flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-semibold">
                Thank you! Your feedback was shared with the mess committee.
              </span>
            </div>
          )}
        </form>
      </main>
    </AppShell>
  );
}
