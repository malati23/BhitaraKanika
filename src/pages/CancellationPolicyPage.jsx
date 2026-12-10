import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Calculator,
  CheckCircle2,
  Clock,
  Phone,
  Send,
  ShieldAlert,
} from 'lucide-react';
import SeoHead from '../components/SeoHead/SeoHead';
import { SITE_INFO } from '../data/homestayData';

const POLICY_TIERS = [
  {
    window: 'Within 6 Hours of Booking',
    deduction: '25% Cancellation Fee',
    refund: '75% Refundable',
    detail:
      'Cancellations made within 6 hours after booking qualify for a 75% refund of the total booking amount.',
    badgeClass: 'bg-forest-800 text-cream-50',
  },
  {
    window: 'Within 48 Hours of Check-In',
    deduction: '50% Cancellation Fee',
    refund: '50% Refundable',
    detail:
      'Cancellations made within 48 hours prior to 10:30 AM check-in receive a 50% refund.',
    badgeClass: 'bg-gold-500 text-forest-950',
  },
  {
    window: 'Within 24 Hours of Check-In',
    deduction: '100% Cancellation Fee',
    refund: 'Non-Refundable',
    detail:
      'No-shows or cancellations within 24 hours of 10:30 AM check-in are non-refundable.',
    badgeClass: 'bg-red-700 text-white',
  },
];

const WEB3FORMS_ACCESS_KEY = 'aeb10c8c-e3dd-496c-a84e-f6bf8ee6608e';
const WHATSAPP_NUMBER = SITE_INFO.phones[0].replace(/[^0-9]/g, '');

export default function CancellationPolicyPage() {
  const [amount, setAmount] = useState('3500');
  const [hoursBefore, setHoursBefore] = useState('72+');
  const [cancelForm, setCancelForm] = useState({
    name: '',
    phone: '',
    email: '',
    checkIn: '',
    reason: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCancelSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg('');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Cancellation Request from ${cancelForm.name} — ${SITE_INFO.name}`,
          from_name: cancelForm.name,
          ...cancelForm,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to send cancellation request.');
      }
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err.message || 'Unable to send email right now. Please try WhatsApp.');
    } finally {
      setSending(false);
    }
  };

  const handleCancelWhatsApp = () => {
    const lines = [
      `*Booking Cancellation Request — ${SITE_INFO.name}*`,
      `Name: ${cancelForm.name || '-'}`,
      `Phone: ${cancelForm.phone || '-'}`,
      `Email: ${cancelForm.email || '-'}`,
      `Check-In Date: ${cancelForm.checkIn || '-'}`,
      `Reason: ${cancelForm.reason || '-'}`,
    ];
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const numericAmount = Math.max(0, Number(amount) || 0);
  const deductionRate =
    hoursBefore === '72+' ? 0.25 : hoursBefore === '24-48' ? 0.5 : 1;
  const deductionAmount = Math.round(numericAmount * deductionRate);
  const refundAmount = Math.max(0, numericAmount - deductionAmount);

  return (
    <>
      <SeoHead
        title={`Cancellation & Refund Policy | ${SITE_INFO.name}`}
        description={`Room booking cancellation and refund policy for ${SITE_INFO.name} in Bankual, Dangamala, Kendrapara, Odisha 754248.`}
        canonicalPath="/cancellation-policy"
      />

      <section className="bg-cream-50 pt-28 sm:pt-36 pb-20 sm:pb-28 text-forest-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-olive-700">
              Booking Terms
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-medium text-forest-900">
              Cancellation &amp; Refund Policy
            </h1>
            <div className="mx-auto mt-4 h-px w-16 bg-gold-500" aria-hidden="true" />
            <p className="mt-4 text-sm sm:text-base text-forest-900/75 leading-relaxed">
              Standard check-in time is <strong>{SITE_INFO.checkIn}</strong> and check-out is{' '}
              <strong>{SITE_INFO.checkOut}</strong>. Refunds are calculated based on how many
              hours before check-in you submit your cancellation request.
            </p>
          </div>

          {/* 3-Tier Policy Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {POLICY_TIERS.map((tier) => (
              <div
                key={tier.window}
                className="bg-white border border-olive-700/20 p-7 flex flex-col justify-between shadow-sm rounded-lg"
              >
                <div>
                  <span
                    className={`inline-block px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] rounded ${tier.badgeClass}`}
                  >
                    {tier.refund}
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-medium text-forest-900">
                    {tier.window}
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-olive-700">{tier.deduction}</p>
                  <p className="mt-3 text-sm leading-relaxed text-forest-900/75">
                    {tier.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Refund Calculator + Direct Cancellation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white border border-olive-700/20 p-7 sm:p-9 shadow-sm rounded-lg">
              <div className="flex items-center gap-2.5 mb-5">
                <Calculator className="h-5 w-5 text-gold-600" aria-hidden="true" />
                <h2 className="font-display text-2xl font-medium text-forest-900">
                  Refund Calculator
                </h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="calc-amount"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-700 mb-2"
                  >
                    Total Booking Amount (₹)
                  </label>
                  <input
                    id="calc-amount"
                    type="number"
                    min="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full border border-forest-900/20 bg-cream-50 px-4 py-3 text-sm text-forest-900 rounded focus:border-forest-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="calc-window"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-700 mb-2"
                  >
                    Cancellation Time Before Check-In ({SITE_INFO.checkIn})
                  </label>
                  <select
                    id="calc-window"
                    value={hoursBefore}
                    onChange={(e) => setHoursBefore(e.target.value)}
                    className="w-full border border-forest-900/20 bg-cream-50 px-4 py-3 text-sm text-forest-900 rounded focus:border-forest-800 focus:outline-none"
                  >
                    <option value="72+">Within 6 hours of booking (25% cut)</option>
                    <option value="24-48">Within 48 hours of check-in (50% cut)</option>
                    <option value="<24">Within 24 hours of check-in (Non-refundable)</option>
                  </select>
                </div>

                <div className="border-t border-olive-700/15 pt-4 grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-cream-100 p-4 border border-olive-700/15 rounded">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-olive-700 font-semibold">
                      Cancellation Fee
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-forest-900">
                      ₹{deductionAmount.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="bg-forest-900 p-4 text-cream-50 rounded">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-gold-300 font-semibold">
                      Refundable Amount
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-white">
                      ₹{refundAmount.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-forest-900 text-cream-50 p-7 sm:p-9 space-y-5 rounded-lg">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-5 w-5 text-gold-400" aria-hidden="true" />
                <h2 className="font-display text-2xl font-medium text-white">
                  How to Request a Cancellation
                </h2>
              </div>

              <ul className="space-y-3 text-sm text-cream-50/85 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-gold-400 shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    Refunds are processed within 5–7 business days to your original payment method.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-400 shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    Date rescheduling is subject to room availability and seasonal tariff differences.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 text-gold-400 shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    Please share your booking name, check-in date, and phone number when cancelling.
                  </span>
                </li>
              </ul>

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${SITE_INFO.phones[0].replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 bg-gold-500 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-forest-950 transition-colors hover:bg-gold-400 rounded"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_INFO.phones[0]}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center border border-cream-50/35 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-cream-50 transition-colors hover:bg-cream-50/10 rounded"
                >
                  Contact / Email Desk
                </Link>
              </div>

              <p className="text-xs text-cream-50/65 pt-2">
                Looking to book a room?{' '}
                <Link to="/rooms" className="text-gold-300 underline">
                  Return to Rooms &amp; Villas
                </Link>
              </p>
            </div>
          </div>

          {/* Cancellation Request Form */}
          <div className="mt-12 bg-white border border-olive-700/20 p-7 sm:p-10 shadow-sm max-w-3xl mx-auto rounded-lg">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-forest-900 mb-2">
              Submit a Cancellation Request
            </h2>
            <p className="text-sm text-forest-900/75 mb-6">
              Fill in your booking details below to request a cancellation via Email or WhatsApp.
            </p>

            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="h-10 w-10 text-forest-800 mx-auto" aria-hidden="true" />
                <h3 className="font-display text-2xl font-medium text-forest-900">
                  Cancellation Request Sent
                </h3>
                <p className="text-sm text-forest-900/75">
                  Thank you, {cancelForm.name}. Our team will process your request shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCancelSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-700 mb-2">
                      Guest Name
                    </label>
                    <input
                      type="text"
                      required
                      value={cancelForm.name}
                      onChange={(e) => setCancelForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Your full name"
                      className="w-full border border-forest-900/20 bg-cream-50 px-4 py-3 text-sm text-forest-900 rounded focus:border-forest-800 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={cancelForm.phone}
                      onChange={(e) => setCancelForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+91 98765 43210"
                      className="w-full border border-forest-900/20 bg-cream-50 px-4 py-3 text-sm text-forest-900 rounded focus:border-forest-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={cancelForm.email}
                      onChange={(e) => setCancelForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="w-full border border-forest-900/20 bg-cream-50 px-4 py-3 text-sm text-forest-900 rounded focus:border-forest-800 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-700 mb-2">
                      Check-In Date
                    </label>
                    <input
                      type="date"
                      required
                      value={cancelForm.checkIn}
                      onChange={(e) => setCancelForm((p) => ({ ...p, checkIn: e.target.value }))}
                      className="w-full border border-forest-900/20 bg-cream-50 px-4 py-3 text-sm text-forest-900 rounded focus:border-forest-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-olive-700 mb-2">
                    Reason / Booking Notes
                  </label>
                  <textarea
                    rows={3}
                    value={cancelForm.reason}
                    onChange={(e) => setCancelForm((p) => ({ ...p, reason: e.target.value }))}
                    placeholder="Optional reason for cancellation..."
                    className="w-full border border-forest-900/20 bg-cream-50 px-4 py-3 text-sm text-forest-900 rounded focus:border-forest-800 focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-2.5 rounded">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center justify-center gap-2 bg-forest-800 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-cream-50 transition-colors hover:bg-forest-900 disabled:opacity-60 rounded cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{sending ? 'Sending...' : 'Send via Email'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelWhatsApp}
                    className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#20bd5a] rounded cursor-pointer"
                  >
                    <span>Send via WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
