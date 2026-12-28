import {
  HandHeart,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Smile,
} from 'lucide-react';
import interiorImage from '../assets/pharmacy-interior.jpg';
import { pharmacyConfig, type WhyChooseUsItem } from '../data/pharmacyConfig';

const benefitIconMap: Record<WhyChooseUsItem['icon'], typeof HandHeart> = {
  'hand-heart': HandHeart,
  'map-pin': MapPin,
  smile: Smile,
  'package-check': PackageCheck,
  'message-circle': MessageCircle,
  'shield-check': ShieldCheck,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      tabIndex={-1}
      className="bg-navy-grid relative overflow-hidden py-20 text-white sm:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Split intro with clean architectural store interior photo */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-300">
              Our Commitment
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              {pharmacyConfig.whyChooseUsHeading}
            </h2>
            <p className="mt-4 max-w-xl text-[1rem] leading-[1.7] text-slate-300">
              {pharmacyConfig.whyChooseUsSubheading}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)]">
              <img
                src={interiorImage}
                alt="Clean modern interior aisle and dispensing counter at Maa Jhandewali pharmacy"
                width={1280}
                height={720}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Six benefit cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {pharmacyConfig.whyChooseUs.map((benefit) => {
            const Icon = benefitIconMap[benefit.icon];
            return (
              <div
                key={benefit.id}
                className="group rounded-2xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300/45 hover:bg-white/[0.09]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400/15 text-teal-300 ring-1 ring-inset ring-teal-300/25 transition-colors group-hover:bg-teal-400 group-hover:text-[#0B1F3A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[1.08rem] font-bold text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
