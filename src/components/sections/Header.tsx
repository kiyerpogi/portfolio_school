import { Icon } from "../Visuals"
import { PROFILE } from "../../data/portfolio"

interface HeaderProps {
  dark: boolean
  onToggleTheme: () => void
}

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

export function Header({ dark, onToggleTheme }: HeaderProps) {
  return (
    <header className="site-header">
      <a href="#home" className="brand" aria-label="Kiervin Binayug home">
        <span>{PROFILE.initials}</span>
        <i />
      </a>
      <nav aria-label="Primary navigation">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <button
        type="button"
        className="theme-toggle"
        onClick={onToggleTheme}
        aria-pressed={!dark}
        aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
      >
        <span className={dark ? "active" : ""}>
          <Icon name="moon" size={16} />
        </span>
        <span className={!dark ? "active" : ""}>
          <Icon name="sun" size={16} />
        </span>
      </button>
    </header>
  )
}