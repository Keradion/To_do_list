'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import type { Dictionary } from '@/content/dictionaries';
import { localePath, type Locale } from '@/lib/i18n';
import { siteConfig } from '@/lib/site';

const LEADS_STORAGE_KEY = 'lingua-det-leads';
const TOTAL_STEPS = 6;
const NAME_STEP = 3;
const CONTACT_STEP = 4;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string) {
  return phone.replace(/\D/g, '').length >= 9;
}

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

export function GiveawayWizard({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary['giveawayEntry'];
}) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = (s: number): boolean => {
    const next: FieldErrors = {};
    if (s === NAME_STEP) {
      if (!form.firstName.trim()) next.firstName = dict.errors.firstNameRequired;
      if (!form.lastName.trim()) next.lastName = dict.errors.lastNameRequired;
    }
    if (s === CONTACT_STEP) {
      const email = form.email.trim();
      const phone = form.phone.trim();
      if (!email) next.email = dict.errors.emailRequired;
      else if (!isValidEmail(email)) next.email = dict.errors.emailInvalid;
      if (!phone) next.phone = dict.errors.phoneRequired;
      else if (!isValidPhone(phone)) next.phone = dict.errors.phoneInvalid;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (!validate(step)) return;
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  };

  const goPrev = () => setStep((s) => Math.max(s - 1, 1));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (step !== TOTAL_STEPS) return;
    if (!validate(NAME_STEP)) {
      setStep(NAME_STEP);
      return;
    }
    if (!validate(CONTACT_STEP)) {
      setStep(CONTACT_STEP);
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    const payload = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      locale,
      source: 'monthly-det-giveaway',
      submittedAt: new Date().toISOString(),
    };

    try {
      if (siteConfig.formEndpoint) {
        const body = new FormData();
        Object.entries(payload).forEach(([k, v]) => body.append(k, String(v)));
        const res = await fetch(siteConfig.formEndpoint, {
          method: 'POST',
          body,
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('fail');
      } else {
        const existing = JSON.parse(localStorage.getItem(LEADS_STORAGE_KEY) || '[]');
        existing.push(payload);
        localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(existing));
      }
      setDone(true);
    } catch {
      setSubmitError(dict.errors.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="entry">
      <div className="entry__shell">
        {!done ? (
          <header className="entry__header">
            <p className="entry__eyebrow">{dict.eyebrow}</p>
            <h1 className="entry__title">{dict.title}</h1>
            <p className="entry__lede">{dict.lede}</p>
          </header>
        ) : null}

        {!done ? (
          <nav className="entry__progress" aria-label="Form progress">
            <ol className="entry__steps">
              {dict.steps.map((label, i) => {
                const n = i + 1;
                return (
                  <li
                    key={label}
                    className={`entry__step${n === step ? ' is-active' : ''}${n < step ? ' is-complete' : ''}`}
                    aria-current={n === step ? 'step' : undefined}
                  >
                    <span className="entry__step-num" aria-hidden="true">
                      {n}
                    </span>
                    <span className="entry__step-label">{label}</span>
                  </li>
                );
              })}
            </ol>
            <p className="entry__progress-text" aria-live="polite">
              {dict.stepProgress
                .replace('{step}', String(step))
                .replace('{total}', String(TOTAL_STEPS))}
            </p>
          </nav>
        ) : null}

        {done ? (
          <div className="entry__done" tabIndex={-1}>
            <div className="entry__done-icon" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12.5l5 5L20 7.5"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="entry__done-title">{dict.doneTitle}</h2>
            <p className="entry__done-text">{dict.doneText}</p>
            <Link href={localePath(locale, '/')} className="btn btn--teal">
              {dict.doneCta}
            </Link>
          </div>
        ) : (
          <>
            {submitError ? (
              <div className="entry__alert entry__alert--error" role="alert">
                {submitError}
              </div>
            ) : null}

            <form className="entry__form" onSubmit={submit} noValidate>
              <section
                className={`entry__panel${step === 1 ? ' is-active' : ''}`}
                hidden={step !== 1}
              >
                <h2 className="entry__panel-title">{dict.includedTitle}</h2>
                <ul className="entry__perks entry__perks--last">
                  {dict.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="entry__actions">
                  <button type="button" className="btn btn--teal" onClick={goNext}>
                    {dict.continue}
                  </button>
                </div>
              </section>

              <section
                className={`entry__panel${step === 2 ? ' is-active' : ''}`}
                hidden={step !== 2}
              >
                <h2 className="entry__panel-title">{dict.requirementsTitle}</h2>
                <ul className="entry__perks entry__perks--last">
                  {dict.requirements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="entry__actions entry__actions--split">
                  <button type="button" className="btn btn--outline" onClick={goPrev}>
                    {dict.back}
                  </button>
                  <button type="button" className="btn btn--teal" onClick={goNext}>
                    {dict.continue}
                  </button>
                </div>
              </section>

              <section
                className={`entry__panel${step === NAME_STEP ? ' is-active' : ''}`}
                hidden={step !== NAME_STEP}
              >
                <h2 className="entry__panel-title">{dict.nameTitle}</h2>
                <p className="entry__panel-hint">{dict.nameHint}</p>
                <div className="entry__field">
                  <label htmlFor="firstName">{dict.firstName}</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    autoComplete="given-name"
                    placeholder={dict.firstPlaceholder}
                    value={form.firstName}
                    className={errors.firstName ? 'is-error' : undefined}
                    aria-invalid={!!errors.firstName}
                    onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
                  />
                  <span className="entry__error" aria-live="polite">
                    {errors.firstName}
                  </span>
                </div>
                <div className="entry__field">
                  <label htmlFor="lastName">{dict.lastName}</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    autoComplete="family-name"
                    placeholder={dict.lastPlaceholder}
                    value={form.lastName}
                    className={errors.lastName ? 'is-error' : undefined}
                    aria-invalid={!!errors.lastName}
                    onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
                  />
                  <span className="entry__error" aria-live="polite">
                    {errors.lastName}
                  </span>
                </div>
                <div className="entry__actions entry__actions--split">
                  <button type="button" className="btn btn--outline" onClick={goPrev}>
                    {dict.back}
                  </button>
                  <button type="button" className="btn btn--teal" onClick={goNext}>
                    {dict.continue}
                  </button>
                </div>
              </section>

              <section
                className={`entry__panel${step === CONTACT_STEP ? ' is-active' : ''}`}
                hidden={step !== CONTACT_STEP}
              >
                <h2 className="entry__panel-title">{dict.contactTitle}</h2>
                <p className="entry__panel-hint">{dict.contactHint}</p>
                <div className="entry__field">
                  <label htmlFor="email">{dict.email}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    placeholder={dict.emailPlaceholder}
                    value={form.email}
                    className={errors.email ? 'is-error' : undefined}
                    aria-invalid={!!errors.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  />
                  <span className="entry__error" aria-live="polite">
                    {errors.email}
                  </span>
                </div>
                <div className="entry__field">
                  <label htmlFor="phone">{dict.phone}</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    autoComplete="tel"
                    placeholder={dict.phonePlaceholder}
                    value={form.phone}
                    className={errors.phone ? 'is-error' : undefined}
                    aria-invalid={!!errors.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                  <span className="entry__error" aria-live="polite">
                    {errors.phone}
                  </span>
                </div>
                <div className="entry__actions entry__actions--split">
                  <button type="button" className="btn btn--outline" onClick={goPrev}>
                    {dict.back}
                  </button>
                  <button type="button" className="btn btn--teal" onClick={goNext}>
                    {dict.continue}
                  </button>
                </div>
              </section>

              <section
                className={`entry__panel${step === 5 ? ' is-active' : ''}`}
                hidden={step !== 5}
              >
                <h2 className="entry__panel-title">{dict.telegramTitle}</h2>
                <p className="entry__panel-hint">{dict.telegramHint}</p>
                <a
                  className="entry__telegram"
                  href={siteConfig.telegramChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="entry__telegram-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path
                        fill="currentColor"
                        d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
                      />
                    </svg>
                  </span>
                  <span className="entry__telegram-copy">
                    <strong>Open @linguatesting</strong>
                    <span>Tap to join the channel, then continue below</span>
                  </span>
                </a>
                <div className="entry__actions entry__actions--split">
                  <button type="button" className="btn btn--outline" onClick={goPrev}>
                    {dict.back}
                  </button>
                  <button type="button" className="btn btn--teal" onClick={goNext}>
                    {dict.telegramJoined}
                  </button>
                </div>
              </section>

              <section
                className={`entry__panel${step === TOTAL_STEPS ? ' is-active' : ''}`}
                hidden={step !== TOTAL_STEPS}
              >
                <h2 className="entry__panel-title">{dict.confirmTitle}</h2>
                <p className="entry__panel-hint">{dict.confirmHint}</p>
                <dl className="entry__review">
                  <div className="entry__review-row">
                    <dt>{dict.reviewName}</dt>
                    <dd>
                      <span>
                        {form.firstName} {form.lastName}
                      </span>
                      <button
                        type="button"
                        className="entry__edit"
                        onClick={() => setStep(NAME_STEP)}
                      >
                        {dict.edit}
                      </button>
                    </dd>
                  </div>
                  <div className="entry__review-row">
                    <dt>{dict.reviewEmail}</dt>
                    <dd>
                      <span>{form.email}</span>
                      <button
                        type="button"
                        className="entry__edit"
                        onClick={() => setStep(CONTACT_STEP)}
                      >
                        {dict.edit}
                      </button>
                    </dd>
                  </div>
                  <div className="entry__review-row">
                    <dt>{dict.reviewPhone}</dt>
                    <dd>
                      <span>{form.phone}</span>
                      <button
                        type="button"
                        className="entry__edit"
                        onClick={() => setStep(CONTACT_STEP)}
                      >
                        {dict.edit}
                      </button>
                    </dd>
                  </div>
                </dl>
                <p className="entry__privacy">{dict.privacy}</p>
                <div className="entry__actions entry__actions--split">
                  <button type="button" className="btn btn--outline" onClick={goPrev}>
                    {dict.back}
                  </button>
                  <button
                    type="submit"
                    className="btn btn--teal entry__submit"
                    disabled={submitting}
                  >
                    {submitting ? dict.submitting : dict.submit}
                  </button>
                </div>
              </section>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
