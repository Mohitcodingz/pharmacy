import { ArrowRight, CheckCircle2 } from 'lucide-react';
import aboutImage from '../assets/about-pharmacy.jpg';
import { pharmacyConfig } from '../data/pharmacyConfig';

export function About() {
  return (
    <section id="about" tabIndex={-1} className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial photography column */}
          <div className="relative lg:col-span-6">
            <div
              className="pointer-events-none absolute -left-4 -top-4 hidden h-28 w-28 rounded-3xl bg-[#ECF6F6] sm:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-4 -right-4 hidden h-32 w-32 rounded-3xl border-2 border-[#0D7A7E]/20 sm:block"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[#DFE7EE] bg-[#F5F8FA] shadow-[0_22px_50px_-24px_rgba(11,31,58,0.22)]">
              <img
                src={aboutImage}
                alt={pharmacyConfig.about.imageAlt}
                width={1200}
                height={900}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right copy column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D7A7E]">
              {pharmacyConfig.about.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0B1F3A] sm:text-4xl">
              {pharmacyConfig.about.heading}
            </h2>

            <div className="mt-5 space-y-4 text-[0.99rem] leading-[1.75] text-[#475569]">
              {pharmacyConfig.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-7 space-y-4 border-t border-[#DFE7EE] pt-7">
              {pharmacyConfig.about.highlights.map((item) => (
                <li key={item.label} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ECF6F6] text-[#0D7A7E]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[0.98rem] font-bold text-[#0B1F3A]">
                      {item.label}
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#5A6B7F]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#pharmacy-info"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D7A7E] transition-colors hover:text-[#0B1F3A]"
              >
                <span>View pharmacy &amp; licence details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
