"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Eye, EyeOff, Lock, Mail, User, X } from "lucide-react";
import { Logo } from "@/frontend/components/brand/Logo";
import { signInWithEmail, signInWithGoogle, signUpWithEmail } from "@/frontend/lib/authClient";
import { cn } from "@/frontend/lib/utils";
import { PAPER_SPRING } from "@/frontend/animations/paperMotion";

type AuthMode = "signin" | "signup";

type Props = {
  open: boolean;
  initialMode?: AuthMode;
  onClose: () => void;
};

/**
 * Concept 5 — Pop-Up Paper Auth Modal.
 * Opens smoothly over a dimmed, softly frosted harbor backdrop so visitors
 * never leave the landing page. Supports Sign in / Create account tabs and
 * Continue with Google.
 */
export function AuthModal({ open, initialMode = "signin", onClose }: Props) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setNotice(null);
  };

  const handleGoogle = async () => {
    setBusy(true);
    setNotice(null);
    const res = await signInWithGoogle();
    setNotice(res.message);
    setBusy(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setBusy(true);
    setNotice(null);
    const res =
      mode === "signin"
        ? await signInWithEmail(email.trim())
        : await signUpWithEmail(name.trim(), email.trim());
    setNotice(res.message);
    setBusy(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={mode === "signin" ? "Sign in to Shiplume" : "Create a Shiplume account"}
        >
          {/* Dimmed & softly frosted backdrop so the harbor recedes behind the modal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1B1218]/60 backdrop-blur-[5px]"
          />

          {/* Stacked Pop-Up Paper Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={PAPER_SPRING}
            className="paper-card paper-stack relative z-10 w-full max-w-md rounded-3xl bg-[#FFFDF7] p-6 text-foreground shadow-[0_24px_60px_rgba(15,10,18,0.42)] sm:p-7"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sign-in dialog"
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-border bg-background text-muted transition hover:bg-surface-2 hover:text-foreground cursor-pointer"
            >
              <X size={16} />
            </button>

            {/* Logo */}
            <div className="mb-5 flex flex-col items-center text-center">
              <Logo className="text-2xl text-[#3F1F2B]" />
              <p className="mt-1 text-xs text-muted">
                {mode === "signin"
                  ? "Welcome back — your parcels are waiting."
                  : "Track every package from every store in one cozy trail."}
              </p>
            </div>

            {/* Paper-tab switcher: Sign in | Create account */}
            <div className="mb-5 grid grid-cols-2 gap-1 rounded-2xl border border-border bg-background p-1">
              <button
                type="button"
                onClick={() => switchMode("signin")}
                className={cn(
                  "rounded-xl py-2 text-xs font-bold transition cursor-pointer sm:text-sm",
                  mode === "signin"
                    ? "bg-surface text-foreground shadow-sm border border-border/80"
                    : "text-muted hover:text-foreground",
                )}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => switchMode("signup")}
                className={cn(
                  "rounded-xl py-2 text-xs font-bold transition cursor-pointer sm:text-sm",
                  mode === "signup"
                    ? "bg-surface text-foreground shadow-sm border border-border/80"
                    : "text-muted hover:text-foreground",
                )}
              >
                Create account
              </button>
            </div>

            {/* Prominent Continue with Google button */}
            <button
              type="button"
              onClick={handleGoogle}
              disabled={busy}
              className="paper-btn paper-btn-secondary flex w-full items-center justify-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              <GoogleIcon />
              <span>Continue with Google</span>
            </button>

            {/* Dashed paper divider */}
            <div className="my-4 flex items-center gap-3 text-xs text-muted">
              <span className="h-px flex-1 border-t border-dashed border-border" />
              <span>or with email</span>
              <span className="h-px flex-1 border-t border-dashed border-border" />
            </div>

            {/* Email / Password form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {mode === "signup" && (
                <label className="flex flex-col gap-1 text-xs font-semibold text-foreground">
                  <span>Full name</span>
                  <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2.5 focus-within:border-terracotta">
                    <User size={15} className="shrink-0 text-muted" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full bg-transparent text-sm font-normal text-foreground placeholder:text-muted outline-none"
                    />
                  </div>
                </label>
              )}

              <label className="flex flex-col gap-1 text-xs font-semibold text-foreground">
                <span>Email address</span>
                <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2.5 focus-within:border-terracotta">
                  <Mail size={15} className="shrink-0 text-muted" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-transparent text-sm font-normal text-foreground placeholder:text-muted outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1 text-xs font-semibold text-foreground">
                <div className="flex items-center justify-between">
                  <span>Password</span>
                  {mode === "signin" && (
                    <button
                      type="button"
                      onClick={() =>
                        setNotice("Password reset will be enabled once Supabase Auth is connected.")
                      }
                      className="font-medium text-terracotta hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2.5 focus-within:border-terracotta">
                  <Lock size={15} className="shrink-0 text-muted" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-transparent text-sm font-normal text-foreground placeholder:text-muted outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="text-muted hover:text-foreground cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </label>

              <button
                type="submit"
                disabled={busy}
                className="paper-btn paper-btn-primary mt-1 w-full rounded-xl py-3 text-sm font-bold cursor-pointer disabled:opacity-60"
              >
                {busy
                  ? "Please wait..."
                  : mode === "signin"
                    ? "Sign in"
                    : "Create free account"}
              </button>
            </form>

            {/* Friendly preview notice */}
            <AnimatePresence>
              {notice && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-start gap-2 rounded-xl border border-sage/35 bg-sage/10 p-3 text-xs leading-relaxed text-sage-dark"
                >
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-sage" />
                  <span>{notice}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}
