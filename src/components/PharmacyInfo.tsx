import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  BadgeCheck,
  Clock,
  FileBadge2,
  MapPin,
  QrCode,
  ShieldAlert,
  UserRound,
} from 'lucide-react';
import { getLiveWebsiteUrl, pharmacyConfig } from '../data/pharmacyConfig';

export function PharmacyInfo() {
  const [liveUrl] = useState<string | null>(() => getLiveWebsiteUrl());
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!liveUrl) return;

    let cancelled = false;
    QRCode.toDataURL(liveUrl, {
      width: 240,
      margin: 2,
      color: {
        dark: pharmacyConfig.theme.navy,
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl(null);
      });

    return () => {
      cancelled = true;
    };
  }, [liveUrl]);

  return (
    <section
      id="pharmacy-info"
      tabIndex={-1}
      className="border-b border-[#DFE7EE]/70 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D7A7E]">
              Transparency &amp; Details
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#0B1F3A] sm:text-4xl">
              Pharmacy Information
            </h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-[#475569]">
              Essential store details, opening hours, and statutory display fields clearly organized
              for customer confidence.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs font-medium text-amber-900">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
            <span>Editable Demo Placeholders</span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Structured pharmacy credentials & hours card */}
          <div className="rounded-2xl border border-[#DFE7EE] bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Address */}
              <div className="rounded-xl border border-[#DFE7EE] bg-white p-5">
                <div className="flex items-center gap-2.5 text-[#0D7A7E]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
                    Pharmacy Address
                  </h3>
                </div>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-[#334155]">
                  {pharmacyConfig.address}
                </p>
              </div>

              {/* Opening Hours */}
              <div className="rounded-xl border border-[#DFE7EE] bg-white p-5">
                <div className="flex items-center gap-2.5 text-[#0D7A7E]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
                    Opening Hours
                  </h3>
                </div>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {pharmacyConfig.hours.map((row) => (
                    <div
                      key={row.days}
                      className="flex flex-col gap-0.5 xl:flex-row xl:items-center xl:justify-between xl:gap-2"
                    >
                      <dt className="text-[#5A6B7F]">{row.days}</dt>
                      <dd className="tabular-nums font-semibold text-[#0B1F3A]">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Drug Licence Number */}
              <div className="rounded-xl border border-dashed border-[#0D7A7E]/35 bg-white p-5">
                <div className="flex items-center gap-2.5 text-[#0D7A7E]">
                  <FileBadge2 className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
                    Drug Licence Number
                  </h3>
                </div>
                <p className="mt-3 rounded-lg bg-[#ECF6F6] px-3 py-2 font-mono text-[0.82rem] font-semibold text-[#0B1F3A]">
                  {pharmacyConfig.regulatoryInfo.drugLicenceNumber}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#5A6B7F]">
                  {pharmacyConfig.regulatoryInfo.drugLicenceNote}
                </p>
              </div>

              {/* Pharmacist Name */}
              <div className="rounded-xl border border-dashed border-[#0D7A7E]/35 bg-white p-5">
                <div className="flex items-center gap-2.5 text-[#0D7A7E]">
                  <UserRound className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
                    Pharmacist Name
                  </h3>
                </div>
                <p className="mt-3 rounded-lg bg-[#ECF6F6] px-3 py-2 font-mono text-[0.82rem] font-semibold text-[#0B1F3A]">
                  {pharmacyConfig.regulatoryInfo.pharmacistName}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#5A6B7F]">
                  {pharmacyConfig.regulatoryInfo.pharmacistNote}
                </p>
              </div>
            </div>

            {/* Full-width Pharmacist Registration Number */}
            <div className="mt-6 rounded-xl border border-dashed border-[#0D7A7E]/35 bg-white p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <BadgeCheck className="h-5 w-5 shrink-0 text-[#0D7A7E]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
                    Pharmacist Registration Number
                  </h3>
                </div>
                <span className="inline-flex w-fit rounded-lg bg-[#ECF6F6] px-3 py-1.5 font-mono text-[0.82rem] font-semibold text-[#0B1F3A]">
                  {pharmacyConfig.regulatoryInfo.pharmacistRegistrationNumber}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#5A6B7F]">
                Placeholder display field only — actual licence and State Pharmacy Council numbers
                are never fabricated and should be updated directly inside{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-[#0B1F3A]">
                  src/data/pharmacyConfig.ts
                </code>
                .
              </p>
            </div>
          </div>

          {/* Website QR code card (uses real deployed URL only — never fakes a domain) */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#DFE7EE] bg-gradient-to-b from-[#0B1F3A] to-[#112A4C] p-7 text-center text-white lg:col-span-4">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400/15 text-teal-300 ring-1 ring-inset ring-teal-300/30">
              <QrCode className="h-5 w-5" aria-hidden="true" />
            </span>

            <h3 className="mt-4 font-display text-lg font-bold">Scan to Open Website</h3>
            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-300">
              Display this QR code at your pharmacy counter so customers can save your contact info
              and directions instantly.
            </p>

            <div className="mt-6 flex h-48 w-48 items-center justify-center rounded-2xl bg-white p-3 shadow-lg">
              {qrDataUrl && liveUrl ? (
                <img
                  src={qrDataUrl}
                  alt={`QR code linking to ${liveUrl}`}
                  width={168}
                  height={168}
                  className="h-full w-full rounded-lg"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#0D7A7E]/35 bg-[#F5F9FA] px-4 text-center">
                  <QrCode className="h-10 w-10 text-[#0D7A7E]/65" aria-hidden="true" />
                  <p className="mt-2.5 text-[11px] font-semibold leading-snug text-[#0B1F3A]">
                    Activates automatically once deployed live
                  </p>
                  <p className="mt-1 text-[10px] leading-tight text-[#5A6B7F]">
                    No fake URL generated in local preview
                  </p>
                </div>
              )}
            </div>

            <p className="mt-4 max-w-[16rem] truncate text-[11px] font-medium text-teal-200/90">
              {liveUrl ?? 'Set websiteUrl in pharmacyConfig.ts or host live'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
