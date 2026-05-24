import React, { useState } from 'react';
import {
  X, Home, ChevronRight, Search,
  Mail, LogOut, Eye, EyeOff,
  Check, Lock, User, Shield,
  Globe, ArrowRight, ChevronDown,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// TOGGLE  (matches screenshot exactly: 42×24px pill)
// ─────────────────────────────────────────────────────────────────────────────

const Toggle: React.FC<{
  checked:  boolean;
  onChange: (v: boolean) => void;
}> = ({ checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    style={{ width: 42, height: 24, borderRadius: 12 }}
    className={`relative shrink-0 cursor-pointer transition-colors duration-200
      focus:outline-none ${checked ? 'bg-[#4361d8]' : 'bg-gray-300'}`}
  >
    <span
      style={{
        width: 18, height: 18, borderRadius: 9,
        top: 3,
        left: checked ? 21 : 3,
        transition: 'left 0.2s',
      }}
      className="absolute bg-white shadow-sm"
    />
  </button>
);

// ─────────────────────────────────────────────────────────────────────────────
// PASSWORD INPUT  (input + eye toggle)
// ─────────────────────────────────────────────────────────────────────────────

const PasswordInput: React.FC<{ placeholder: string }> = ({ placeholder }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        type={show ? 'text' : 'password'}
        placeholder={placeholder}
        className="w-full h-[38px] px-3 pr-10 text-[13px] text-gray-800
          border border-gray-200 rounded-[5px] placeholder-gray-400
          focus:outline-none focus:border-[#4361d8]
          focus:ring-1 focus:ring-[#4361d8]/20 bg-white"
      />
      <button
        type="button"
        onClick={() => setShow(s => !s)}
        className="absolute right-3 top-1/2 -translate-y-1/2
          text-gray-400 hover:text-gray-600 transition-colors"
      >
        {show ? <EyeOff size={15} /> : <Eye size={15} />}
      </button>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// FORM INPUT  (label + text input)
// ─────────────────────────────────────────────────────────────────────────────

const FormInput: React.FC<{
  label:       string;
  value:       string;
  onChange:    (v: string) => void;
  type?:       string;
  placeholder?: string;
}> = ({ label, value, onChange, type = 'text', placeholder }) => (
  <div className="flex flex-col gap-[6px]">
    <label className="text-[12px] font-medium text-gray-600">{label}</label>
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="h-[38px] px-3 text-[13px] text-gray-800 bg-white
        border border-gray-200 rounded-[5px] placeholder-gray-400
        focus:outline-none focus:border-[#4361d8]
        focus:ring-1 focus:ring-[#4361d8]/20 transition-colors"
    />
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// PRIMARY BUTTON  (blue, with icon)
// ─────────────────────────────────────────────────────────────────────────────

const PrimaryBtn: React.FC<{
  icon:     React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
}> = ({ icon, children, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex items-center gap-[7px] h-[36px] px-4
      text-[13px] font-semibold text-white bg-[#4361d8]
      hover:bg-[#3451c7] rounded-[5px] transition-colors"
  >
    {icon}
    {children}
  </button>
);

// ─────────────────────────────────────────────────────────────────────────────
// SECTION CARD  (white card with colored icon header)
// ─────────────────────────────────────────────────────────────────────────────

const SectionCard: React.FC<{
  iconBg:   string;          // Tailwind bg class  e.g. "bg-[#4361d8]"
  icon:     React.ReactNode;
  title:    string;
  subtitle: string;
  children: React.ReactNode;
}> = ({ iconBg, icon, title, subtitle, children }) => (
  <div className="bg-white rounded-[8px] overflow-hidden">
    {/* Header row */}
    <div className="flex items-center gap-[14px] px-6 py-5 border-b border-gray-100">
      <div className={`flex items-center justify-center w-[38px] h-[38px]
        rounded-full shrink-0 ${iconBg}`}>
        {icon}
      </div>
      <div>
        <p className="text-[15px] font-bold text-gray-800 leading-tight">{title}</p>
        <p className="text-[12px] text-gray-500 mt-[2px]">{subtitle}</p>
      </div>
    </div>
    {/* Body */}
    <div className="px-6 py-5">{children}</div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// PROFILE CARD  (left sticky panel, 220px wide)
// ─────────────────────────────────────────────────────────────────────────────

const ProfileCard: React.FC = () => {
  const [superMode, setSuperMode] = useState(false);

  return (
    <div
      className="flex flex-col bg-white rounded-[8px] overflow-hidden
        sticky top-5 self-start"
      style={{ width: 220, minHeight: 520 }}
    >
      {/* ── Blue top band + orange avatar ─────────────────────────────── */}
      <div
        className="flex items-center justify-center shrink-0"
        style={{ height: 108, background: '#4361d8' }}
      >
        <div
          className="flex items-center justify-center bg-orange-500 shadow-md"
          style={{ width: 78, height: 78, borderRadius: 12 }}
        >
          {/* Person silhouette */}
          <svg viewBox="0 0 24 24" fill="white" width={40} height={40}>
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
          </svg>
        </div>
      </div>

      {/* ── Name + badge + email ──────────────────────────────────────── */}
      <div className="flex flex-col items-center px-4 pt-4 pb-4 border-b border-gray-100">
        <p className="text-[16px] font-bold text-gray-800">System Admin</p>
        <span
          className="mt-[6px] px-4 py-[3px] text-[10px] font-bold
            text-white bg-[#4361d8] rounded-full tracking-wide uppercase"
        >
          PRO USER
        </span>
        <div className="flex items-center gap-[5px] mt-[10px]">
          <Mail size={11} className="text-[#4361d8] shrink-0" />
          <span className="text-[11px] text-gray-500 truncate">
            iamroshandamor@gmail.com
          </span>
        </div>
      </div>

      {/* ── Member since ─────────────────────────────────────────────── */}
      <div className="flex flex-col items-center px-4 py-4 border-b border-gray-100">
        <p className="text-[14px] font-bold text-gray-800">Feb 2026</p>
        <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-[0.12em] mt-[3px]">
          Member Since
        </p>
      </div>

      {/* ── Spacer (pushes super mode + logout to bottom) ────────────── */}
      <div className="flex-1" />

      {/* ── Super Mode toggle ─────────────────────────────────────────── */}
      <div className="px-4 py-4 border-t border-gray-100">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[12px] font-semibold text-[#4361d8] leading-tight">
              Turn On Super Mode
            </p>
            <p className="text-[10px] text-gray-400 mt-[3px] leading-tight">
              Assigned (700 MB) but currently off
            </p>
          </div>
          <Toggle checked={superMode} onChange={setSuperMode} />
        </div>
      </div>

      {/* ── Logout ───────────────────────────────────────────────────── */}
      <div className="px-4 pb-4">
        <button
          type="button"
          className="w-full flex items-center justify-center gap-[6px]
            h-[36px] bg-white text-red-500 border border-red-400
            rounded-[5px] text-[13px] font-semibold
            hover:bg-red-50 transition-colors"
        >
          <LogOut size={13} />
          Logout
        </button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// SETTINGS PAGE
// ─────────────────────────────────────────────────────────────────────────────

export const Settings: React.FC = () => {
  // Profile form
  const [firstName, setFirstName] = useState('System');
  const [lastName,  setLastName]  = useState('Admin');
  const [username,  setUsername]  = useState('iamroshandamor');
  const [email,     setEmail]     = useState('iamroshandamor@gmail.com');
  const [phone,     setPhone]     = useState('09179924975');

  // Security
  const [twoFactor,   setTwoFactor]   = useState(false);
  const [loginNotify, setLoginNotify] = useState(true);
  const [timeout,     setTimeout_]    = useState('10080');

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white">

      {/* ══════════════════════════════════════════════════════════════
          TOPBAR
          X  ⌂ Home › Settings          🔍 Search ID cards…  Ctrl+K
      ══════════════════════════════════════════════════════════════ */}
      <header
        className="flex items-center shrink-0 bg-white border-b border-gray-200
          px-3 gap-2"
        style={{ height: 42 }}
      >
        {/* X button */}
        <button
          type="button"
          className="flex items-center justify-center w-6 h-6 rounded
            text-gray-500 hover:bg-gray-100 transition-colors shrink-0"
        >
          <X size={13} strokeWidth={2.5} />
        </button>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-[5px] flex-1 text-[11px]">
          <a
            href="#"
            className="flex items-center gap-[4px] text-gray-500
              hover:text-[#4361d8] transition-colors"
          >
            <Home size={11} />
            Home
          </a>
          <ChevronRight size={10} className="text-gray-400" />
          <span className="font-semibold text-gray-800">Settings</span>
        </nav>

        {/* Search */}
        <button
          type="button"
          className="inline-flex items-center gap-[6px] h-[27px] px-3
            text-[11px] text-gray-400 bg-white border border-gray-200
            rounded hover:border-gray-300 transition-colors ml-auto"
        >
          <Search size={11} />
          <span>Search ID cards...</span>
          <kbd
            className="ml-1 px-[5px] py-[2px] text-[9px] font-mono
              bg-gray-100 border border-gray-300 rounded text-gray-500"
          >
            Ctrl+K
          </kbd>
        </button>
      </header>

      {/* ══════════════════════════════════════════════════════════════
          CONTENT AREA
      ══════════════════════════════════════════════════════════════ */}
      <div
        className="flex-1 min-h-0 overflow-y-auto"
        style={{ background: '#f3f4f8' }}
      >
        <div className="flex gap-5 p-5 min-h-full">

          {/* ── LEFT: Profile Card (220px, sticky) ─────────────────── */}
          <ProfileCard />

          {/* ── RIGHT: Settings Sections ───────────────────────────── */}
          <div className="flex-1 min-w-0 flex flex-col gap-[18px]">

            {/* ──────────────────────────────────────────────────────
                1. Profile Information
            ────────────────────────────────────────────────────── */}
            <SectionCard
              iconBg="bg-[#4361d8]"
              icon={<User size={17} className="text-white" />}
              title="Profile Information"
              subtitle="Update your personal details"
            >
              <div className="flex flex-col gap-4">
                {/* First Name + Last Name */}
                <div className="grid grid-cols-2 gap-5">
                  <FormInput
                    label="First Name"
                    value={firstName}
                    onChange={setFirstName}
                  />
                  <FormInput
                    label="Last Name"
                    value={lastName}
                    onChange={setLastName}
                  />
                </div>

                {/* Username + Email */}
                <div className="grid grid-cols-2 gap-5">
                  <FormInput
                    label="Username"
                    value={username}
                    onChange={setUsername}
                  />
                  <FormInput
                    label="Email Address"
                    value={email}
                    onChange={setEmail}
                    type="email"
                  />
                </div>

                {/* Phone (left half only) */}
                <div className="grid grid-cols-2 gap-5">
                  <FormInput
                    label="Phone Number"
                    value={phone}
                    onChange={setPhone}
                    type="tel"
                  />
                  {/* Right cell intentionally empty */}
                  <div />
                </div>

                {/* Save Changes */}
                <div className="mt-1">
                  <PrimaryBtn icon={<Check size={14} />}>
                    Save Changes
                  </PrimaryBtn>
                </div>
              </div>
            </SectionCard>

            {/* ──────────────────────────────────────────────────────
                2. Change Password
            ────────────────────────────────────────────────────── */}
            <SectionCard
              iconBg="bg-emerald-500"
              icon={<Lock size={17} className="text-white" />}
              title="Change Password"
              subtitle="Update your password to keep your account secure"
            >
              <div className="flex flex-col gap-4">
                {/* Current Password — full width */}
                <div className="flex flex-col gap-[6px]">
                  <label className="text-[12px] font-medium text-gray-600">
                    Current Password
                  </label>
                  <PasswordInput placeholder="Enter current password" />
                </div>

                {/* New + Confirm — two cols */}
                <div className="grid grid-cols-2 gap-5">
                  <div className="flex flex-col gap-[6px]">
                    <label className="text-[12px] font-medium text-gray-600">
                      New Password
                    </label>
                    <PasswordInput placeholder="Enter new password" />
                  </div>
                  <div className="flex flex-col gap-[6px]">
                    <label className="text-[12px] font-medium text-gray-600">
                      Confirm New Password
                    </label>
                    <PasswordInput placeholder="Confirm new password" />
                  </div>
                </div>

                {/* Update Password */}
                <div className="mt-1">
                  <PrimaryBtn icon={<Lock size={13} />}>
                    Update Password
                  </PrimaryBtn>
                </div>
              </div>
            </SectionCard>

            {/* ──────────────────────────────────────────────────────
                3. Security Settings
            ────────────────────────────────────────────────────── */}
            <SectionCard
              iconBg="bg-orange-500"
              icon={<Shield size={17} className="text-white" />}
              title="Security Settings"
              subtitle="Manage your account security preferences"
            >
              <div className="divide-y divide-gray-100">

                {/* Two-Factor Authentication */}
                <div className="flex items-center justify-between py-[14px] first:pt-0">
                  <div>
                    <p className="text-[13px] font-semibold text-gray-800">
                      Two-Factor Authentication
                    </p>
                    <p className="text-[12px] text-gray-500 mt-[2px]">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Toggle checked={twoFactor} onChange={setTwoFactor} />
                </div>

                {/* Login Notifications */}
                <div className="flex items-center justify-between py-[14px]">
                  <div>
                    <p className="text-[13px] font-semibold text-gray-800">
                      Login Notifications
                    </p>
                    <p className="text-[12px] text-gray-500 mt-[2px]">
                      Get notified when someone logs into your account
                    </p>
                  </div>
                  <Toggle checked={loginNotify} onChange={setLoginNotify} />
                </div>

                {/* Session Timeout */}
                <div className="flex items-center justify-between py-[14px] last:pb-0">
                  <div>
                    <p className="text-[13px] font-semibold text-gray-800">
                      Session Timeout
                    </p>
                    <p className="text-[12px] text-gray-500 mt-[2px]">
                      Automatically logout after inactivity
                    </p>
                  </div>
                  {/* Dropdown — matches screenshot: "7 days (default) ▾" */}
                  <div className="relative">
                    <select
                      value={timeout}
                      onChange={e => setTimeout_(e.target.value)}
                      className="appearance-none h-[36px] pl-3 pr-8 text-[12px]
                        font-medium bg-white border border-gray-200 rounded-[5px]
                        text-gray-700 focus:outline-none focus:border-[#4361d8]
                        cursor-pointer"
                      style={{ minWidth: 164 }}
                    >
                      <option value="1440">1 day</option>
                      <option value="2880">2 days</option>
                      <option value="10080">7 days (default)</option>
                      <option value="21600">15 days</option>
                      <option value="43200">30 days</option>
                    </select>
                    <ChevronDown
                      size={13}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2
                        text-gray-500 pointer-events-none"
                    />
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* ──────────────────────────────────────────────────────
                4. Website Management
            ────────────────────────────────────────────────────── */}
            <SectionCard
              iconBg="bg-[#4361d8]"
              icon={<Globe size={17} className="text-white" />}
              title="Website Management"
              subtitle="Manage your public website content and settings"
            >
              {/* Website Dashboard row */}
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-gray-800">
                    Website Dashboard
                  </p>
                  <p className="text-[12px] text-gray-500 mt-[4px] leading-[1.6]">
                    Access the complete website management dashboard where you can
                    manage business details, client logos, portfolio, testimonials,
                    and contacts.
                  </p>
                </div>
                <div className="shrink-0 pt-[2px]">
                  <PrimaryBtn icon={<ArrowRight size={13} />}>
                    Open Dashboard
                  </PrimaryBtn>
                </div>
              </div>
            </SectionCard>

            {/* Bottom spacer */}
            <div className="h-2" />
          </div>
        </div>
      </div>
    </div>
  );
};