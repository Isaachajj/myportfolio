import { useState } from 'react'
import { AlertCircle, ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import Magnetic from './Magnetic'
import SplitText from './SplitText'
import Tilt from './Tilt'
import { profile, emailLink, whatsappLink } from '../data/profile'
import { useGsap, revealStandard } from '../lib/useGsap'
import './Contact.css'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function formatSubmission(values) {
  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim() || 'General portfolio enquiry'
  const message = values.message.trim()
  const sentAt = new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date())

  return [
    '📩 NEW PORTFOLIO ENQUIRY',
    '━━━━━━━━━━━━━━━━━━━━',
    '',
    'SENDER DETAILS',
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    'PROJECT DETAILS',
    `Subject: ${subject}`,
    '',
    'MESSAGE',
    message,
    '',
    '━━━━━━━━━━━━━━━━━━━━',
    `Sent: ${sentAt}`,
    'Via: Portfolio contact form',
  ].join('\n')
}

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.message.trim().length < 10) e.message = 'Please write at least 10 characters.'
  return e
}

export default function Contact() {
  const ref = useGsap((root) => revealStandard(root))

  const channels = [
    { id: 'email', label: 'Email', icon: Mail, ok: !!profile.email },
    { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, ok: !!profile.whatsapp },
  ]
  const firstOk = channels.find((c) => c.ok)?.id ?? 'email'

  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [channel, setChannel] = useState(firstOk)
  const [status, setStatus] = useState(null) // 'sent' | 'unconfigured'

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k]) setErrors(validate(next))
    setStatus(null)
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, email: true, message: true })
    if (Object.keys(errs).length) {
      document.getElementById(`field-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    const current = channels.find((c) => c.id === channel)
    if (!current?.ok) { setStatus('unconfigured'); return }

    const body = formatSubmission(values)
    const emailSubject = values.subject.trim()
      ? `Project enquiry: ${values.subject.trim()}`
      : `Portfolio enquiry from ${values.name.trim()}`
    if (channel === 'email') {
      window.location.href = emailLink(emailSubject, body)
    } else {
      window.open(whatsappLink(body), '_blank', 'noopener,noreferrer')
    }
    setStatus('sent')
    setValues({ name: '', email: '', subject: '', message: '' })
    setTouched({})
    setErrors({})
  }

  const cards = [
    { icon: Mail, label: 'Email', value: profile.email, href: emailLink('Hello') },
    { icon: MessageCircle, label: 'WhatsApp', value: profile.whatsapp && `+${profile.whatsapp.replace(/\D/g, '')}`, href: whatsappLink('Hello Is hak'), external: true },
    { icon: MapPin, label: 'Location', value: profile.location },
    { icon: Github, label: 'GitHub', value: 'github.com/Isaachajj', href: profile.github, external: true },
    profile.linkedin && { icon: Linkedin, label: 'LinkedIn', value: 'LinkedIn profile', href: profile.linkedin, external: true },
  ].filter(Boolean)

  const field = (k, label, props = {}, Tag = 'input') => (
    <div className={`field ${errors[k] && touched[k] ? 'has-error' : ''}`}>
      <label htmlFor={`field-${k}`}>{label}</label>
      <Tag
        id={`field-${k}`}
        name={k}
        value={values[k]}
        onChange={set(k)}
        onBlur={blur(k)}
        aria-invalid={!!(errors[k] && touched[k])}
        aria-describedby={errors[k] && touched[k] ? `err-${k}` : undefined}
        {...props}
      />
      {errors[k] && touched[k] && <p id={`err-${k}`} className="field__err" role="alert"><AlertCircle size={14} /> {errors[k]}</p>}
    </div>
  )

  const quick = [
    { label: 'WhatsApp me', icon: MessageCircle, href: whatsappLink('Hello Is hak, I found your portfolio.'), external: true },
    { label: 'Email me', icon: Mail, href: emailLink('Hello from your portfolio') },
  ]

  return (
    <section id="contact" ref={ref} className="section contact" aria-labelledby="contact-title">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container">
        <span className="eyebrow" data-reveal>07 · Contact</span>
        <h2 id="contact-title" className="contact__title" aria-label="Let’s build something real">
          <SplitText as="span" className="contact__line" data-words parts="Let’s build" />
          <SplitText as="span" className="contact__line" data-words parts={[{ t: 'something real', cls: 'grad-text' }]} />
        </h2>
        <p className="contact__lead" data-reveal>Need a website, a collaboration or a conversation about opportunities? Send me a message.</p>

        <div className="contact__quick" data-reveal>
          {quick.map((q) => (
            <Magnetic key={q.label} strength={0.25}>
              {q.href ? (
                <a href={q.href} className="big-cta" {...(q.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <q.icon size={22} /> <span>{q.label}</span> <ArrowUpRight size={22} className="big-cta__arrow" />
                </a>
              ) : (
                <span className="big-cta is-off" role="note">
                  <q.icon size={22} /> <span>{q.label}</span> <small>to be added soon</small>
                </span>
              )}
            </Magnetic>
          ))}
        </div>

        <div className="contact__grid">
          <ul className="contact__cards">
            {cards.map((c) => {
              const inner = (
                <>
                  <span className="contact-card__icon"><c.icon size={20} /></span>
                  <span className="contact-card__body">
                    <small>{c.label}</small>
                    <strong>{c.value || 'To be added soon'}</strong>
                  </span>
                  {c.href && c.value && <ArrowUpRight size={18} className="contact-card__go" />}
                </>
              )
              return (
                <li key={c.label} data-reveal>
                  {c.href && c.value ? (
                    <a className="card contact-card" href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
                  ) : (
                    <div className={`card contact-card is-static ${c.value ? '' : 'is-empty'}`}>{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>

          <Tilt className="form-card" max={2} data-reveal>
            <form onSubmit={onSubmit} noValidate aria-label="Contact form">
              <div className="form-row">
                {field('name', 'Your name', { type: 'text', autoComplete: 'name', placeholder: 'Jane Doe', required: true })}
                {field('email', 'Your email', { type: 'email', autoComplete: 'email', placeholder: 'jane@company.com', required: true })}
              </div>
              {field('subject', 'Subject (optional)', { type: 'text', placeholder: 'e.g. New website for my tours business' })}
              {field('message', 'Message', { rows: 5, placeholder: 'Tell me a little about your project…', required: true }, 'textarea')}

              <fieldset className="channel">
                <legend>Send via</legend>
                {channels.map((c) => (
                  <label key={c.id} className={`channel__opt ${channel === c.id ? 'is-on' : ''} ${c.ok ? '' : 'is-off'}`}>
                    <input type="radio" name="channel" value={c.id} checked={channel === c.id} onChange={() => { setChannel(c.id); setStatus(null) }} />
                    <c.icon size={16} /> {c.label}
                  </label>
                ))}
              </fieldset>

              <button type="submit" className="btn btn-primary form-card__submit">
                Send message <Send size={17} />
              </button>

              <div aria-live="polite" className="form-status">
                {status === 'sent' && (
                  <p className="ok"><CheckCircle2 size={16} /> Thanks! Your {channel === 'email' ? 'email app' : 'WhatsApp'} should open with your message ready to send.</p>
                )}
                {status === 'unconfigured' && (
                  <p className="warn">
                    <AlertCircle size={16} /> This contact channel isn&rsquo;t available yet. Please reach me on{' '}
                    <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a> in the meantime.
                  </p>
                )}
              </div>
            </form>
          </Tilt>
        </div>
      </div>
    </section>
  )
}
