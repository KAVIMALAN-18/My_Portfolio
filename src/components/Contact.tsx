// src/components/Contact.tsx
// Studio split contact section with spacious labels, validation, rate limiting,
// honeypot spam check, and HTML Table email delivery via Web3Forms.

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  CheckCircle,
  AlertCircle,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { personal } from '../config/portfolio';

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  _honey: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  _honey: '',
};

const checkRateLimit = (() => {
  const timestamps: number[] = [];
  return () => {
    const now = Date.now();
    const recent = timestamps.filter((t) => now - t < 60000);
    if (recent.length >= 2) return false;
    timestamps.push(now);
    return true;
  };
})();

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export default function Contact() {
  const [formData, setFormData] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const validate = (): boolean => {
    const errs: Partial<FormState> = {};

    if (!formData.name.trim()) {
      errs.name = 'Full name is required.';
    }
    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (formData.phone && !/^[+\d\s\-().]{7,16}$/.test(formData.phone.trim())) {
      errs.phone = 'Please enter a valid phone number.';
    }
    if (!formData.subject.trim()) {
      errs.subject = 'Subject line is required.';
    }
    if (!formData.message.trim()) {
      errs.message = 'Message content is required.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData._honey) return;
    if (!validate()) return;

    if (!checkRateLimit()) {
      setStatus('error');
      setErrorMessage('Too many submissions. Please wait a minute and try again.');
      return;
    }

    const accessKey = String(import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '').trim();
    if (
      !accessKey ||
      accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY' ||
      accessKey === 'YOUR_WEB3FORMS_UUID_HERE'
    ) {
      setStatus('error');
      setErrorMessage(
        'Web3Forms access key is not configured. Add VITE_WEB3FORMS_ACCESS_KEY in your .env file or contact directly via email.'
      );
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const nowIST = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'full',
        timeStyle: 'long',
      }).format(new Date());

      const userAgent = navigator.userAgent;
      const pageUrl = window.location.href;

      const cleanName = escapeHtml(formData.name.trim());
      const cleanEmail = escapeHtml(formData.email.trim());
      const cleanPhone = formData.phone.trim() ? escapeHtml(formData.phone.trim()) : 'Not provided';
      const cleanSubject = escapeHtml(formData.subject.trim());
      const cleanMessage = escapeHtml(formData.message.trim()).replace(/\n/g, '<br/>');

      const htmlTableMessage = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 650px; margin: 0 auto; padding: 24px; background-color: #09090b; border-radius: 12px; color: #fafafa;">
  <div style="text-align: center; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 2px solid #f59e0b;">
    <h2 style="color: #f59e0b; margin: 0 0 6px 0; font-size: 22px;">New Portfolio Inquiry</h2>
    <p style="color: #a1a1aa; margin: 0; font-size: 13px;">Received via Kavimalan K's Portfolio Website</p>
  </div>

  <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; background-color: #18181d; border-radius: 8px; overflow: hidden; border: 1px solid #27272a;">
    <thead>
      <tr style="background-color: #f59e0b; color: #09090b;">
        <th style="padding: 12px 16px; text-align: left; font-size: 13px; font-weight: 700; width: 30%;">Field</th>
        <th style="padding: 12px 16px; text-align: left; font-size: 13px; font-weight: 700; width: 70%;">Details</th>
      </tr>
    </thead>
    <tbody>
      <tr style="background-color: #111114; border-bottom: 1px solid #27272a;">
        <td style="padding: 12px 16px; font-size: 13px; font-weight: 600; color: #a1a1aa;">Name</td>
        <td style="padding: 12px 16px; font-size: 13px; color: #fafafa; font-weight: 700;">${cleanName}</td>
      </tr>
      <tr style="background-color: #18181d; border-bottom: 1px solid #27272a;">
        <td style="padding: 12px 16px; font-size: 13px; font-weight: 600; color: #a1a1aa;">Email</td>
        <td style="padding: 12px 16px; font-size: 13px;"><a href="mailto:${cleanEmail}" style="color: #f59e0b; text-decoration: none; font-weight: 600;">${cleanEmail}</a></td>
      </tr>
      <tr style="background-color: #111114; border-bottom: 1px solid #27272a;">
        <td style="padding: 12px 16px; font-size: 13px; font-weight: 600; color: #a1a1aa;">Phone</td>
        <td style="padding: 12px 16px; font-size: 13px; color: #fafafa;">${
          formData.phone.trim()
            ? `<a href="tel:${cleanPhone}" style="color: #10b981; text-decoration: none;">${cleanPhone}</a>`
            : 'Not provided'
        }</td>
      </tr>
      <tr style="background-color: #18181d; border-bottom: 1px solid #27272a;">
        <td style="padding: 12px 16px; font-size: 13px; font-weight: 600; color: #a1a1aa;">Subject</td>
        <td style="padding: 12px 16px; font-size: 13px; color: #fafafa; font-weight: 600;">${cleanSubject}</td>
      </tr>
      <tr style="background-color: #111114; border-bottom: 1px solid #27272a;">
        <td style="padding: 12px 16px; font-size: 13px; font-weight: 600; color: #a1a1aa; vertical-align: top;">Message</td>
        <td style="padding: 12px 16px; font-size: 13px; color: #fafafa; line-height: 1.6;">${cleanMessage}</td>
      </tr>
      <tr style="background-color: #18181d; border-bottom: 1px solid #27272a;">
        <td style="padding: 12px 16px; font-size: 12px; font-weight: 600; color: #71717a;">Received On (IST)</td>
        <td style="padding: 12px 16px; font-size: 12px; color: #d4d4d8;">${nowIST}</td>
      </tr>
      <tr style="background-color: #111114; border-bottom: 1px solid #27272a;">
        <td style="padding: 12px 16px; font-size: 12px; font-weight: 600; color: #71717a;">Device / Browser</td>
        <td style="padding: 12px 16px; font-size: 11px; color: #a1a1aa; font-family: monospace;">${escapeHtml(
          userAgent
        )}</td>
      </tr>
      <tr style="background-color: #18181d;">
        <td style="padding: 12px 16px; font-size: 12px; font-weight: 600; color: #71717a;">Page URL</td>
        <td style="padding: 12px 16px; font-size: 12px; color: #a1a1aa;"><a href="${pageUrl}" style="color: #f59e0b; text-decoration: none;">${pageUrl}</a></td>
      </tr>
    </tbody>
  </table>

  <div style="text-align: center; font-size: 12px; color: #71717a; padding-top: 12px; border-top: 1px solid #27272a;">
    Click Reply to respond directly to <a href="mailto:${cleanEmail}" style="color: #f59e0b;">${cleanEmail}</a>
  </div>
</div>
      `.trim();

      const plainTextMessage = `
New Portfolio Message from ${formData.name.trim()} - ${formData.subject.trim()}

Name:        ${formData.name.trim()}
Email:       ${formData.email.trim()}
Phone:       ${formData.phone.trim() || 'Not provided'}
Subject:     ${formData.subject.trim()}
Message:     ${formData.message.trim()}
Received On: ${nowIST}
Device:      ${userAgent}
Page URL:    ${pageUrl}
      `.trim();

      const payload = new FormData();
      payload.append('access_key', accessKey);
      payload.append('name', formData.name.trim());
      payload.append('email', formData.email.trim());
      payload.append('phone', formData.phone.trim() || 'Not provided');
      payload.append(
        'subject',
        `New Portfolio Message from ${formData.name.trim()} – ${formData.subject.trim()}`
      );
      payload.append('message', htmlTableMessage);
      payload.append('text_fallback', plainTextMessage);
      payload.append('replyto', formData.email.trim());
      payload.append('from_name', formData.name.trim());
      payload.append('source', pageUrl);
      payload.append('botcheck', '');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });

      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(result.message || 'Unable to deliver message right now.');
      }

      setStatus('success');
      setFormData(INITIAL_FORM);
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to deliver message. Please reach out via email.'
      );
    }
  };

  return (
    <section id="contact" className="section-container relative overflow-hidden">
      <div className="max-w-2xl mb-14 sm:mb-16">
        <div
          className="font-mono-label text-xs uppercase mb-3 flex items-center gap-3"
          style={{ color: 'var(--accent-primary)' }}
        >
          <span>07 / CONTACT</span>
          <span className="h-[1px] w-12" style={{ backgroundColor: 'var(--border-strong)' }} />
        </div>
        <h2
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          style={{ color: 'var(--text-main)' }}
        >
          Let's Build Something <span className="accent-gradient-text">Together.</span>
        </h2>
        <p className="text-sm sm:text-base mt-4 leading-[1.8]" style={{ color: 'var(--text-muted)' }}>
          Open to software developer roles, collaborative builds, and engineering discussions. Every submission is delivered in a clean table format.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Direct Info */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <div className="studio-card rounded-3xl p-7 sm:p-9 space-y-7">
            <div>
              <h3
                className="font-display text-xl sm:text-2xl font-bold flex items-center gap-2.5"
                style={{ color: 'var(--text-main)' }}
              >
                <Sparkles size={20} style={{ color: 'var(--accent-primary)' }} />
                <span>Direct Channels</span>
              </h3>
              <p className="text-sm leading-[1.75] mt-2.5" style={{ color: 'var(--text-body)' }}>
                Prefer email or LinkedIn? Reach out directly through any of the channels below.
              </p>
            </div>

            <div className="space-y-3.5">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl transition-colors group"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}
                >
                  <Mail size={19} />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-label text-[10px]" style={{ color: 'var(--text-faint)' }}>
                    EMAIL
                  </div>
                  <div className="text-sm font-semibold truncate" style={{ color: 'var(--text-main)' }}>
                    {personal.email}
                  </div>
                </div>
              </a>

              <div
                className="flex items-center gap-4 p-4 rounded-2xl"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'var(--accent-secondary-soft)', color: 'var(--accent-secondary)' }}
                >
                  <MapPin size={19} />
                </div>
                <div>
                  <div className="font-mono-label text-[10px]" style={{ color: 'var(--text-faint)' }}>
                    LOCATION
                  </div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
                    {personal.location}
                  </div>
                </div>
              </div>

              {personal.phone && (
                <a
                  href={`tel:${personal.phone}`}
                  className="flex items-center gap-4 p-4 rounded-2xl"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}
                  >
                    <Phone size={19} />
                  </div>
                  <div>
                    <div className="font-mono-label text-[10px]" style={{ color: 'var(--text-faint)' }}>
                      PHONE
                    </div>
                    <div className="text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
                      {personal.phone}
                    </div>
                  </div>
                </a>
              )}
            </div>

            <div className="pt-5" style={{ borderTop: '1px solid var(--border-subtle)' }}>
              <div className="font-mono-label text-[11px] mb-3.5" style={{ color: 'var(--text-faint)' }}>
                SOCIAL PROFILES
              </div>
              <div className="flex gap-3">
                {[
                  { href: personal.github, icon: <Github size={19} />, label: 'GitHub' },
                  { href: personal.linkedin, icon: <Linkedin size={19} />, label: 'LinkedIn' },
                  { href: `mailto:${personal.email}`, icon: <Mail size={19} />, label: 'Email' },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <div className="studio-card rounded-3xl p-7 sm:p-10">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-14 space-y-5"
                >
                  <div
                    className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center"
                    style={{
                      backgroundColor: 'var(--accent-secondary-soft)',
                      color: 'var(--accent-secondary)',
                    }}
                  >
                    <CheckCircle size={34} />
                  </div>
                  <h3 className="font-display text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                    Message Delivered!
                  </h3>
                  <p className="text-sm leading-[1.8] max-w-md mx-auto" style={{ color: 'var(--text-body)' }}>
                    Thank you for reaching out. Your inquiry has been formatted and delivered to my inbox. I'll reply shortly.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn-surface px-6 py-2.5 text-xs"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <input
                    type="text"
                    name="_honey"
                    value={formData._honey}
                    onChange={handleChange}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold"
                        style={{ color: 'var(--text-body)' }}
                      >
                        Full Name <span style={{ color: 'var(--accent-primary)' }}>*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="studio-input"
                        required
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs flex items-center gap-1.5 pt-0.5">
                          <AlertCircle size={12} />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold"
                        style={{ color: 'var(--text-body)' }}
                      >
                        Email Address <span style={{ color: 'var(--accent-primary)' }}>*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className="studio-input"
                        required
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs flex items-center gap-1.5 pt-0.5">
                          <AlertCircle size={12} />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold"
                        style={{ color: 'var(--text-body)' }}
                      >
                        Phone Number <span style={{ color: 'var(--text-faint)' }}>(optional)</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="studio-input"
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-xs flex items-center gap-1.5 pt-0.5">
                          <AlertCircle size={12} />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="subject"
                        className="block text-xs font-semibold"
                        style={{ color: 'var(--text-body)' }}
                      >
                        Subject <span style={{ color: 'var(--accent-primary)' }}>*</span>
                      </label>
                      <input
                        id="subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Project / Role Inquiry"
                        className="studio-input"
                        required
                      />
                      {errors.subject && (
                        <p className="text-red-400 text-xs flex items-center gap-1.5 pt-0.5">
                          <AlertCircle size={12} />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold"
                      style={{ color: 'var(--text-body)' }}
                    >
                      Message <span style={{ color: 'var(--accent-primary)' }}>*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Share details about your project, role, or inquiry (min 10 characters)..."
                      className="studio-input resize-none"
                      required
                    />
                    {errors.message && (
                      <p className="text-red-400 text-xs flex items-center gap-1.5 pt-0.5">
                        <AlertCircle size={12} />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-xs sm:text-sm flex items-center gap-2.5"
                    >
                      <AlertCircle size={16} className="shrink-0" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-accent w-full py-4 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        <span>Delivering Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
