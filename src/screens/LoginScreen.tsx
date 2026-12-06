import React, { useState } from 'react';
import { BadgeCheck, Eye, EyeOff, Lock, Utensils } from 'lucide-react';
import { FoodImage } from '../components/FoodImage';
import { useMess } from '../context/MessContext';
import { IMAGES } from '../data/initialData';

export function LoginScreen() {
  const { login, navigate, student } = useMess();
  const [usn, setUsn] = useState(student.usn || '1MS23CS042');
  const [password, setPassword] = useState('campus2026');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usn.trim() || !password.trim()) return;
    login(usn);
  };

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex items-center justify-center px-4 py-6">
      <main className="w-full max-w-[393px] lg:max-w-4xl mx-auto flex flex-col lg:grid lg:grid-cols-2 lg:gap-8 lg:items-stretch justify-between gap-5">
        {/* Hero Food Image + Heading */}
        <section className="flex flex-col gap-4 lg:justify-between">
          <div className="relative w-full h-44 lg:h-full lg:min-h-[320px] rounded-3xl overflow-hidden border border-outline shadow-sm">
            <FoodImage
              src={IMAGES.masalaDosa}
              alt="South Indian breakfast spread"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-card shadow-sm">
              <Utensils className="w-4 h-4 text-primary-text" aria-hidden="true" />
              <span className="text-[12px] font-semibold text-on-surface">
                Campus Mess
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1 px-1 lg:hidden">
            <h1 className="font-headline text-[24px] leading-[30px] font-bold text-on-surface">
              Welcome back!
            </h1>
            <p className="text-[14px] leading-[20px] text-on-surface-muted">
              Sign in with your student USN to book meals and check today&apos;s menu.
            </p>
          </div>
        </section>

        {/* Login Form Card */}
        <div className="flex flex-col justify-center gap-4">
          <div className="hidden lg:flex flex-col gap-1 px-1">
            <h1 className="font-headline text-[28px] leading-[34px] font-bold text-on-surface">
              Welcome back!
            </h1>
            <p className="text-[14px] leading-[20px] text-on-surface-muted">
              Sign in with your student USN to book meals and check today&apos;s menu.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-surface-card rounded-3xl p-5 border border-outline shadow-sm flex flex-col gap-4"
          >
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-on-surface">
                Student USN
              </span>
              <div className="relative flex items-center">
                <BadgeCheck
                  className="w-5 h-5 text-on-surface-muted absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  required
                  value={usn}
                  onChange={(e) => setUsn(e.target.value)}
                  placeholder="e.g. 1MS23CS042"
                  className="w-full min-h-[48px] pl-11 pr-4 py-3 rounded-xl bg-surface border border-outline text-[14px] text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-on-surface">
                Password
              </span>
              <div className="relative flex items-center">
                <Lock
                  className="w-5 h-5 text-on-surface-muted absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="w-full min-h-[48px] pl-11 pr-11 py-3 rounded-xl bg-surface border border-outline text-[14px] text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-2 w-9 h-9 flex items-center justify-center rounded-full text-on-surface-muted hover:text-on-surface cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Eye className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </label>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setForgotSent(true)}
                className="text-[12px] font-semibold text-primary-text hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            {forgotSent && (
              <p className="px-3 py-2 rounded-xl bg-primary-container text-on-primary-container text-[12px]">
                Password reset link sent to {student.email}.
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 rounded-full bg-primary text-on-primary text-[14px] font-semibold shadow-sm transition-transform active:scale-[0.98] hover:brightness-[0.98] cursor-pointer"
            >
              <span>Login to Campus Mess</span>
            </button>
          </form>

          {/* Register Footer */}
          <footer className="flex items-center justify-center gap-1.5 py-2">
            <span className="text-[14px] text-on-surface-muted">
              Don&apos;t have a mess account?
            </span>
            <button
              type="button"
              onClick={() => navigate('register')}
              className="text-[14px] font-semibold text-primary-text hover:underline cursor-pointer"
            >
              Register
            </button>
          </footer>
        </div>
      </main>
    </div>
  );
}
