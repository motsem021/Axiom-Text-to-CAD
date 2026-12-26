const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


export function validate(mode, v) {
  const e = {};
  if (mode === "signup" && v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address.";

  if (mode === "login") {
    if (!v.password) e.password = "Enter your password.";
  } else {
    if (v.password.length < 8) e.password = "Use at least 8 characters.";
    if (v.confirm !== v.password) e.confirm = "Passwords don't match.";
    if (!v.agree) e.agree = "Please accept the terms to continue.";
  }
  return e;
}

/** 0 (empty/very weak) to 4 (strong). */
export function passwordStrength(pw) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

export const STRENGTH_LABELS = ["Too weak", "Weak", "Okay", "Good", "Strong"];
