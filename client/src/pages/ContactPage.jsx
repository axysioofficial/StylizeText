import { useState } from 'react';
import { CheckCircle2, Clock, Loader2, Mail, MessageSquare, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout.jsx';
import { submitContactForm } from '../api/client.js';
import { SITE_NAME, SITE_URL } from '../config/seoPages.js';

const SUBJECT_OPTIONS = [
  'General Inquiry',
  'Suggest a New Font Style',
  'Bug Report / Rendering Issue',
  'Partnership or Feedback',
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await submitContactForm(form);
      setStatus('success');
      setFeedback(res?.message || 'Thank you! Your message has been sent.');
      setForm({ name: '', email: '', subject: 'General Inquiry', message: '' });
    } catch (err) {
      setStatus('error');
      setFeedback(err.message || 'Unable to send message right now. Please try again.');
    }
  };

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${SITE_NAME}`,
    url: `${SITE_URL}/contact`,
    description:
      'Contact the StylizeText team for font suggestions, bug reports, feedback, or general questions.',
  };

  return (
    <PageLayout
      path="/contact"
      navLabel="Contact Us"
      title="Contact Us — Feedback, Bug Reports & Font Suggestions | StylizeText"
      description="Get in touch with the StylizeText team to suggest new Unicode font styles, report rendering bugs, or share feedback."
      keywords="contact stylizetext, suggest fancy font, report font bug, stylizetext support"
      badge="Get In Touch"
      h1Start="Contact"
      h1Accent="StylizeText"
      subtitle="Have an idea for a new font style, spotted a rendering quirk, or just want to say hello? Drop us a message below."
      extraSchemas={[contactSchema]}
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.35fr] lg:items-start">
        {/* Left Info Cards */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#334155] bg-[#1E293B]/85 p-5">
            <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#A78BFA]">
              <Mail className="h-5 w-5" />
            </span>
            <h2 className="text-[15px] font-semibold text-[#F8FAFC]">Email Support</h2>
            <p className="mt-1 text-[13px] text-[#94A3B8]">
              Reach us directly for partnerships, feedback, or support inquiries.
            </p>
            <p className="mt-2 text-[13.5px] font-medium text-[#A78BFA]">
              support@stylizetext.com
            </p>
          </div>

          <div className="rounded-2xl border border-[#334155] bg-[#1E293B]/85 p-5">
            <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#A78BFA]">
              <Clock className="h-5 w-5" />
            </span>
            <h2 className="text-[15px] font-semibold text-[#F8FAFC]">Response Time</h2>
            <p className="mt-1 text-[13px] text-[#94A3B8]">
              We typically reply within 24–48 business hours.
            </p>
          </div>

          <div className="rounded-2xl border border-[#334155] bg-[#1E293B]/85 p-5">
            <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#A78BFA]">
              <MessageSquare className="h-5 w-5" />
            </span>
            <h2 className="text-[15px] font-semibold text-[#F8FAFC]">Looking for Quick Answers?</h2>
            <p className="mt-1 text-[13px] text-[#94A3B8]">
              Check our{' '}
              <Link to="/faq" className="font-medium text-[#A78BFA] hover:underline">
                FAQ
              </Link>{' '}
              or{' '}
              <Link to="/how-it-works" className="font-medium text-[#A78BFA] hover:underline">
                How It Works
              </Link>{' '}
              guide for instant answers.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-[#334155] bg-[#1E293B]/90 p-6 shadow-lg sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-[12.5px] font-semibold text-[#F8FAFC]">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={form.name}
                onChange={handleChange}
                placeholder="Alex Rivera"
                className="w-full rounded-xl border border-[#334155] bg-[#0F172A] px-3.5 py-2.5 text-[14px] text-[#F8FAFC] placeholder-[#64748B] transition-colors focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/25"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-[12.5px] font-semibold text-[#F8FAFC]">
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={160}
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#334155] bg-[#0F172A] px-3.5 py-2.5 text-[14px] text-[#F8FAFC] placeholder-[#64748B] transition-colors focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/25"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="mb-1.5 block text-[12.5px] font-semibold text-[#F8FAFC]">
              Topic
            </label>
            <select
              id="contact-subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              className="w-full rounded-xl border border-[#334155] bg-[#0F172A] px-3.5 py-2.5 text-[14px] text-[#F8FAFC] transition-colors focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/25"
            >
              {SUBJECT_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#0F172A]">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1.5 block text-[12.5px] font-semibold text-[#F8FAFC]">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              minLength={10}
              maxLength={2000}
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us how we can help or describe a font style you'd like added..."
              className="w-full resize-y rounded-xl border border-[#334155] bg-[#0F172A] px-3.5 py-2.5 text-[14px] text-[#F8FAFC] placeholder-[#64748B] transition-colors focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/25"
            />
          </div>

          {status === 'success' && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-xl border border-[#10B981]/40 bg-[#10B981]/10 px-4 py-3 text-[13.5px] text-[#6EE7B7]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
              <span>{feedback}</span>
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-[13.5px] text-red-300"
            >
              {feedback}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="btn-shimmer inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9] px-6 py-3 text-[14px] font-semibold text-white shadow-lg shadow-[#8B5CF6]/25 transition-all hover:shadow-[#8B5CF6]/45 disabled:opacity-75 sm:w-auto"
          >
            {status === 'submitting' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
          </button>
        </form>
      </div>
    </PageLayout>
  );
}
