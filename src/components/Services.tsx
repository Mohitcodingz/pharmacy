import {
  HeartPulse,
  Info,
  Leaf,
  Pill,
  Sparkles,
  Stethoscope,
  UserRoundCheck,
} from 'lucide-react';
import { pharmacyConfig, type ServiceItem } from '../data/pharmacyConfig';

const serviceIconMap: Record<ServiceItem['icon'], typeof Pill> = {
  pill: Pill,
  'heart-pulse': HeartPulse,
  sparkles: Sparkles,
  leaf: Leaf,
  stethoscope: Stethoscope,
  'user-round-check': UserRoundCheck,
};

export function Services() {
  return (
    <section
      id="services"
      tabIndex={-1}
      className="border-t border-[#DFE7EE]/70 bg-[#F5F8FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D7A7E]">
            In-Store Categories
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0B1F3A] sm:text-4xl">
            {pharmacyConfig.servicesHeading}
          </h2>
          <p className="mt-4 text-[1rem] leading-relaxed text-[#475569]">
            {pharmacyConfig.servicesSubheading}
          </p>
        </div>

        {/* Six service cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {pharmacyConfig.services.map((service, index) => {
            const Icon = serviceIconMap[service.icon];
            return (
              <article
                key={service.id}
                className="premium-card group flex h-full flex-col rounded-2xl border border-[#DFE7EE] bg-white p-7 shadow-[0_8px_24px_-16px_rgba(11,31,58,0.12)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECF6F6] text-[#0D7A7E] transition-colors duration-200 group-hover:bg-[#0D7A7E] group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="tabular-nums font-display text-xs font-semibold text-[#94A3B8]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[1.15rem] font-bold tracking-[-0.015em] text-[#0B1F3A]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[0.94rem] leading-[1.65] text-[#475569]">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Clear informational disclaimer */}
        <p className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 text-center text-xs leading-relaxed text-[#5A6B7F]">
          <Info className="h-3.5 w-3.5 shrink-0 text-[#0D7A7E]" aria-hidden="true" />
          <span>{pharmacyConfig.servicesNote}</span>
        </p>
      </div>
    </section>
  );
}
