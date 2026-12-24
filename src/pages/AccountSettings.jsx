import { useState } from "react";
import {
  deleteUser,
  EmailAuthProvider,
  GoogleAuthProvider,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  updateProfile,
} from "firebase/auth";
import { Link, useNavigate } from "react-router";
import Avatar from "../components/Avatar";
import Field, { FormError } from "../components/Field";
import { useAuth } from "../context/auth";
import { useToast } from "../context/toast";
import { useAuthAction } from "../hooks/useAuthAction";
import { usePageMeta } from "../hooks/usePageMeta";
import { authErrorMessage } from "../lib/auth-errors";
import { auth } from "../lib/firebase";
import { isHttpsUrl } from "../lib/validation";

export default function AccountSettings() {
  usePageMeta();
  return (
    <div className="mx-auto w-full max-w-md px-5 pt-10">
      <Link to="/my-profile" className="link inline-flex min-h-11 items-center">
        My profile
      </Link>
      <h1 className="display mt-2 text-4xl">Account settings</h1>
      <EditProfile />
      <DeleteAccount />
    </div>
  );
}

function EditProfile() {
  const { user, refreshUser } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { busy, error, setError, run } = useAuthAction();
  const [name, setName] = useState(user.name);
  const [photoURL, setPhotoURL] = useState(user.photoURL);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextName = name.trim();
    const nextPhoto = photoURL.trim();
    if (!nextName) return setError("Enter your name.");
    if (nextPhoto && !isHttpsUrl(nextPhoto)) return setError("The photo link must start with https://");

    const ok = await run(async () => {
      await updateProfile(auth.currentUser, { displayName: nextName, photoURL: nextPhoto });
      await refreshUser();
    });
    if (ok) {
      toast("Changes saved");
      navigate("/my-profile");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-7 space-y-5">
      <FormError>{error}</FormError>
      <Avatar name={name} email={user.email} photoURL={photoURL.trim()} className="size-20 text-3xl" />
      <Field
        label="Name"
        autoComplete="name"
        required
        maxLength={60}
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <Field
        label="Photo link (optional)"
        type="url"
        placeholder="https://"
        value={photoURL}
        onChange={(event) => setPhotoURL(event.target.value)}
      />
      <button type="submit" disabled={busy} className="btn btn-primary w-full">
        {busy ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}

function DeleteAccount() {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { busy, error, run } = useAuthAction();
  const [confirming, setConfirming] = useState(false);
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    run(async () => {
      const current = auth.currentUser;
      if (user.hasPassword) {
        await reauthenticateWithCredential(
          current,
          EmailAuthProvider.credential(current.email, password),
        );
      } else {
        await reauthenticateWithPopup(current, new GoogleAuthProvider());
      }
      // Leave first, or the logged-out guard would send people to the login page.
      navigate("/");
      try {
        await deleteUser(current);
        toast("Account deleted");
      } catch (failure) {
        toast(`Your account was not deleted. ${authErrorMessage(failure) ?? ""}`);
      }
    });
  };

  return (
    <section className="mt-12 border-t border-line pt-8" aria-labelledby="delete">
      <h2 id="delete" className="heading text-2xl">
        Delete account
      </h2>
      <p className="mt-2 text-muted">
        This permanently removes your login, name and photo. It can't be undone.
      </p>
      {confirming ? (
        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <FormError>{error}</FormError>
          {user.hasPassword ? (
            <Field
              label="Enter your password to confirm"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          ) : (
            <p>Google will ask you to choose your account again to confirm.</p>
          )}
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="submit" disabled={busy} className="btn btn-danger">
              {busy ? "Deleting…" : "Delete my account"}
            </button>
            <button type="button" className="btn btn-outline" onClick={() => setConfirming(false)}>
              Keep my account
            </button>
          </div>
        </form>
      ) : (
        <button type="button" className="btn btn-danger mt-5" onClick={() => setConfirming(true)}>
          Delete account
        </button>
      )}
    </section>
  );
}
