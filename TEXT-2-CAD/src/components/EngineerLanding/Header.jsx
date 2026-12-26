import "./Header.css";

const NAV_LINKS = [
  { href: "#projects", label: "My Projects" },
  { href: "#about", label: "About Us" },
  { href: "#login", label: "Sign-in" },
];

export default function Header() {
  return (
    <header className="eng-header">
      <a className="eng-brand" href="#">
        <img src="/tbar.png" alt="" />
        <span className="eng-sign">Text 2 Cad</span>
      </a>
      <nav className="eng-nav">
        {NAV_LINKS.map(({ href, label }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
