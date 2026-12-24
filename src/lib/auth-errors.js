const MESSAGES = {
  "auth/invalid-credential": "That email and password don't match. Check them and try again.",
  "auth/wrong-password": "That email and password don't match. Check them and try again.",
  "auth/user-not-found": "That email and password don't match. Check them and try again.",
  "auth/invalid-email": "Enter a full email address, such as name@example.com.",
  "auth/email-already-in-use": "There is already an account with this email. Log in instead.",
  "auth/weak-password": "Choose a longer password.",
  "auth/password-does-not-meet-requirements": "Choose a stronger password.",
  "auth/user-disabled": "This account has been disabled. Contact us if you think that's a mistake.",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes, then try again.",
  "auth/network-request-failed": "Can't reach the server. Check your connection and try again.",
  "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups for this site and try again.",
  "auth/account-exists-with-different-credential":
    "This email is already registered with a password. Log in with your password.",
  "auth/user-mismatch": "Choose the same Google account you are logged in with.",
  "auth/requires-recent-login": "Log in again, then retry this change.",
};

const CANCELLED = new Set(["auth/popup-closed-by-user", "auth/cancelled-popup-request"]);

/** Returns a readable message, or null when the person simply closed the pop-up. */
export function authErrorMessage(error) {
  if (CANCELLED.has(error?.code)) return null;
  return MESSAGES[error?.code] ?? "Something went wrong on our side. Try again in a moment.";
}
