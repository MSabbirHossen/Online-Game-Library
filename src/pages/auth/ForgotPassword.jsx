import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { Link, useLocation } from "react-router";
import Field, { FormError } from "../../components/Field";
import { useAuthAction } from "../../hooks/useAuthAction";
import { usePageMeta } from "../../hooks/usePageMeta";
import { auth } from "../../lib/firebase";

export default function ForgotPassword() {
  usePageMeta();
  const { state } = useLocation();
  const { busy, error, run } = useAuthAction();
  const [email, setEmail] = useState(state?.email ?? "");
  const [sentTo, setSentTo] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const address = email.trim();
    const ok = await run(async () => {
      try {
        await sendPasswordResetEmail(auth, address);
      } catch (failure) {
        // Don't reveal whether an address has an account.
        if (failure.code !== "auth/user-not-found") throw failure;
      }
    });
    if (ok) setSentTo(address);
  };

  return (
    <div className="mx-auto w-full max-w-md px-5 pt-10">
      <h1 className="display text-4xl">Reset your password</h1>
      {sentTo ? (
        <div role="status" className="mt-6 space-y-4">
          <p>
            If <strong className="break-all">{sentTo}</strong> has an account, a reset link is on
            its way. It can take a few minutes, and may land in spam.
          </p>
          <button type="button" className="btn btn-outline" onClick={() => setSentTo("")}>
            Use a different email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <FormError>{error}</FormError>
          <Field
            label="Email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button type="submit" disabled={busy} className="btn btn-primary w-full">
            {busy ? "Sending…" : "Send reset link"}
          </button>
        </form>
      )}
      <p className="mt-6">
        <Link to="/login" state={{ ...state, email }} className="link">
          Back to log in
        </Link>
      </p>
    </div>
  );
}
