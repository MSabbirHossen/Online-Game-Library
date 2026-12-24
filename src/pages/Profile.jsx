import { sendEmailVerification } from "firebase/auth";
import { Link, useNavigate } from "react-router";
import Avatar from "../components/Avatar";
import { FormError } from "../components/Field";
import { useAuth } from "../context/auth";
import { useToast } from "../context/toast";
import { useAuthAction } from "../hooks/useAuthAction";
import { usePageMeta } from "../hooks/usePageMeta";
import { useShelf } from "../hooks/useShelf";
import { auth } from "../lib/firebase";

export default function Profile() {
  usePageMeta();
  const { user, logout, refreshUser } = useAuth();
  const { ids } = useShelf();
  const toast = useToast();
  const navigate = useNavigate();
  const { busy, error, run } = useAuthAction();

  const handleLogout = () =>
    run(async () => {
      navigate("/");
      await logout();
      toast("Logged out");
    });

  const resend = () =>
    run(async () => {
      await sendEmailVerification(auth.currentUser);
      toast("Confirmation email sent");
    });

  const facts = [
    ["Email", user.email],
    [
      "Joined",
      new Date(user.createdAt).toLocaleDateString(undefined, { month: "long", year: "numeric" }),
    ],
  ];

  return (
    <div className="mx-auto w-full max-w-2xl px-5 pt-10">
      <div className="flex items-center gap-5">
        <Avatar {...user} className="size-20 text-3xl" />
        <h1 className="display min-w-0 text-3xl break-words sm:text-4xl">
          {user.name || "Your profile"}
        </h1>
      </div>

      <div className="mt-6">
        <FormError>{error}</FormError>
      </div>

      {!user.emailVerified && (
        <section className="mt-6 rounded-lg bg-wall p-5 text-ink" aria-labelledby="confirm">
          <h2 id="confirm" className="font-bold">
            Confirm your email
          </h2>
          <p className="mt-1">
            Open the link we sent to <span className="break-all">{user.email}</span>, then come back
            here.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              className="btn btn-ink"
              disabled={busy}
              onClick={() => run(refreshUser)}
            >
              I've confirmed it
            </button>
            <button type="button" className="btn border-ink" disabled={busy} onClick={resend}>
              Send it again
            </button>
          </div>
        </section>
      )}

      <dl className="mt-8 border-t border-line">
        {facts.map(([label, value]) => (
          <div
            key={label}
            className="grid gap-x-4 border-b border-line py-3 sm:grid-cols-[10rem_1fr]"
          >
            <dt className="text-muted">{label}</dt>
            <dd className="font-semibold break-all">{value}</dd>
          </div>
        ))}
        <div className="grid gap-x-4 border-b border-line py-3 sm:grid-cols-[10rem_1fr]">
          <dt className="text-muted">Shelf</dt>
          <dd>
            <Link to="/shelf" className="link font-semibold">
              {ids.length === 1 ? "1 saved game" : `${ids.length} saved games`}
            </Link>
          </dd>
        </div>
      </dl>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/update-profile" className="btn btn-primary">
          Account settings
        </Link>
        <button type="button" className="btn btn-outline" disabled={busy} onClick={handleLogout}>
          Log out
        </button>
      </div>
    </div>
  );
}
