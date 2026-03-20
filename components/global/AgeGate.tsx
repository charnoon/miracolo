"use client";

import { useState, useEffect, type ReactNode } from "react";
import { Logo } from "./Logo";

const VERIFIED_KEY = "miracolo-age-verified";
const SESSION_HOURS = 24;

function isVerified(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const stored = localStorage.getItem(VERIFIED_KEY);
    if (!stored) return false;
    const { timestamp } = JSON.parse(stored);
    const expiry = timestamp + SESSION_HOURS * 60 * 60 * 1000;
    return Date.now() < expiry;
  } catch {
    return false;
  }
}

function setVerified() {
  if (typeof window === "undefined") return;
  localStorage.setItem(VERIFIED_KEY, JSON.stringify({ timestamp: Date.now() }));
}

export function AgeGate({ children }: { children: ReactNode }) {
  const [verified, setVerifiedState] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setVerifiedState(isVerified());
  }, []);

  const handleVerify = () => {
    setVerified();
    setVerifiedState(true);
  };

  if (!mounted) return null;
  if (verified) return <>{children}</>;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <div className="mb-6 flex justify-center">
          <Logo href="" size="lg" />
        </div>
        <p className="mb-10 text-sm text-foreground-muted">
          To enter, please confirm you are of legal age in your country.
        </p>
        <button
          type="button"
          onClick={handleVerify}
          className="w-full rounded-[4px] border border-gold py-3 text-xs uppercase tracking-widest text-foreground transition-colors hover:bg-gold/10 hover:text-gold"
        >
          Enter
        </button>
        <p className="mt-8 text-xs text-foreground-muted">
          For adults of legal smoking age only.
        </p>
      </div>
    </div>
  );
}
