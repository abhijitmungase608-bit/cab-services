import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';

interface ContactErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: ContactErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanDigits = phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 8) {
      nextErrors.message = 'Please enter a brief message (at least 8 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    const whatsappMsg = [
      '*Contact Enquiry — Royal Horizon Cabs*',
      `• *Name:* ${name.trim()}`,
      `• *Phone:* ${phone.trim()}`,
      `• *Email:* ${email.trim()}`,
      `• *Message:* ${message.trim()}`,
    ].join('\n');
    window.open(buildWhatsAppUrl(whatsappMsg), '_blank', 'noopener,noreferrer');
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl font-extrabold text-royal-950 sm:text-4xl">
            Contact Us
          </h2>
          <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
            We are here to help!
          </p>
        </div>

        {/* Two-column Info + Map matching reference */}
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-100 bg-slate-50/70 p-6 sm:p-8 card-shadow lg:grid-cols-12">
          {/* Left: Clean Contact Icons & Info */}
          <div className="lg:col-span-5 space-y-6">
            <a href={SITE_CONFIG.phoneHref} className="flex items-center gap-4 group">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-royal-900 text-white shadow-sm group-hover:bg-amber-400 group-hover:text-royal-950 transition-colors">
                <Phone className="h-5 w-5" />
              </div>
              <span className="font-display text-base sm:text-lg font-bold text-royal-950 group-hover:text-royal-700">
                {SITE_CONFIG.phoneDisplay}
              </span>
            </a>

            <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-4 group">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-royal-900 text-white shadow-sm group-hover:bg-amber-400 group-hover:text-royal-950 transition-colors">
                <Mail className="h-5 w-5" />
              </div>
              <span className="font-display text-sm sm:text-base font-bold text-royal-950 break-all group-hover:text-royal-700">
                {SITE_CONFIG.email}
              </span>
            </a>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-royal-900 text-white shadow-sm">
                <MapPin className="h-5 w-5" />
              </div>
              <span className="text-sm font-semibold leading-relaxed text-slate-700">
                {SITE_CONFIG.officeAddress}
              </span>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-royal-900 text-white transition hover:bg-amber-400 hover:text-royal-950"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-royal-900 text-white transition hover:bg-amber-400 hover:text-royal-950"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-royal-900 text-white transition hover:bg-amber-400 hover:text-royal-950"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-royal-900 text-white transition hover:bg-amber-400 hover:text-royal-950"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Google Maps Embed */}
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 min-h-[280px] sm:min-h-[320px] bg-slate-100">
            <iframe
              title="Royal Horizon Cabs Office Location"
              src={SITE_CONFIG.mapEmbedUrl}
              className="h-full w-full min-h-[280px] sm:min-h-[320px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        {/* Contact Enquiry Form */}
        <div className="mt-10 rounded-3xl border border-slate-100 bg-white p-6 sm:p-9 card-shadow">
          <div className="mb-6">
            <h3 className="font-display text-2xl font-extrabold text-royal-950">
              Send Us a Message
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Share your travel dates, corporate requirements, or custom itinerary and our team will
              respond promptly.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-600/20"
                />
                {errors.name && <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700"
                >
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="+91 80109 47110"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-600/20"
                />
                {errors.phone && <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-600/20"
                />
                {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-700"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tell us about your pickup city, destination, date, or corporate package enquiry..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-600/20"
              />
              {errors.message && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
              )}
            </div>

            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-extrabold text-royal-950 shadow-md shadow-amber-400/20 transition-all hover:bg-amber-300 hover:-translate-y-0.5 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Submit Enquiry
              </button>

              {submitted && (
                <div className="flex items-center gap-2 text-sm font-medium text-emerald-700">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  <span>Enquiry forwarded via WhatsApp! Our team will contact you shortly.</span>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
