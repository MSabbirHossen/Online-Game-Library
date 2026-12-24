import { Link } from "react-router";
import { email } from "../data/contact";
import { usePageMeta } from "../hooks/usePageMeta";

const newsletterEnabled = Boolean(import.meta.env.VITE_FORMSPREE_ID);

export default function Privacy() {
  usePageMeta();
  return (
    <div className="wrap pt-10">
      <h1 className="display text-4xl sm:text-5xl">Privacy</h1>
      <div className="prose-block mt-6 max-w-prose">
        <p className="text-muted">Last updated 24 December 2026</p>
        <p className="text-lg">
          You can use GameHub without an account. There are no adverts, no analytics and no tracking
          cookies.
        </p>

        <h2 className="heading text-2xl">If you create an account</h2>
        <p>
          We store your email address, your name, and a link to a profile photo if you add one. If
          you use Google, those details come from your Google account. They are used to log you in
          and show your profile, and for nothing else.
        </p>
        <p>
          Accounts run on Google's Firebase Authentication, which also records login times and IP
          addresses to protect accounts from abuse. We never see your password. Google explains how
          it handles this data in the{" "}
          <a
            className="link"
            href="https://firebase.google.com/support/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Firebase privacy information
          </a>
          .
        </p>

        <h2 className="heading text-2xl">What stays on your device</h2>
        <p>
          Your shelf and your login session are kept in this browser's storage. Clearing the site's
          data removes both.
        </p>

        {newsletterEnabled && (
          <>
            <h2 className="heading text-2xl">If you sign up for emails</h2>
            <p>
              Your address is stored by Formspree, the form service we use, and used only to send
              the emails you asked for. Write to us at any time to be removed.
            </p>
          </>
        )}

        <h2 className="heading text-2xl">Other services</h2>
        <p>
          The site is hosted on Firebase Hosting, which processes your IP address to deliver pages.
          If you add a photo link to your profile, your browser loads that image from the site that
          hosts it. Links to app stores, WhatsApp and other sites follow those services' own
          policies.
        </p>

        <h2 className="heading text-2xl">Seeing, changing or deleting your data</h2>
        <p>
          Change your name and photo, or delete your account, in{" "}
          <Link className="link" to="/update-profile">
            account settings
          </Link>
          . Deleting removes your account straight away; Google may take up to 180 days to clear it
          from backups. For anything else, write to{" "}
          <a className="link break-all" href={`mailto:${email}`}>
            {email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
