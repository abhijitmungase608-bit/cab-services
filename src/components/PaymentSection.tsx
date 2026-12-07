import { useState } from 'react';
import { Check, Copy, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import upiQrImg from '../assets/upi-qr.jpg';

export default function PaymentSection() {
  const [copied, setCopied] = useState(false);
  const { payment } = SITE_CONFIG;

  const copyUpi = async () => {
    try {
      await navigator.clipboard.writeText(payment.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="bg-gradient-to-b from-sky-50/70 to-white py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching reference */}
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl font-extrabold text-royal-950 sm:text-4xl">
            Payment Details
          </h2>
          <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
            Secure &amp; Convenient Payment Options
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white border border-slate-100 card-shadow p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            {/* Left: QR Code + Scan & Pay + UPI ID + 100% Secure Payments */}
            <div className="md:col-span-6 flex flex-col items-center text-center md:border-r md:border-slate-100 md:pr-8">
              <div className="flex h-48 w-48 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm">
                <img
                  src={upiQrImg}
                  alt={`UPI QR Code for ${payment.upiId}`}
                  className="h-full w-full object-contain"
                />
              </div>

              <h3 className="mt-4 font-display text-lg font-extrabold text-royal-950">
                Scan &amp; Pay
              </h3>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-royal-950">
                  UPI ID: <span className="font-mono">{payment.upiId}</span>
                </span>
                <button
                  type="button"
                  onClick={copyUpi}
                  className="inline-flex items-center gap-1 rounded-lg bg-royal-900 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-amber-400 hover:text-royal-950 cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-royal-800">
                <ShieldCheck className="h-4 w-4 text-royal-700" />
                {payment.securityLabel}
              </div>
              <p className="mt-1.5 max-w-xs text-[11px] text-slate-500">{payment.note}</p>
            </div>

            {/* Right: Branded Payment App Badges matching reference */}
            <div className="md:col-span-6 flex flex-col items-center justify-center space-y-5">
              {/* Google Pay */}
              <div className="flex w-full max-w-xs items-center justify-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 px-6 py-4 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm font-display text-lg font-extrabold">
                  <span className="text-blue-600">G</span>
                </span>
                <span className="font-display text-xl font-bold text-slate-800">GPay</span>
              </div>

              {/* PhonePe */}
              <div className="flex w-full max-w-xs items-center justify-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 px-6 py-4 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-700 text-white font-bold text-base">
                  पे
                </span>
                <span className="font-display text-xl font-bold text-purple-900">PhonePe</span>
              </div>

              {/* Paytm */}
              <div className="flex w-full max-w-xs items-center justify-center rounded-2xl border border-slate-100 bg-slate-50/80 px-6 py-4 shadow-sm">
                <span className="font-display text-2xl font-extrabold tracking-tight">
                  <span className="text-royal-900">Pay</span>
                  <span className="text-sky-500">tm</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
