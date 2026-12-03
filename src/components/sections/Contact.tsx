import { useState, type ChangeEvent, type FormEvent } from "react"
import { Icon } from "../Visuals"
import { PROFILE } from "../../data/portfolio"
import { SectionHeading } from "../ui/SectionHeading"

export function Contact() {
  const [email, setEmail] = useState("")
  const [formMessage, setFormMessage] = useState("")

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value)
    if (formMessage) setFormMessage("")
  }

  function handleRequestCv(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!event.currentTarget.checkValidity()) {
      setFormMessage("Please enter a valid email address.")
      event.currentTarget.reportValidity()
      return
    }

    const subject = encodeURIComponent("CV Request")
    const body = encodeURIComponent(
      `Hi Kiervin,\n\nI would like to request a copy of your CV. You can send it to ${email}.\n\nThank you!`
    )

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setFormMessage("Continue in your email app to send your request.")
  }

  return (
    <section id="contact" className="contact">
      <div className="section-shell contact-inner">
        <div className="contact-copy">
          <SectionHeading eyebrow="Let's connect">
            Have an opportunity
            <br />
            in mind? <strong>Let&apos;s talk.</strong>
          </SectionHeading>
          <p>
            I&apos;m always open to learning, collaborating, and taking on new
            challenges.
          </p>
          <div className="contact-links">
            <a href={`tel:${PROFILE.phoneHref}`}>
              <Icon name="phone" />
              <span>
                <small>Call me</small>
                {PROFILE.phone}
              </span>
            </a>
            <a href={`mailto:${PROFILE.email}`}>
              <Icon name="mail" />
              <span>
                <small>Email me</small>
                {PROFILE.email}
              </span>
            </a>
          </div>
        </div>

        <form onSubmit={handleRequestCv} className="cv-card" noValidate>
          <span className="cv-label">Get my CV</span>
          <h3>Want to know more?</h3>
          <p>Leave your email and request a copy of my complete CV.</p>
          <label htmlFor="email">Your email address</label>
          <div className="email-field">
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={handleEmailChange}
              placeholder="you@example.com"
            />
            <button type="submit" aria-label="Request CV">
              <Icon name="arrow" />
            </button>
          </div>
          <p className="form-message" aria-live="polite">
            {formMessage || "Opens your email app. Send the request from there."}
          </p>
        </form>
      </div>
    </section>
  )
}