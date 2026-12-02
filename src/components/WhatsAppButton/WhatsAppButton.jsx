import { SITE_INFO } from '../../data/homestayData';

export default function WhatsAppButton() {
  const whatsappNumber = SITE_INFO.phones[0].replace(/[^0-9]/g, '');
  const prefilledText = encodeURIComponent(
    'Hello Bhitarkanika Mangroves Home Stay, I would like to inquire about pickup assistance, room booking, and boat safari details.'
  );
  const href = `https://wa.me/${whatsappNumber}?text=${prefilledText}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[950] w-12 h-12 sm:w-14 sm:h-14 inline-flex items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white shadow-[0_12px_30px_rgba(12,31,23,0.3)] border border-white/25 transition-all duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(37,211,102,0.45)] focus-visible:outline-[3px] focus-visible:outline-gold-400 focus-visible:outline-offset-[3px]"
    >
      <span className="relative flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center shrink-0">
        <span
          className="absolute inline-flex h-full w-full rounded-full bg-white/30 animate-ping motion-reduce:animate-none"
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="relative w-6 h-6 sm:w-7 sm:h-7"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.4-5.21-4.6-.15-.21-1.24-1.65-1.24-3.15s.78-2.23 1.06-2.54c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.87 2.13.95 2.28.08.15.13.33.03.54-.1.2-.15.33-.3.51-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.31.15.49.13.67-.08.18-.2.77-.9.97-1.21.21-.3.41-.25.69-.15.28.1 1.79.85 2.1 1 .31.15.51.23.59.35.08.13.08.73-.16 1.41z" />
        </svg>
      </span>
    </a>
  );
}
