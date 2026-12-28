import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  getEmailUrl,
  getPhoneUrl,
  getWhatsAppUrl,
  pharmacyConfig,
} from '../data/pharmacyConfig';

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D7A7E]">
            Get in Touch
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0B1F3A] sm:text-4xl">
            Visit or Contact Our Pharmacy
          </h2>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-[#475569]">
            Have a quick question about store hours or everyday healthcare essentials? Reach our
            counter directly by phone, WhatsApp, email, or visit us in person.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left contact details column */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#DFE7EE] bg-[#F8FAFC] p-7 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECF6F6] text-[#0D7A7E]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B1F3A]">Address</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-[#475569]">
                    {pharmacyConfig.address}
                  </p>
                  <a
                    href={pharmacyConfig.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0D7A7E] hover:text-[#0B1F3A]"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECF6F6] text-[#0D7A7E]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B1F3A]">Phone Number</h3>
                  <a
                    href={getPhoneUrl()}
                    className="tabular-nums mt-1 inline-block text-[0.98rem] font-semibold text-[#0B1F3A] transition-colors hover:text-[#0D7A7E]"
                  >
                    {pharmacyConfig.phoneDisplay}
                  </a>
                  <p className="text-xs text-[#5A6B7F]">Tap to call directly from your phone</p>
                </div>
              </div>

              {/* Email (shown automatically when added in business.json) */}
              {pharmacyConfig.email && (
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECF6F6] text-[#0D7A7E]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-[#0B1F3A]">Email Address</h3>
                    <a
                      href={getEmailUrl()}
                      className="mt-1 inline-block break-all text-[0.95rem] font-medium text-[#0D7A7E] transition-colors hover:text-[#0B1F3A]"
                    >
                      {pharmacyConfig.email}
                    </a>
                  </div>
                </div>
              )}

              {/* Opening Hours */}
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECF6F6] text-[#0D7A7E]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-sm font-bold text-[#0B1F3A]">Opening Hours</h3>
                  <dl className="mt-1.5 space-y-2 text-sm">
                    {pharmacyConfig.hours.map((row) => (
                      <div
                        key={row.days}
                        className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2"
                      >
                        <dt className="text-[#5A6B7F]">{row.days}</dt>
                        <dd className="tabular-nums font-medium text-[#0B1F3A]">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {/* Direct CTA buttons */}
            <div className="mt-8 grid gap-3 border-t border-[#DFE7EE] pt-6 sm:grid-cols-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D7A7E] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0A6266]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={getPhoneUrl()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#132F54]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Right Google Maps embed column */}
          <div className="relative z-0 isolate flex flex-col overflow-hidden rounded-2xl border border-[#DFE7EE] bg-white shadow-[0_14px_34px_-20px_rgba(11,31,58,0.18)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFE7EE] bg-[#F8FAFC] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#0D7A7E]" aria-hidden="true" />
                <span className="font-display text-sm font-bold text-[#0B1F3A]">
                  {pharmacyConfig.maps.label}
                </span>
              </div>
              <a
                href={pharmacyConfig.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DFE7EE] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] transition-colors hover:border-[#0D7A7E] hover:text-[#0D7A7E]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="relative min-h-[22rem] flex-1 bg-[#EDF2F7] lg:min-h-[27rem]">
              <iframe
                title={`Google Maps location for ${pharmacyConfig.businessName}`}
                src={pharmacyConfig.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[22rem] w-full border-0 lg:min-h-[27rem]"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
