/**
 * SystemMaintenance — templates-systemmaintenance.html
 * Full-screen maintenance page with countdown timer, progress bar, live status.
 */
import React, { useState, useEffect, useCallback } from 'react';
import { RefreshCw, LogOut, CheckCircle, Wrench } from 'lucide-react';

// ─── Countdown hook ───────────────────────────────────────────────────────────

function useCountdown(endTime: Date | null) {
  const calc = useCallback(() => {
    if (!endTime) return { h: 0, m: 0, s: 0, diff: -1, pct: 0 };
    const now  = Date.now();
    const diff = endTime.getTime() - now;
    if (diff <= 0) return { h: 0, m: 0, s: 0, diff: 0, pct: 100 };
    const h = Math.floor(diff / 3_600_000);
    const m = Math.floor((diff % 3_600_000) / 60_000);
    const s = Math.floor((diff % 60_000) / 1_000);
    return { h, m, s, diff, pct: 0 };
  }, [endTime]);

  const [tick, setTick] = useState(calc);

  useEffect(() => {
    const id = setInterval(() => setTick(calc()), 1_000);
    return () => clearInterval(id);
  }, [calc]);

  return tick;
}

// ─── Pad helper ───────────────────────────────────────────────────────────────

const pad = (n: number) => String(n).padStart(2, '0');

// ─── SystemMaintenance ────────────────────────────────────────────────────────

interface SystemMaintenanceProps {
  /** ISO string for maintenance end time. If null, no countdown is shown. */
  endTimeISO?: string | null;
  message?: string;
}

export const SystemMaintenance: React.FC<SystemMaintenanceProps> = ({
  endTimeISO = null,
  message = 'The system is under scheduled maintenance. Please check back shortly.',
}) => {
  const endTime = endTimeISO ? new Date(endTimeISO) : null;
  const { h, m, s, diff } = useCountdown(endTime);

  const [statusText, setStatusText]       = useState('Checking maintenance status...');
  const [statusType, setStatusType]       = useState<'checking' | 'active' | 'complete'>('checking');
  const [progressPct, setProgressPct]     = useState(35);
  const [completed, setCompleted]         = useState(false);

  const checkStatus = useCallback(() => {
    setStatusText('Checking maintenance status...');
    setStatusType('checking');
    // Simulate API call
    setTimeout(() => {
      setStatusText('Maintenance in progress. Will check again soon...');
      setStatusType('active');
      setProgressPct(p => Math.min(90, p + 5));
    }, 800);
  }, []);

  // Auto-check every 10 seconds
  useEffect(() => {
    checkStatus();
    const id = setInterval(checkStatus, 10_000);
    return () => clearInterval(id);
  }, [checkStatus]);

  const dotColor = {
    checking: 'bg-amber-400 animate-pulse',
    active:   'bg-amber-400 animate-pulse',
    complete: 'bg-emerald-500',
  }[statusType];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50
      flex items-center justify-center p-4">
      <div className="w-full max-w-[480px] bg-white rounded-2xl border border-gray-200
        shadow-xl overflow-hidden">

        {/* Header band */}
        <div className="bg-gradient-to-r from-[#4361d8] to-[#7c3aed] px-6 py-4 text-white">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest
            opacity-80 mb-1">
            <Wrench size={12}/> System Maintenance
          </div>
          <h1 className="text-[20px] font-black leading-tight">System Under Maintenance</h1>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">

          {/* Message */}
          <p className="text-[13px] text-gray-600 leading-relaxed">{message}</p>
          <p className="text-[11px] text-gray-400">
            We are applying updates to improve stability and performance.
            This page will auto-refresh status and redirect when maintenance ends.
          </p>

          {/* Status meta */}
          <div className="flex gap-4 py-3 px-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="text-[11px]">
              <span className="font-bold text-gray-600">Mode: </span>
              <span className="text-amber-600 font-semibold">Maintenance Enabled</span>
            </div>
            <div className="text-[11px]">
              <span className="font-bold text-gray-600">Scope: </span>
              <span className="text-gray-500">Platform Access</span>
            </div>
          </div>

          {/* Completed chip */}
          {completed && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5
              bg-emerald-50 border border-emerald-300 text-emerald-700 rounded-lg
              text-[12px] font-bold">
              <CheckCircle size={13}/> Maintenance completed
            </div>
          )}

          {/* Countdown */}
          {endTime && diff > 0 && (
            <div>
              <div className="flex items-center gap-3 justify-center mb-3">
                {[{ val: h, label: 'Hours' }, { val: m, label: 'Minutes' }, { val: s, label: 'Seconds' }].map(
                  ({ val, label }) => (
                    <div key={label} className="flex flex-col items-center bg-indigo-50
                      border border-indigo-200 rounded-xl px-4 py-3 min-w-[80px]">
                      <span className="text-[28px] font-black text-[#4361d8] leading-none
                        tabular-nums">
                        {pad(val)}
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider
                        text-indigo-400 mt-1">
                        {label}
                      </span>
                    </div>
                  )
                )}
              </div>

              {/* Progress */}
              <div className="h-[6px] bg-indigo-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#4361d8] rounded-full transition-all duration-1000"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          {/* Live status bar */}
          <div className="flex items-center gap-2 py-2 px-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} />
            <span className="text-[11px] text-gray-600">{statusText}</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={checkStatus}
              className="inline-flex items-center gap-1.5 h-9 px-4 text-[12px]
                font-semibold bg-[#4361d8] hover:bg-[#3451c7] text-white
                rounded-lg transition-colors"
            >
              <RefreshCw size={13}/> Check Now
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 h-9 px-4 text-[12px]
                font-semibold bg-white hover:bg-gray-50 text-gray-700
                border border-gray-300 rounded-lg transition-colors"
            >
              <LogOut size={13}/> Logout
            </button>
          </div>

          {/* Help note */}
          <p className="text-[10px] text-gray-400">
            Status checks run automatically every 10 seconds.
          </p>
        </div>
      </div>
    </div>
  );
};