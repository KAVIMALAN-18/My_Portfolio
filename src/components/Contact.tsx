import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Github, Linkedin, Mail, MapPin, CheckCircle, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      setErrorMessage("Please fill out all fields.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("access_key", "43f2fe46-9c88-42ed-b091-ec17ee163b80");
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("message", formData.message);
      formDataToSend.append("subject", `New Portfolio Message from ${formData.name}`);
      formDataToSend.append("from_name", "Portfolio Contact Form");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSend
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        console.error("Web3Forms Error:", result);
        throw new Error(result.message || "Failed to send message.");
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' }); // Reset form
    } catch (error: any) {
      console.error("Form Error:", error);
      setSubmitStatus('error');
      setErrorMessage(error.message || "Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section id="contact" className="section-padding bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">Contact Me</h2>
          <p className="text-slate-400 text-lg">I'm currently looking for new opportunities. Feel free to reach out!</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Details side */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white mb-6">Let's talk about everything!</h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>

            <div className="space-y-6">
              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-center gap-5 p-6 bg-slate-900 rounded-2xl border border-slate-800 shadow-sm"
              >
                <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">Email Me</p>
                  <a href="mailto:kavimalan06@gmail.com" className="text-lg font-bold text-white hover:text-blue-600 transition-colors">
                    kavimalan06@gmail.com
                  </a>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-center gap-5 p-6 bg-slate-900 rounded-2xl border border-slate-800 shadow-sm"
              >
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
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6">Social Profiles</h4>
              <div className="flex gap-4">
                <a href="https://github.com/KAVIMALAN-18" target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 border border-slate-700 rounded-2xl hover:bg-slate-900 hover:text-white hover:-translate-y-1 transition-all shadow-sm">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/kavimalan-k-5a0bab2a1/" target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-800 border border-slate-700 rounded-2xl hover:bg-blue-600 hover:text-white hover:-translate-y-1 transition-all shadow-sm">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Form side */}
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
                  placeholder="Your name"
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
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              {submitStatus === 'success' && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-emerald-50 text-emerald-700 rounded-xl flex items-center gap-3 border border-emerald-200">
                  <CheckCircle size={20} className="text-emerald-500" />
                  <p className="text-sm font-medium">Thank you! Your message has been sent successfully.</p>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 text-red-700 rounded-xl flex items-center gap-3 border border-red-200">
                  <AlertCircle size={20} className="text-red-500" />
                  <p className="text-sm font-medium">{errorMessage}</p>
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
