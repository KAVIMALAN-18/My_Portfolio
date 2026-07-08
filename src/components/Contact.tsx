import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Github, Linkedin, Mail, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { contactConfig } from '../config/contactInfo';

interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

const initialFormState: ContactFormState = {
  name: '',
  email: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const isUuid = (value: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setSubmitStatus('error');
      setErrorMessage('Please complete the required fields before sending your message.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setSubmitStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    const accessKey = String(import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '').trim();
    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY' || accessKey === 'YOUR_ACCESS_KEY' || accessKey === 'REPLACE_ME' || !isUuid(accessKey)) {
      setSubmitStatus('error');
      setErrorMessage('Invalid Web3Forms access key. Update VITE_WEB3FORMS_ACCESS_KEY in .env with a valid UUID.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const formDataPayload = new FormData();
      formDataPayload.append('access_key', accessKey);
      formDataPayload.append('name', name);
      formDataPayload.append('email', email);
      formDataPayload.append('message', message);
      formDataPayload.append('subject', `Portfolio inquiry from ${name}`);
      formDataPayload.append('source', window.location.href);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formDataPayload,
      });

      const result = await response.json();
      if (!response.ok || result.success !== true) {
        const apiMessage = result.message || result.error || 'Unable to send your message right now.';
        throw new Error(apiMessage);
      }

      setSubmitStatus('success');
      setFormData(initialFormState);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unable to send your message right now.';
      setSubmitStatus('error');
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-slate-950 py-20 px-6 text-slate-100">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">Contact Me</h2>
          <p className="text-slate-400 text-lg">I welcome professional inquiries, collaborations, and opportunities to contribute to meaningful projects.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white mb-6">I would be pleased to connect.</h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Whether you are discussing a project, exploring a collaboration, or considering a professional opportunity, I would be happy to hear from you.
            </p>

            <div className="space-y-6">
              <motion.div whileHover={{ x: 5 }} className="flex items-center gap-5 p-6 bg-slate-900 rounded-2xl border border-slate-800 shadow-sm">
                <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">Email</p>
                  <a href={`mailto:${contactConfig.email}`} className="text-lg font-bold text-white hover:text-blue-600 transition-colors">
                    {contactConfig.email}
                  </a>
                </div>
              </motion.div>

              <motion.div whileHover={{ x: 5 }} className="flex items-center gap-5 p-6 bg-slate-900 rounded-2xl border border-slate-800 shadow-sm">
                <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">Location</p>
                  <p className="text-lg font-bold text-white">Udumalpet, India</p>
                </div>
              </motion.div>
            </div>

            <div className="pt-8">
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6">Professional Profiles</h4>
              <div className="flex gap-4">
                <a href={contactConfig.githubUrl} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 border border-slate-700 rounded-2xl hover:bg-slate-900 hover:text-white hover:-translate-y-1 transition-all shadow-sm">
                  <Github size={24} />
                </a>
                <a href={contactConfig.linkedinUrl} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 border border-slate-700 rounded-2xl hover:bg-blue-600 hover:text-white hover:-translate-y-1 transition-all shadow-sm">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 p-8 md:p-12 rounded-3xl border border-slate-800 shadow-xl shadow-black/50"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-semibold text-slate-200 ml-1">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-slate-950 border border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-white placeholder:text-slate-400"
                  placeholder="Your full name"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-semibold text-slate-200 ml-1">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-slate-950 border border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-white placeholder:text-slate-400"
                  placeholder="name@company.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-slate-200 ml-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-6 py-4 bg-slate-950 border border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-white placeholder:text-slate-400 resize-none"
                  placeholder="Please share a brief overview of your project or inquiry..."
                ></textarea>
              </div>

              {submitStatus === 'success' && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-emerald-50 text-emerald-700 rounded-xl flex items-center gap-3 border border-emerald-200">
                  <CheckCircle size={20} className="text-emerald-500" />
                  <p className="text-sm font-medium">✓ Thank you for reaching out! Your message has been sent successfully. I will review it and reply soon.</p>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 text-red-700 rounded-xl flex items-center gap-3 border border-red-200">
                  <AlertCircle size={20} className="text-red-500" />
                  <p className="text-sm font-medium">{errorMessage || 'Unable to send your message at the moment. Please try again later.'}</p>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-lg flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
