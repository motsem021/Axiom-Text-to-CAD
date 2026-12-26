import AuthForm from "./AuthForm";

const COPY = {
  login: { title: "Welcome back", sub: "Log in to pick up where you left off." },
  signup: { title: "Create your account", sub: "Turn plain text into CAD drawings." },
};

export default function AuthCard({ mode, onSubmit }) {
  const isSignup = mode === "signup";
  const { title, sub } = COPY[mode];

  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <img className="auth-logo" src="/logo.png" alt="Axiom - Text to CAD" />

      <nav className="auth-tabs" aria-label="Account">
        <a href="#login" className="auth-tab" aria-current={!isSignup ? "page" : undefined}>
          Log in
        </a>
        <a href="#signup" className="auth-tab" aria-current={isSignup ? "page" : undefined}>
          Sign up
        </a>
      </nav>

      <h1 id="auth-title" className="auth-title">{title}</h1>
      <p className="auth-sub">{sub}</p>

      {/* key remounts the form so fields and errors reset when switching tabs */}
      <AuthForm key={mode} mode={mode} onSubmit={onSubmit} />

      <p className="auth-switch">
        {isSignup ? "Already have an account? " : "New here? "}
        <a href={isSignup ? "#login" : "#signup"}>{isSignup ? "Log in" : "Create an account"}</a>
      </p>
    </section>
  );
}
