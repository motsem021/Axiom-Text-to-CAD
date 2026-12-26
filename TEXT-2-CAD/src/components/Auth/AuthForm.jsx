import { useRef, useState } from "react";
import Field from "./Field";
import { validate, passwordStrength, STRENGTH_LABELS } from "./validate";

export default function AuthForm({ mode, onSubmit }) {
  const isSignup = mode === "signup";
  const formRef = useRef(null);

  const [values, setValues] = useState({
    name: "", email: "", password: "", confirm: "", agree: false, remember: true,
  });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const set = (key) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(mode, values);
    setErrors(found);

    if (Object.keys(found).length) {
      setStatus({ state: "idle", message: "" });
      // jump to the first field with a problem
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus());
      return;
    }

    setStatus({ state: "loading", message: "" });
    try {
      // تجهيز البيانات بالأسماء والخصائص المطابقة تماماً للـ Backend DTO
      const payload = isSignup
        ? {
            FullName: values.name,
            Email: values.email,
            Password: values.password,
            ConfirmPassword: values.confirm,
          }
        : {
            Email: values.email,
            Password: values.password,
          };

      const message = await onSubmit(mode, payload);
      setStatus({ state: "success", message });
    } catch (err) {
      setStatus({ state: "error", message: err.message || "Something went wrong. Please try again." });
    }
  }

  const strength = passwordStrength(values.password);
  const busy = status.state === "loading";

  return (
    <form className="auth-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      {isSignup && (
        <Field
          id="name" label="Full name" type="text" autoComplete="name"
          value={values.name} onChange={set("name")} error={errors.name}
        />
      )}

      <Field
        id="email" label="Email" type="email" autoComplete="email" inputMode="email"
        value={values.email} onChange={set("email")} error={errors.email}
      />

      <Field
        id="password" label="Password" type={showPw ? "text" : "password"}
        autoComplete={isSignup ? "new-password" : "current-password"}
        value={values.password} onChange={set("password")} error={errors.password}
      >
        <button
          type="button" className="pw-toggle"
          onClick={() => setShowPw((s) => !s)}
          aria-label={showPw ? "Hide password" : "Show password"}
          aria-pressed={showPw}
        >
          {showPw ? "Hide" : "Show"}
        </button>
      </Field>

      {isSignup && values.password && (
        <div className="strength" aria-live="polite">
          <div className="strength-bars" data-level={strength}>
            {[1, 2, 3, 4].map((n) => (
              <span key={n} className={n <= strength ? "on" : ""} />
            ))}
          </div>
          <span className="strength-label">{STRENGTH_LABELS[strength]}</span>
        </div>
      )}

      {isSignup && (
        <Field
          id="confirm" label="Confirm password" type={showPw ? "text" : "password"}
          autoComplete="new-password"
          value={values.confirm} onChange={set("confirm")} error={errors.confirm}
        />
      )}

      {isSignup ? (
        <div className="check-row">
          <label className="check">
            <input
              type="checkbox" checked={values.agree} onChange={set("agree")}
              aria-invalid={errors.agree ? "true" : "false"}
            />
            <span>I agree to the Terms and Privacy Policy</span>
          </label>
          {errors.agree && <p className="field-error">{errors.agree}</p>}
        </div>
      ) : (
        <div className="check-row">
          <label className="check">
            <input type="checkbox" checked={values.remember} onChange={set("remember")} />
            <span>Remember me</span>
          </label>
        </div>
      )}

      <button className="auth-submit" type="submit" disabled={busy}>
        {busy ? "Please wait..." : isSignup ? "Create account" : "Log in"}
      </button>

      <p className={`auth-status ${status.state}`} role="status" aria-live="polite">
        {status.message}
      </p>
    </form>
  );
}