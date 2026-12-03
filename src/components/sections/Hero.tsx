import { useState } from "react"
import { Icon, ProfilePortrait } from "../Visuals"
import { PROFILE } from "../../data/portfolio"
import { SectionHeading } from "../ui/SectionHeading"

export function Hero() {
  const [portraitActive, setPortraitActive] = useState(false)

  return (
    <section id="home" className="hero section-shell">
      <div className="hero-copy">
        <SectionHeading eyebrow="Hello, I'm" as="h1">
          {PROFILE.firstName}
          <br />
          <strong>{PROFILE.lastName}</strong>
        </SectionHeading>
        <p className="role">{PROFILE.role}</p>
        <p className="intro">{PROFILE.intro}</p>
        <div className="hero-actions">
          <a href="#about" className="primary-button">
            Explore my work <Icon name="arrow" size={18} />
          </a>
          <span className="location">
            <i /> {PROFILE.location}
          </span>
        </div>
      </div>

      <button
        type="button"
        className={`portrait-button${portraitActive ? " portrait-active" : ""}`}
        onClick={() => setPortraitActive((prev) => !prev)}
        aria-pressed={portraitActive}
        aria-label="Animate profile illustration"
      >
        <span className="portrait-frame">
          <ProfilePortrait active={portraitActive} />
        </span>
        <span className="portrait-hint">
          Enjoy scrolling. <b>↗</b>
        </span>
      </button>
    </section>
  )
}