import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Link, useLocation } from "react-router";
import Field, { FormError } from "../../components/Field";
import GoogleButton from "../../components/GoogleButton";
import { useAuthAction } from "../../hooks/useAuthAction";
import { usePageMeta } from "../../hooks/usePageMeta";
import { auth } from "../../lib/firebase";

// Once logged in, the GuestOnly route sends people on to where they were going.
export default function Login() {
  usePageMeta();
  const { state } = useLocation();
  const { busy, error, run } = useAuthAction();
  const [email, setEmail] = useState(state?.email ?? "");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    run(() => signInWithEmailAndPassword(auth, email.trim(), password));
  };

  return (
    <div className="mx-auto w-full max-w-md px-5 pt-10">
      <h1 className="display text-4xl">Log in</h1>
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
        <Field
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <button type="submit" disabled={busy} className="btn btn-primary w-full">
          {busy ? "Logging in…" : "Log in"}
        </button>
      </form>
      <p className="mt-2">
        <Link
          to="/forgot-password"
          state={{ ...state, email }}
          className="link inline-flex min-h-11 items-center"
        >
          Forgot your password?
        </Link>
      </p>
      <div className="mt-4 border-t border-line pt-6">
        <GoogleButton disabled={busy} run={run} />
      </div>
      <p className="mt-6">
        New here?{" "}
        <Link to="/register" state={{ ...state, email }} className="link">
          Create an account
        </Link>
      </p>
    </div>
  );
}
