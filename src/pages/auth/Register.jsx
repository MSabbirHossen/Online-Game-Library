import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { FaCheck, FaRegCircle } from "react-icons/fa";
import { Link, useLocation } from "react-router";
import Field, { FormError } from "../../components/Field";
import GoogleButton from "../../components/GoogleButton";
import { useAuth } from "../../context/auth";
import { useToast } from "../../context/toast";
import { useAuthAction } from "../../hooks/useAuthAction";
import { usePageMeta } from "../../hooks/usePageMeta";
import { auth } from "../../lib/firebase";
import { isHttpsUrl, isStrongPassword, passwordRules } from "../../lib/validation";

export default function Register() {
  usePageMeta();
  const { state } = useLocation();
  const { refreshUser } = useAuth();
  const toast = useToast();
  const { busy, error, setError, run } = useAuthAction();
  const [form, setForm] = useState({
    name: "",
    email: state?.email ?? "",
    photoURL: "",
    password: "",
  });

  const bind = (key) => ({
    value: form[key],
    onChange: (event) => setForm((current) => ({ ...current, [key]: event.target.value })),
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const photoURL = form.photoURL.trim();
    if (!name) return setError("Enter your name.");
    if (photoURL && !isHttpsUrl(photoURL)) return setError("The photo link must start with https://");
    if (!isStrongPassword(form.password)) return setError("The password is missing something from the list.");

    run(async () => {
      const { user } = await createUserWithEmailAndPassword(auth, form.email.trim(), form.password);
      // The account exists from here on, so a failed step below is not a failed sign-up.
      const steps = await Promise.allSettled([
        updateProfile(user, { displayName: name, photoURL }).then(refreshUser),
        sendEmailVerification(user),
      ]);
      const failures = steps.filter((step) => step.status === "rejected");
      failures.forEach((step) => console.error("Sign-up step failed:", step.reason));
      toast(
        failures.length
          ? "Account created. Open your profile to finish setting it up."
          : "Account created. Check your email to confirm your address.",
      );
    });
  };

  return (
    <div className="mx-auto w-full max-w-md px-5 pt-10">
      <h1 className="display text-4xl">Create an account</h1>
      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <FormError>{error}</FormError>
        <Field label="Name" autoComplete="name" required maxLength={60} {...bind("name")} />
        <Field label="Email" type="email" autoComplete="email" required {...bind("email")} />
        <Field
          label="Photo link (optional)"
          type="url"
          placeholder="https://"
          {...bind("photoURL")}
        />
        <div>
          <Field
            label="Password"
            type="password"
            autoComplete="new-password"
            required
            {...bind("password")}
          />
          <ul className="mt-2 space-y-1 text-sm">
            {passwordRules.map((rule) => {
              const met = rule.test(form.password);
              const Icon = met ? FaCheck : FaRegCircle;
              return (
                <li
                  key={rule.label}
                  className={`flex items-center gap-2 ${met ? "text-success" : "text-muted"}`}
                >
                  <Icon aria-hidden="true" /> {rule.label}
                  <span className="sr-only">{met ? "(done)" : "(still needed)"}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <button type="submit" disabled={busy} className="btn btn-primary w-full">
          {busy ? "Creating account…" : "Create account"}
        </button>
        <p className="text-sm text-muted">
          See{" "}
          <Link to="/privacy" className="link">
            what we store
          </Link>{" "}
          and how to delete it.
        </p>
      </form>
      <div className="mt-6 border-t border-line pt-6">
        <GoogleButton disabled={busy} run={run} />
      </div>
      <p className="mt-6">
        Already have an account?{" "}
        <Link to="/login" state={{ ...state, email: form.email }} className="link">
          Log in
        </Link>
      </p>
    </div>
  );
}
