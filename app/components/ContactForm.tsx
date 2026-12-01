'use client'

import { useState, FormEvent } from 'react'
import { contact, services } from '../data/site'
import styles from './ContactForm.module.css'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = new FormData(e.currentTarget)
    const payload = {
      name: form.get('name'),
      email: form.get('email'),
      company: form.get('company'),
      services: form.getAll('services').join(', '),
      timeline: form.get('timeline'),
      message: form.get('message'),
      _subject: 'Quote request via scriptcollective.com',
    }
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className={styles.sent} role="status">
        <p className={styles.sentTitle}>Thanks, we got it.</p>
        <p>We&apos;ll get back to you shortly with questions or a first estimate.</p>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.row}>
        <label className={styles.field}>
          <span>Name</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label className={styles.field}>
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <label className={styles.field}>
        <span>Company</span>
        <input name="company" autoComplete="organization" />
      </label>

      <fieldset className={styles.chips}>
        <legend>What do you need?</legend>
        {services.map((s) => (
          <label key={s.id} className={styles.chip}>
            <input type="checkbox" name="services" value={s.title} />
            <span>{s.title}</span>
          </label>
        ))}
      </fieldset>

      <label className={styles.field}>
        <span>When do you need it?</span>
        <select name="timeline" defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          <option>Within a month</option>
          <option>1–3 months</option>
          <option>Later this year</option>
          <option>Just exploring</option>
        </select>
      </label>

      <label className={styles.field}>
        <span>Tell us about the project</span>
        <textarea name="message" rows={5} required placeholder="What it's for, where it will be used, any references or deadlines." />
      </label>

      {status === 'error' && (
        <p className={styles.error} role="alert">
          Something went wrong. Try again, or email us at {contact.email}.
        </p>
      )}

      <button type="submit" className={styles.submit} disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send request'}
      </button>
    </form>
  )
}
