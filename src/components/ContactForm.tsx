import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import emailjs from '@emailjs/browser'
import { FaCheck } from 'react-icons/fa6'
import { serviceTitles } from '@/content/services'
import { contact, site } from '@/content/site'

type Fields = 'name' | 'email' | 'phone' | 'subject' | 'message'
type Values = Record<Fields, string>
type Errors = Partial<Record<Fields, string>>
type Status = 'idle' | 'sending' | 'sent' | 'error'

const EMPTY: Values = { name: '', email: '', phone: '', subject: '', message: '' }

const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID
const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID
const publicKey = process.env.NEXT_PUBLIC_PUBLIC_ID
const isConfigured = Boolean(serviceId && templateId && publicKey)

function validate(values: Values): Errors {
  const errors: Errors = {}

  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.'
  if (values.phone.replace(/\D/g, '').length < 7)
    errors.phone = 'Please enter a phone number we can reach you on.'
  if (!values.subject) errors.subject = 'Please choose what the matter involves.'
  if (values.message.trim().length < 10)
    errors.message = 'Please tell us a little more — at least a sentence.'

  return errors
}

const fieldClass = (hasError: boolean) =>
  `w-full rounded-xl border bg-paper-100 px-4 py-3.5 text-[0.9375rem] text-harbor
   transition duration-200 placeholder:text-body-faint
   focus:border-copper-500 focus:bg-white
   ${hasError ? 'border-red-400 bg-red-50/60' : 'border-harbor/15 hover:border-harbor/25'}`

/** Chevron for the native select, inlined so it needs no network request. */
const CHEVRON =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23586674' stroke-width='1.6'%3E%3Cpath d='M3 6l5 5 5-5'/%3E%3C/svg%3E\")"

export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  const update = (field: Fields) => (event: { target: { value: string } }) => {
    const next = { ...values, [field]: event.target.value }
    setValues(next)
    // Only re-validate live once the form has been submitted once, so people
    // aren't scolded while they are still typing their first answer.
    if (submitted) setErrors(validate(next))
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)

    const nextErrors = validate(values)
    setErrors(nextErrors)

    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus()
      return
    }

    // Honeypot: real people leave this hidden field empty.
    if (formRef.current?.querySelector<HTMLInputElement>('[name="company"]')?.value) {
      setStatus('sent')
      return
    }

    if (!isConfigured) {
      setStatus('error')
      return
    }

    setStatus('sending')

    try {
      await emailjs.send(
        serviceId as string,
        templateId as string,
        {
          // Every field is sent under both naming conventions in use by EmailJS
          // templates: the stock "Contact Us" template reads {{name}}, {{email}},
          // {{title}} and {{time}}, while hand-written ones usually read
          // {{from_name}} and {{contact_email}}. Variables a template doesn't
          // reference are ignored, so sending both means the email arrives
          // complete without having to match the template exactly.
          name: values.name,
          from_name: values.name,
          email: values.email,
          contact_email: values.email,
          reply_to: values.email,
          phone: values.phone,
          phone_number: values.phone,
          title: values.subject,
          subject: values.subject,
          message: values.message,
          to_name: site.name,
          time: new Date().toLocaleString('en-US', { timeZone: 'America/Puerto_Rico' }),
        },
        { publicKey: publicKey as string },
      )

      setValues(EMPTY)
      setStatus('sent')
      window.setTimeout(() => successRef.current?.focus(), 50)
    } catch (error) {
      console.error('Contact form submission failed', error)
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="rounded-2xl border border-copper-400/50 bg-paper-100 p-8 shadow-card sm:p-10"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-copper-500 text-white">
          <FaCheck aria-hidden className="h-5 w-5" />
        </span>
        <h3 className="mt-6 font-serif text-2xl text-harbor">{contact.success.title}</h3>
        <p className="mt-3 leading-relaxed text-body-muted">{contact.success.body}</p>
        <p className="mt-6 text-sm text-body-muted">
          Need to reach us sooner?{' '}
          <a
            href={`mailto:${site.email}`}
            className="font-medium text-copper-700 underline underline-offset-4"
          >
            {site.email}
          </a>
        </p>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-2xl border border-harbor/10 bg-paper-100 p-6 shadow-card sm:p-8 lg:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={fieldClass(Boolean(errors.name))}
            placeholder="Your name"
          />
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={fieldClass(Boolean(errors.email))}
            placeholder="you@example.com"
          />
        </Field>

        <Field id="phone" label="Phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={update('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className={fieldClass(Boolean(errors.phone))}
            placeholder="(787) 000-0000"
          />
        </Field>

        <Field id="subject" label="What does it involve?" error={errors.subject}>
          <select
            id="subject"
            name="subject"
            value={values.subject}
            onChange={update('subject')}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'subject-error' : undefined}
            className={`${fieldClass(Boolean(errors.subject))} appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10 ${
              values.subject ? 'text-harbor' : 'text-body-faint'
            }`}
            style={{ backgroundImage: CHEVRON }}
          >
            <option value="">Select a category…</option>
            {serviceTitles.map((title) => (
              <option key={title} value={title}>
                {title}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field id="message" label="Tell us about the transaction" error={errors.message}>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={update('message')}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className={`${fieldClass(Boolean(errors.message))} resize-y`}
              placeholder="The property, the parties, and the closing date you are aiming for."
            />
          </Field>
        </div>
      </div>

      {/* Honeypot — hidden from people, tempting to bots. */}
      <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' ? (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-red-300 bg-red-50 px-4 py-3.5 text-sm text-red-800"
        >
          We couldn&apos;t send your message just now. Please email us directly at{' '}
          <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      ) : null}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p className="text-xs leading-relaxed text-body-faint sm:max-w-[22rem] sm:text-right">
          Submitting this form does not create an attorney-client relationship.
        </p>
      </div>
    </form>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-harbor">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  )
}
