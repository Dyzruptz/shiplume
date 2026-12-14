/**
 * Frontend auth client placeholders.
 * TODO (Member 1 — Auth & Database): Replace these functions with real
 * Supabase Auth (or Better Auth / Auth.js) calls once the backend is connected.
 */

export type AuthResult = {
  ok: boolean;
  message: string;
};

export async function signInWithGoogle(): Promise<AuthResult> {
  await new Promise((r) => setTimeout(r, 450));
  return {
    ok: true,
    message:
      "Google Sign-In UI is ready! Connect Supabase OAuth in src/frontend/lib/authClient.ts to enable live accounts.",
  };
}

export async function signInWithEmail(email: string): Promise<AuthResult> {
  await new Promise((r) => setTimeout(r, 450));
  return {
    ok: true,
    message: `Preview mode: "${email}" submitted. Wire up Supabase Auth in src/frontend/lib/authClient.ts to sign in for real.`,
  };
}

export async function signUpWithEmail(name: string, email: string): Promise<AuthResult> {
  await new Promise((r) => setTimeout(r, 450));
  return {
    ok: true,
    message: `Welcome, ${name || email}! Preview mode only — connect Supabase Auth in src/frontend/lib/authClient.ts to save accounts.`,
  };
}
