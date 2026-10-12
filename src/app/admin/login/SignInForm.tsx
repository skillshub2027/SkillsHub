"use client";

import { useActionState } from "react";
import { signIn, type SignInState } from "../actions";

const initial: SignInState = { message: null };

export function SignInForm() {
  const [state, action, pending] = useActionState(signIn, initial);

  return (
    <form action={action} className="mt-8">
      <label htmlFor="admin-password" className="block text-[0.875rem] font-semibold">
        Password
      </label>
      <input
        id="admin-password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        autoFocus
        aria-describedby={state.message ? "admin-password-error" : undefined}
        className="mt-2 h-13 w-full rounded-2xl border-[1.5px] border-ink/15 bg-white px-4 text-base transition-[border-color,box-shadow] focus:border-azure-deep focus:outline-none focus:ring-4 focus:ring-azure/15"
      />
      {state.message ? (
        <p id="admin-password-error" role="alert" className="mt-2 text-[0.875rem] font-semibold text-alert">
          {state.message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="mt-5 h-13 w-full rounded-full bg-azure-deep font-semibold text-white transition-colors hover:bg-azure disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
