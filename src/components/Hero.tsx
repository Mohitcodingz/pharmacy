import { ArrowRight, Clock, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import heroImage from '../assets/hero-pharmacy.jpg';
import { getPhoneUrl, getWhatsAppUrl, pharmacyConfig } from '../data/pharmacyConfig';

export function Hero() {
  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F9FA] via-white to-white"
    >
      {/* Subtle architectural background wash */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[34rem] w-[34rem] rounded-full bg-[#0D7A7E]/[0.06] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 -left-24 h-[26rem] w-[26rem] rounded-full bg-[#0B1F3A]/[0.04] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left copy column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D7A7E]/20 bg-[#ECF6F6] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0D7A7E]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pharmacyConfig.hero.eyebrow}</span>
            </div>

            <h1 className="mt-5 font-display text-[2.35rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B1F3A] sm:text-[3rem] lg:text-[3.4rem]">
              {pharmacyConfig.hero.heading}
            </h1>

            <p className="mt-5 max-w-xl text-[1.03rem] leading-[1.7] text-[#475569] sm:text-[1.1rem]">
              {pharmacyConfig.hero.description}
            </p>

            {/* Primary CTA group */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0B1F3A] px-7 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_14px_28px_-12px_rgba(11,31,58,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#132F54]"
              >
                <span>{pharmacyConfig.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#0D7A7E]/30 bg-white px-7 py-3.5 text-[0.95rem] font-semibold text-[#0D7A7E] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0D7A7E] hover:bg-[#ECF6F6]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{pharmacyConfig.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Quiet factual trust strip */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#DFE7EE] pt-7">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-[#5A6B7F]">
                  Location
                </dt>
                <dd className="mt-1 font-display text-sm font-bold text-[#0B1F3A] sm:text-[0.95rem]">
                  {pharmacyConfig.areaName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-[#5A6B7F]">
                  Assistance
                </dt>
                <dd className="mt-1 font-display text-sm font-bold text-[#0B1F3A] sm:text-[0.95rem]">
                  In-Store Care
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-[#5A6B7F]">
                  Open Hours
                </dt>
                <dd className="mt-1 font-display text-sm font-bold text-[#0B1F3A] sm:text-[0.95rem]">
                  7 Days a Week
                </dd>
              </div>
            </dl>
          </div>

          {/* Right photography column */}
          <div className="relative lg:col-span-6">
            <div
              className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full rounded-[1.75rem] bg-[#0D7A7E]/12 sm:block"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[#DFE7EE] bg-white shadow-[0_24px_60px_-24px_rgba(11,31,58,0.28)]">
              <img
                src={heroImage}
                alt={pharmacyConfig.hero.imageAlt}
                width={1280}
                height={720}
                fetchPriority="high"
                className="aspect-[16/10] w-full object-cover object-[72%_20%]"
              />
            </div>

            {/* Restrained single floating practical hours card */}
            <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-[#DFE7EE] bg-white/95 p-4 shadow-[0_14px_34px_-16px_rgba(11,31,58,0.22)] backdrop-blur sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:max-w-xs">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECF6F6] text-[#0D7A7E]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0D7A7E]">
                  Store Timings
                </p>
                <p className="truncate font-display text-sm font-bold text-[#0B1F3A]">
                  Mon–Sat: {pharmacyConfig.hours[0].time}
                </p>
                <p className="text-xs text-[#5A6B7F]">
                  {pharmacyConfig.hours[1].days}: {pharmacyConfig.hours[1].time}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Practical quick-contact strip */}
        <div className="mt-14 grid gap-4 rounded-2xl border border-[#DFE7EE] bg-white p-5 shadow-[0_12px_32px_-20px_rgba(11,31,58,0.18)] sm:mt-20 sm:grid-cols-3 sm:divide-x sm:divide-[#DFE7EE] sm:p-6">
          <a
            href={getPhoneUrl()}
            className="group flex items-center gap-3.5 rounded-xl p-1 transition-colors hover:bg-[#F5F8FA] sm:pr-4"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-white transition-colors group-hover:bg-[#0D7A7E]">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium text-[#5A6B7F]">Call Our Counter</p>
              <p className="tabular-nums font-display text-sm font-bold text-[#0B1F3A]">
                {pharmacyConfig.phoneDisplay}
              </p>
            </div>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 rounded-xl p-1 transition-colors hover:bg-[#F5F8FA] sm:px-5"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECF6F6] text-[#0D7A7E] transition-colors group-hover:bg-[#0D7A7E] group-hover:text-white">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium text-[#5A6B7F]">Quick Enquiry</p>
              <p className="font-display text-sm font-bold text-[#0B1F3A]">Chat on WhatsApp</p>
            </div>
          </a>

          <a
            href="#contact"
            className="group flex items-center gap-3.5 rounded-xl p-1 transition-colors hover:bg-[#F5F8FA] sm:pl-5"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECF6F6] text-[#0D7A7E] transition-colors group-hover:bg-[#0D7A7E] group-hover:text-white">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium text-[#5A6B7F]">Visit Our Store</p>
              <p className="font-display text-sm font-bold text-[#0B1F3A]">
                {pharmacyConfig.locationShort}
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
