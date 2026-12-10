import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  RotateCcw,
  Loader2,
} from 'lucide-react';
import { BOOKING_PREVIEW, ROOMS_DATA, SITE_INFO } from '../../data/homestayData';
import {
  BTN_GOLD,
  CONTAINER_CLASS,
  SECTION_CLASS,
} from '../../utils/uiClasses';
import SectionHeader from '../SectionHeader/SectionHeader';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  roomType: 'AC Room',
  checkIn: '',
  checkOut: '',
  guests: '2 Guests',
  includeSafari: true,
  message: '',
};

const INPUT_CLASS =
  'w-full min-w-0 py-3 px-3.5 rounded-lg border-[1.5px] border-cream-300 bg-cream-50 text-ink-900 text-[0.94rem] transition-all duration-[220ms] focus:outline-none focus:border-forest-700 focus:bg-white focus:shadow-[0_0_0_3px_rgba(39,81,60,0.14)]';

// Replace this Web3Forms access key when switching to your live booking email (from https://web3forms.com)
const WEB3FORMS_ACCESS_KEY = 'aeb10c8c-e3dd-496c-a84e-f6bf8ee6608e';
const WEB3FORMS_API_URL = 'https://api.web3forms.com/submit';
const BOOKING_STORAGE_KEY = 'bhitarkanika_last_booking';

export default function BookingSection({ selectedRoom }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [honeyField, setHoneyField] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('booking') === 'success') {
      try {
        const saved = sessionStorage.getItem(BOOKING_STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : null;
        setSubmittedInquiry(parsed || { ...INITIAL_FORM, fullName: 'Guest' });
      } catch {
        setSubmittedInquiry({ ...INITIAL_FORM, fullName: 'Guest' });
      }
      window.history.replaceState({}, '', `${window.location.pathname}${window.location.hash}`);
    }
  }, []);

  useEffect(() => {
    if (selectedRoom) {
      setFormData((prev) => ({ ...prev, roomType: selectedRoom }));
      setSubmittedInquiry(null);
    }
  }, [selectedRoom]);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[+\d\s-]{8,15}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.checkIn) {
      nextErrors.checkIn = 'Select your check-in date.';
    }
    if (!formData.checkOut) {
      nextErrors.checkOut = 'Select your check-out date.';
    } else if (formData.checkIn && formData.checkOut <= formData.checkIn) {
      nextErrors.checkOut = 'Check-out must be after check-in.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);

    const trimmedEmail = formData.email.trim();

    try {
      const response = await fetch(WEB3FORMS_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Room Booking: ${formData.roomType} — ${formData.fullName.trim() || 'Guest'} (${formData.checkIn} to ${formData.checkOut})`,
          from_name: SITE_INFO.name,
          ...(trimmedEmail
            ? { email: trimmedEmail }
            : { 'Email Address': 'Not provided' }),
          'Full Name': formData.fullName.trim(),
          'Phone / WhatsApp': formData.phone.trim(),
          'Room Preference': formData.roomType,
          'Check-In Date': formData.checkIn,
          'Check-Out Date': formData.checkOut,
          Guests: formData.guests,
          'Boat Safari & Permit Assistance': formData.includeSafari
            ? 'Yes, requested'
            : 'Not requested',
          'Special Requests / Arrival Notes': formData.message.trim() || 'None',
          ...(honeyField ? { botcheck: true } : {}),
        }),
      });

      const result = await response.json().catch(() => ({}));
      const isSuccess =
        response.ok && (result.success === true || result.success === 'true');

      if (!isSuccess) {
        throw new Error(
          result.message || `Submission failed with status ${response.status}`
        );
      }

      try {
        sessionStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(formData));
      } catch {
        // Ignore storage errors
      }
      setSubmittedInquiry({ ...formData });
    } catch (err) {
      setSubmitError(
        err?.message && !err.message.startsWith('Submission failed') && !err.message.includes('Failed to fetch')
          ? err.message
          : `Unable to send your booking inquiry right now. Please try again or email ${SITE_INFO.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      `*New Booking Inquiry — ${SITE_INFO.name}*`,
      '',
      `*Full Name:* ${formData.fullName.trim()}`,
      `*Phone / WhatsApp:* ${formData.phone.trim()}`,
      `*Email:* ${formData.email.trim() || 'Not provided'}`,
      `*Room Preference:* ${formData.roomType}`,
      `*Check-In:* ${formData.checkIn}`,
      `*Check-Out:* ${formData.checkOut}`,
      `*Guests:* ${formData.guests}`,
      `*Boat Safari & Permit Assistance:* ${formData.includeSafari ? 'Yes, requested' : 'Not requested'}`,
      `*Special Requests / Notes:* ${formData.message.trim() || 'None'}`,
    ];
    return lines.join('\n');
  };

  const handleWhatsAppSubmit = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitError('');
    const whatsappNumber = SITE_INFO.phones[0].replace(/[^0-9]/g, '');
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      buildWhatsAppMessage()
    )}`;
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleReset = () => {
    setSubmittedInquiry(null);
    setFormData(INITIAL_FORM);
    setHoneyField('');
    setErrors({});
    setSubmitError('');
    try {
      sessionStorage.removeItem(BOOKING_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section className={SECTION_CLASS} id="booking">
      <div
        className={`${CONTAINER_CLASS} grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-10 lg:gap-[54px] items-start`}
      >
        <div>
          <SectionHeader
            eyebrow="Reservations &amp; Concierge"
            title="Reserve Your Mangrove Sanctuary"
            subtitle="Share your preferred dates and room choice. Our Dangamala hospitality desk confirms availability, seasonal tariff details, and boat safari permits directly."
            align="left"
          />

          <div className="mb-5 rounded-[16px] overflow-hidden border border-cream-300 shadow-[var(--shadow-card-sm)] relative">
            <img
              src={BOOKING_PREVIEW.image}
              alt={BOOKING_PREVIEW.imageAlt}
              className="w-full h-[180px] object-cover"
              loading="lazy"
            />
            <div className="px-4 py-2.5 bg-forest-900 text-gold-400 text-[0.8rem] font-semibold tracking-[0.04em]">
              {BOOKING_PREVIEW.caption}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-4 py-[18px] px-5 rounded-[14px] bg-cream-100 border border-cream-300">
              <span
                className="w-[42px] h-[42px] rounded-xl bg-forest-900 text-gold-400 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Phone size={19} />
              </span>
              <div>
                <strong className="block text-[0.95rem] text-forest-900 mb-[3px]">
                  Direct Reservation Desk
                </strong>
                <div className="flex flex-wrap gap-y-2 gap-x-[18px]">
                  {SITE_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                      className="text-[0.9rem] text-ink-700 break-words hover:text-gold-600 hover:underline"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 py-[18px] px-5 rounded-[14px] bg-cream-100 border border-cream-300">
              <span
                className="w-[42px] h-[42px] rounded-xl bg-forest-900 text-gold-400 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Mail size={19} />
              </span>
              <div>
                <strong className="block text-[0.95rem] text-forest-900 mb-[3px]">
                  Email Inquiries
                </strong>
                <p className="text-[0.9rem] text-ink-700 break-words">
                  {SITE_INFO.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 py-[18px] px-5 rounded-[14px] bg-cream-100 border border-cream-300">
              <span
                className="w-[42px] h-[42px] rounded-xl bg-forest-900 text-gold-400 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <MapPin size={19} />
              </span>
              <div>
                <strong className="block text-[0.95rem] text-forest-900 mb-[3px]">
                  Homestay Address
                </strong>
                <p className="text-[0.9rem] text-ink-700 break-words">{SITE_INFO.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 py-[18px] px-5 rounded-[14px] bg-cream-100 border border-cream-300">
              <span
                className="w-[42px] h-[42px] rounded-xl bg-forest-900 text-gold-400 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Clock size={19} />
              </span>
              <div>
                <strong className="block text-[0.95rem] text-forest-900 mb-[3px]">
                  Check-In, Check-Out &amp; Policy
                </strong>
                <p className="text-[0.9rem] text-ink-700">
                  Check-In: {SITE_INFO.checkIn} • Check-Out: {SITE_INFO.checkOut}
                </p>
                <p className="mt-1 text-[0.82rem] text-ink-700/85">
                  {SITE_INFO.bookingPolicy}{' '}
                  <Link
                    to="/cancellation-policy"
                    className="font-semibold text-forest-800 underline hover:text-forest-900"
                  >
                    View Cancellation &amp; Refund Policy
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="py-6 px-[18px] sm:p-9 rounded-[22px] bg-white border border-cream-300 shadow-[var(--shadow-card-lg)]">
          {submittedInquiry ? (
            <div className="text-center py-4 px-2" role="status">
              <span
                className="w-[68px] h-[68px] mx-auto mb-4 rounded-full bg-forest-100 text-forest-700 flex items-center justify-center"
                aria-hidden="true"
              >
                <CheckCircle2 size={36} />
              </span>
              <h3 className="text-[2rem] mb-2">Booking Successfully!</h3>
              <p className="text-ink-700 mb-[22px]">
                Thank you, <strong>{submittedInquiry.fullName}</strong>. Your booking request for{' '}
                <strong>{submittedInquiry.roomType}</strong> ({submittedInquiry.checkIn} to{' '}
                {submittedInquiry.checkOut}) has been submitted successfully. Our hospitality desk
                will contact you shortly.
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left p-[18px] rounded-[14px] bg-cream-100 border border-cream-300 mb-6">
                <div>
                  <dt className="text-[0.76rem] uppercase tracking-[0.08em] text-ink-500">
                    Room Category
                  </dt>
                  <dd className="font-semibold text-forest-900">{submittedInquiry.roomType}</dd>
                </div>
                <div>
                  <dt className="text-[0.76rem] uppercase tracking-[0.08em] text-ink-500">
                    Guests
                  </dt>
                  <dd className="font-semibold text-forest-900">{submittedInquiry.guests}</dd>
                </div>
                <div>
                  <dt className="text-[0.76rem] uppercase tracking-[0.08em] text-ink-500">
                    Contact
                  </dt>
                  <dd className="font-semibold text-forest-900">{submittedInquiry.phone}</dd>
                </div>
                <div>
                  <dt className="text-[0.76rem] uppercase tracking-[0.08em] text-ink-500">
                    Boat Safari Desk
                  </dt>
                  <dd className="font-semibold text-forest-900">
                    {submittedInquiry.includeSafari ? 'Requested' : 'Not requested'}
                  </dd>
                </div>
              </dl>

              <div className="flex justify-center">
                <button type="button" onClick={handleReset} className={BTN_GOLD}>
                  <RotateCcw size={15} aria-hidden="true" />
                  Book Another Stay
                </button>
              </div>
            </div>
          ) : (
            <form
              className="flex flex-col gap-[18px]"
              onSubmit={handleSubmit}
              noValidate
            >
              <input
                type="text"
                name="botcheck"
                value={honeyField}
                onChange={(e) => setHoneyField(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="mb-1.5 pb-4 border-b border-cream-200">
                <h3 className="text-[1.85rem] mb-1">Send a Booking Inquiry</h3>
                <p className="text-[0.9rem] text-ink-500">
                  No advance card required — quick response from our hosts.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="fullName"
                    className="text-[0.84rem] font-semibold text-forest-900"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="e.g., Ananya Mohanty"
                    className={INPUT_CLASS}
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                  {errors.fullName && (
                    <span className="text-[0.78rem] text-[#b42318] font-medium">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-[0.84rem] font-semibold text-forest-900">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98XXXXXXXX"
                    className={INPUT_CLASS}
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  {errors.phone && (
                    <span className="text-[0.78rem] text-[#b42318] font-medium">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-[0.84rem] font-semibold text-forest-900">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className={INPUT_CLASS}
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <span className="text-[0.78rem] text-[#b42318] font-medium">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="roomType"
                    className="text-[0.84rem] font-semibold text-forest-900"
                  >
                    Room Preference *
                  </label>
                  <select
                    id="roomType"
                    name="roomType"
                    className={INPUT_CLASS}
                    value={formData.roomType}
                    onChange={handleChange}
                  >
                    {ROOMS_DATA.map((room) => (
                      <option key={room.id} value={room.name}>
                        {room.name}
                        {room.priceNumeric ? ` (${room.price} ${room.unit})` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5 min-w-0">
                  <label
                    htmlFor="checkIn"
                    className="text-[0.84rem] font-semibold text-forest-900"
                  >
                    Check-In *
                  </label>
                  <input
                    id="checkIn"
                    name="checkIn"
                    type="date"
                    min={todayStr}
                    className={INPUT_CLASS}
                    value={formData.checkIn}
                    onChange={handleChange}
                  />
                  {errors.checkIn && (
                    <span className="text-[0.78rem] text-[#b42318] font-medium">
                      {errors.checkIn}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 min-w-0">
                  <label
                    htmlFor="checkOut"
                    className="text-[0.84rem] font-semibold text-forest-900"
                  >
                    Check-Out *
                  </label>
                  <input
                    id="checkOut"
                    name="checkOut"
                    type="date"
                    min={formData.checkIn || todayStr}
                    className={INPUT_CLASS}
                    value={formData.checkOut}
                    onChange={handleChange}
                  />
                  {errors.checkOut && (
                    <span className="text-[0.78rem] text-[#b42318] font-medium">
                      {errors.checkOut}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 min-w-0">
                  <label
                    htmlFor="guests"
                    className="text-[0.84rem] font-semibold text-forest-900"
                  >
                    Guests
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    className={INPUT_CLASS}
                    value={formData.guests}
                    onChange={handleChange}
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4+ Guests (Group)">4+ Guests (Group)</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-[0.9rem] text-ink-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="includeSafari"
                  value="Yes, requested"
                  className="w-[18px] h-[18px] accent-forest-800 cursor-pointer"
                  checked={formData.includeSafari}
                  onChange={handleChange}
                />
                <span>Include boat safari &amp; sanctuary entry permit assistance</span>
              </label>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-[0.84rem] font-semibold text-forest-900">
                  Special Requests or Arrival Notes
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="3"
                  placeholder="Share station pickup needs, meal preferences, or extra bedding requests..."
                  className={INPUT_CLASS}
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="text-[0.84rem] text-[#b42318] bg-[#fef3f2] border border-[#fecdca] rounded-lg px-3.5 py-2.5 font-medium"
                >
                  {submitError}
                </p>
              )}

              <div className="flex flex-col gap-3 mt-1.5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`${BTN_GOLD} w-full disabled:opacity-70 disabled:cursor-not-allowed`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      Submit Booking Inquiry
                      <Send size={16} aria-hidden="true" />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleWhatsAppSubmit}
                  className="inline-flex items-center justify-center gap-2.5 w-full px-[22px] py-3 sm:px-7 sm:py-3.5 rounded-full font-semibold text-[0.9rem] sm:text-[0.95rem] tracking-[0.02em] border-[1.5px] border-transparent bg-[#169c4c] hover:bg-[#12803e] text-white shadow-[var(--shadow-card-sm)] cursor-pointer transition-all duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-md)] focus-visible:outline-[3px] focus-visible:outline-gold-400 focus-visible:outline-offset-[3px] disabled:opacity-70 disabled:cursor-not-allowed motion-reduce:hover:translate-y-0"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-[18px] h-[18px] shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.4-5.21-4.6-.15-.21-1.24-1.65-1.24-3.15s.78-2.23 1.06-2.54c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.87 2.13.95 2.28.08.15.13.33.03.54-.1.2-.15.33-.3.51-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.31.15.49.13.67-.08.18-.2.77-.9.97-1.21.21-.3.41-.25.69-.15.28.1 1.79.85 2.1 1 .31.15.51.23.59.35.08.13.08.73-.16 1.41z" />
                  </svg>
                  Send via WhatsApp
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
