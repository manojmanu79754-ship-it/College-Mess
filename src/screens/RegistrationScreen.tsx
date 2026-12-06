import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  GraduationCap,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useMess } from '../context/MessContext';

const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Information Science & Engineering',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
];

export function RegistrationScreen() {
  const { register, navigate } = useMess();
  const [name, setName] = useState('');
  const [usn, setUsn] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please verify both password fields.');
      return;
    }
    setErrorMsg('');
    register({
      name: name.trim() || 'Manoj Kumar',
      usn: usn.trim().toUpperCase() || '1MS23CS042',
      email: email.trim() || 'manoj.cs23@campus.edu',
      phone: phone.trim() || '+91 98765 43210',
      department,
      hostelBlock: 'Hostel Block B',
    });
  };

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface px-4 py-5">
      <main className="w-full max-w-[393px] lg:max-w-xl mx-auto flex flex-col gap-5">
        {/* Top Back Bar */}
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('login')}
            aria-label="Back to login"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card text-on-surface border border-outline shadow-sm shrink-0 hover:bg-surface-container cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex flex-col">
            <h1 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
              Create Account
            </h1>
            <p className="text-[12px] leading-[16px] text-on-surface-muted">
              Join Campus Mess for daily meal bookings
            </p>
          </div>
        </header>

        {/* Registration Form Card */}
        <form
          onSubmit={handleSubmit}
          className="bg-surface-card rounded-3xl p-5 border border-outline shadow-sm flex flex-col gap-3.5"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold text-on-surface">
                Student Name
              </span>
              <div className="relative flex items-center">
                <User
                  className="w-5 h-5 text-on-surface-muted absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Manoj Kumar"
                  className="w-full min-h-12 pl-11 pr-4 py-2.5 rounded-xl bg-surface border border-outline text-[14px] text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold text-on-surface">
                USN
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
                  placeholder="1MS23CS042"
                  className="w-full min-h-12 pl-11 pr-4 py-2.5 rounded-xl bg-surface border border-outline text-[14px] text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </div>
            </label>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold text-on-surface">
                Email
              </span>
              <div className="relative flex items-center">
                <Mail
                  className="w-5 h-5 text-on-surface-muted absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  required
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="manoj.cs23@campus.edu"
                  className="w-full min-h-12 pl-11 pr-4 py-2.5 rounded-xl bg-surface border border-outline text-[14px] text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold text-on-surface">
                Phone Number
              </span>
              <div className="relative flex items-center">
                <Phone
                  className="w-5 h-5 text-on-surface-muted absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="tel"
                  required
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full min-h-12 pl-11 pr-4 py-2.5 rounded-xl bg-surface border border-outline text-[14px] text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </div>
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="text-[12px] font-semibold text-on-surface">
              Department
            </span>
            <div className="relative flex items-center">
              <GraduationCap
                className="w-5 h-5 text-on-surface-muted absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full min-h-12 pl-11 pr-8 py-2.5 rounded-xl bg-surface border border-outline text-[14px] text-on-surface focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          </label>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold text-on-surface">
                Password
              </span>
              <div className="relative flex items-center">
                <Lock
                  className="w-5 h-5 text-on-surface-muted absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password"
                  className="w-full min-h-12 pl-11 pr-4 py-2.5 rounded-xl bg-surface border border-outline text-[14px] text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold text-on-surface">
                Confirm Password
              </span>
              <div className="relative flex items-center">
                <ShieldCheck
                  className="w-5 h-5 text-on-surface-muted absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full min-h-12 pl-11 pr-4 py-2.5 rounded-xl bg-surface border border-outline text-[14px] text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
                />
              </div>
            </label>
          </div>

          {errorMsg && (
            <p className="px-3 py-2 rounded-xl bg-error-container text-on-error-container text-[12px] font-medium">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center min-h-12 px-6 py-3 mt-1 rounded-full bg-primary text-on-primary text-[14px] font-semibold shadow-sm transition-transform active:scale-[0.98] hover:brightness-[0.98] cursor-pointer"
          >
            Register Account
          </button>
        </form>

        <footer className="flex items-center justify-center gap-1.5 pb-4">
          <span className="text-[14px] text-on-surface-muted">
            Already registered?
          </span>
          <button
            type="button"
            onClick={() => navigate('login')}
            className="text-[14px] font-semibold text-primary-text hover:underline cursor-pointer"
          >
            Login
          </button>
        </footer>
      </main>
    </div>
  );
}
