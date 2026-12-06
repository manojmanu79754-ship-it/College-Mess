import React, { useState } from 'react';
import {
  BarChart3,
  Bell,
  CheckCircle2,
  ChevronRight,
  KeyRound,
  LogOut,
  Mail,
  MessageSquareWarning,
  Pencil,
  Phone,
  Star,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StudentAvatar } from '../components/StudentAvatar';
import { useMess } from '../context/MessContext';

export function ProfileScreen() {
  const { student, updateStudent, logout, navigate, unreadCount } = useMess();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const [draftName, setDraftName] = useState(student.name);
  const [draftEmail, setDraftEmail] = useState(student.email);
  const [draftPhone, setDraftPhone] = useState(student.phone);
  const [draftBlock, setDraftBlock] = useState(student.hostelBlock);

  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');

  const openEditModal = () => {
    setDraftName(student.name);
    setDraftEmail(student.email);
    setDraftPhone(student.phone);
    setDraftBlock(student.hostelBlock);
    setEditModalOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudent({
      name: draftName.trim() || student.name,
      email: draftEmail.trim() || student.email,
      phone: draftPhone.trim() || student.phone,
      hostelBlock: draftBlock.trim() || student.hostelBlock,
    });
    setEditModalOpen(false);
    setToastMsg('Student profile updated successfully.');
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordModalOpen(false);
    setCurrentPw('');
    setNewPw('');
    setToastMsg(`Password updated for ${student.usn}.`);
  };

  return (
    <AppShell activeTab="profile">
      {/* Top Header */}
      <header className="px-4 lg:px-0 pt-5 lg:pt-0 pb-3 flex items-center justify-between gap-3">
        <h1 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
          Student Profile
        </h1>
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
          {/* Student Identity Card */}
          <section className="bg-surface-card rounded-3xl p-5 border border-outline shadow-sm flex items-center gap-4">
            <StudentAvatar name={student.name} sizeClass="w-16 h-16" />
            <div className="flex flex-col gap-0.5 min-w-0">
              <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface truncate">
                {student.name}
              </h2>
              <span className="text-[12px] font-semibold text-primary-text tabular-nums">
                USN: {student.usn}
              </span>
              <span className="text-[12px] text-on-surface-muted truncate">
                B.E. {student.department}
              </span>
            </div>
          </section>

          {/* Contact Details */}
          <section className="bg-surface-card rounded-3xl p-4 border border-outline shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary-text shrink-0" aria-hidden="true" />
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold text-on-surface-muted">
                  Email
                </span>
                <span className="text-[14px] text-on-surface truncate">
                  {student.email}
                </span>
              </div>
            </div>
            <div className="border-t border-outline pt-3 flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary-text shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="text-[11px] font-semibold text-on-surface-muted">
                  Phone Number
                </span>
                <span className="text-[14px] text-on-surface tabular-nums">
                  {student.phone}
                </span>
              </div>
            </div>
          </section>

          {toastMsg && (
            <div className="rounded-2xl p-3 bg-accent-container text-on-accent-container flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-semibold">{toastMsg}</span>
            </div>
          )}
        </div>

        <div className="w-full lg:col-span-7 flex flex-col gap-5">
          {/* Campus Mess Services */}
          <section className="bg-surface-card rounded-3xl border border-outline shadow-sm divide-y divide-outline overflow-hidden">
            <button
              type="button"
              onClick={() => navigate('attendance')}
              className="w-full p-4 flex items-center justify-between gap-3 hover:bg-surface-container text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <BarChart3 className="w-[22px] h-[22px] text-primary-text" aria-hidden="true" />
                <span className="font-title text-[16px] font-semibold text-on-surface">
                  Meal Attendance
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-muted" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('feedback')}
              className="w-full p-4 flex items-center justify-between gap-3 hover:bg-surface-container text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Star className="w-[22px] h-[22px] text-primary-text" aria-hidden="true" />
                <span className="font-title text-[16px] font-semibold text-on-surface">
                  Food Feedback
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-muted" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('complaint')}
              className="w-full p-4 flex items-center justify-between gap-3 hover:bg-surface-container text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <MessageSquareWarning
                  className="w-[22px] h-[22px] text-primary-text"
                  aria-hidden="true"
                />
                <span className="font-title text-[16px] font-semibold text-on-surface">
                  Raise a Complaint
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-muted" aria-hidden="true" />
            </button>
          </section>

          {/* Account Settings */}
          <section className="bg-surface-card rounded-3xl border border-outline shadow-sm divide-y divide-outline overflow-hidden">
            <button
              type="button"
              onClick={openEditModal}
              className="w-full p-4 flex items-center justify-between gap-3 hover:bg-surface-container text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Pencil className="w-[22px] h-[22px] text-on-surface" aria-hidden="true" />
                <span className="font-title text-[16px] font-semibold text-on-surface">
                  Edit Profile
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-muted" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setPasswordModalOpen(true)}
              className="w-full p-4 flex items-center justify-between gap-3 hover:bg-surface-container text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <KeyRound className="w-[22px] h-[22px] text-on-surface" aria-hidden="true" />
                <span className="font-title text-[16px] font-semibold text-on-surface">
                  Change Password
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-muted" aria-hidden="true" />
            </button>
          </section>

          {/* Logout */}
          <button
            type="button"
            onClick={logout}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-error-container text-on-error-container text-[14px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            <LogOut className="w-5 h-5" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </main>

      {/* Edit Profile Modal */}
      {editModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditModalOpen(false)}
        >
          <form
            onSubmit={handleSaveProfile}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-surface-card rounded-3xl p-6 border border-outline shadow-lg flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h3 id="edit-profile-title" className="font-title text-[18px] font-semibold">
                Edit Profile
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setEditModalOpen(false)}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold">Student Name</span>
              <input
                type="text"
                required
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                className="min-h-11 px-3.5 py-2 rounded-xl bg-surface border border-outline text-[14px] focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold">Email</span>
              <input
                type="email"
                required
                value={draftEmail}
                onChange={(e) => setDraftEmail(e.target.value)}
                className="min-h-11 px-3.5 py-2 rounded-xl bg-surface border border-outline text-[14px] focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold">Phone Number</span>
              <input
                type="tel"
                required
                value={draftPhone}
                onChange={(e) => setDraftPhone(e.target.value)}
                className="min-h-11 px-3.5 py-2 rounded-xl bg-surface border border-outline text-[14px] focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold">Hostel Block</span>
              <input
                type="text"
                required
                value={draftBlock}
                onChange={(e) => setDraftBlock(e.target.value)}
                className="min-h-11 px-3.5 py-2 rounded-xl bg-surface border border-outline text-[14px] focus:border-primary focus:outline-none"
              />
            </label>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="flex-1 min-h-11 rounded-full bg-surface-container text-on-surface text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 min-h-11 rounded-full bg-primary text-on-primary text-[13px] font-semibold cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Change Password Modal */}
      {passwordModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="change-password-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPasswordModalOpen(false)}
        >
          <form
            onSubmit={handlePasswordChange}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-surface-card rounded-3xl p-6 border border-outline shadow-lg flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h3 id="change-password-title" className="font-title text-[18px] font-semibold">
                Change Password
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setPasswordModalOpen(false)}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold">Current Password</span>
              <input
                type="password"
                required
                value={currentPw}
                onChange={(e) => setCurrentPw(e.target.value)}
                placeholder="Enter current password"
                className="min-h-11 px-3.5 py-2 rounded-xl bg-surface border border-outline text-[14px] focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold">New Password</span>
              <input
                type="password"
                required
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                placeholder="Enter new password"
                className="min-h-11 px-3.5 py-2 rounded-xl bg-surface border border-outline text-[14px] focus:border-primary focus:outline-none"
              />
            </label>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="flex-1 min-h-11 rounded-full bg-surface-container text-on-surface text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 min-h-11 rounded-full bg-primary text-on-primary text-[13px] font-semibold cursor-pointer"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
