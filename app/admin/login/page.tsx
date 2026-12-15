"use client";

import { useActionState } from "react";
import { signIn } from "./actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(signIn, {} as { error?: string; email?: string });
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <form action={action} className="w-full max-w-sm space-y-4 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-bold">MARKO MED Admin</h1>
        <label className="block text-sm font-medium">
          Email
          <input name="email" type="email" required defaultValue={state.email} autoComplete="username" className="field mt-1" />
        </label>
        <label className="block text-sm font-medium">
          Parolă
          <input name="password" type="password" required autoComplete="current-password" className="field mt-1" />
        </label>
        {state.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
        <button className="btn w-full" disabled={pending}>{pending ? "Se conectează…" : "Conectare"}</button>
      </form>
    </main>
  );
}
