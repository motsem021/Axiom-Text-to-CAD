import "./Hero.css";

export default function Hero({ onStart }) {
  return (
    <main className="eng-main">
      <img className="eng-logo" src="/logo.png" alt="Axiom - Text to CAD" />
      <button className="eng-start" type="button" onClick={onStart}>
        Start
      </button>
      <h1 className="eng-title">We don't just give you a drawing, we give you the time.</h1>
    </main>
  );
}
