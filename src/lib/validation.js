export const passwordRules = [
  { label: "8 or more characters", test: (value) => value.length >= 8 },
  { label: "An uppercase letter", test: (value) => /[A-Z]/.test(value) },
  { label: "A lowercase letter", test: (value) => /[a-z]/.test(value) },
];

export const isStrongPassword = (value) => passwordRules.every((rule) => rule.test(value));

export function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

/** Only allow redirects to paths on this site. */
export const safePath = (value, fallback = "/") =>
  typeof value === "string" && /^\/(?![/\\])/.test(value) ? value : fallback;
