import { Icon } from "../Visuals"
import { PROFILE } from "../../data/portfolio"

export function Footer() {
  const year = 2026

  return (
    <footer className="footer">
      <div className="section-shell footer-inner">
        <a href="#home" className="brand">
          <span>{PROFILE.initials}</span>
          <i />
        </a>
        <p>
          Designed &amp; built by Kiervin Binayug {year && <span>© {year}</span>}
        </p>
        <div className="socials">
          {PROFILE.socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={social.name}
            >
              <Icon name={social.icon === "email" ? "mail" : social.icon} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}