import { ArrowDownRight, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_IMAGES, WHATSAPP_DISPLAY } from '../data/services';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const heroWaUrl = buildWhatsAppUrl(
    `Hello Sparksource Cyber Cafe (${WHATSAPP_DISPLAY}), I want to get started with a service.`
  );

  return (
    <section id="top" className="relative bg-white border-b border-slate-200">
      {/* Crisp 3-color brand rule: Blue, Red, Green */}
      <div className="grid grid-cols-3 h-1.5 w-full" aria-hidden="true">
        <div className="bg-blue-700" />
        <div className="bg-red-600" />
        <div className="bg-emerald-600" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 py-1">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-slate-600">
                <span className="text-blue-800 font-semibold">Online Cyber Desk</span>
                <span aria-hidden="true">·</span>
                <span className="text-red-700 font-semibold">eCitizen &amp; KRA at KSh 200</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-800 font-semibold">Software &amp; ICT Lab</span>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-slate-900 text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
              >
                Fast KSh 200 cyber services, custom software, and hands-on ICT training.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Get instant printing, photocopying, scanning, eCitizen, and KRA iTax services at{' '}
                <span className="font-semibold text-red-700 tabular-nums">KSh 200</span> each, or commission
                affordable web design, graphic design, software, mobile apps, games, and coding lessons. Send every
                request straight to our WhatsApp desk.
              </p>
            </div>

            {/* Action Cluster: Single Dominant Primary CTA + Clean Secondary Links */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={heroWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Prompt WhatsApp Desk · {WHATSAPP_DISPLAY}</span>
                </a>

                <a
                  href="#services-catalog"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm sm:text-base font-semibold text-blue-800 hover:text-blue-950 hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
                >
                  <span>Explore Priced Services</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 pt-1">
                <a
                  href={`tel:+254${WHATSAPP_DISPLAY.slice(1)}`}
                  className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-blue-800 transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">Call / WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  |
                </span>
                <span>Walk-in Counter &amp; Remote Online Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={STUDIO_IMAGES.hero}
                alt="Sparksource Cyber Cafe workstations, printing station, and software engineering desk"
                fallbackTitle="Sparksource Cyber Cafe Studio"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-emerald-300">
                    Sparksource Digital Studio &amp; Cyber Counter
                  </p>
                  <p className="font-display text-lg sm:text-xl font-bold tracking-tight mt-0.5">
                    Printing · eCitizen · KRA · Apps &amp; ICT
                  </p>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <p className="text-xs text-slate-200">Cyber &amp; Gov Desk</p>
                  <p className="font-mono text-lg font-semibold text-white tabular-nums">KSh 200 Flat</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-slate-50/70 overflow-hidden">
          <div className="p-5">
            <p className="text-xs font-semibold text-red-700">01 · Cyber, eCitizen &amp; KRA</p>
            <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">KSh 200</p>
            <p className="text-sm text-slate-600 mt-1">Printing, copies, scanning, eCitizen &amp; KRA services.</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-semibold text-blue-800">02 · Graphic &amp; Web Design</p>
            <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">From KSh 500</p>
            <p className="text-sm text-slate-600 mt-1">Logos, posters, company profiles &amp; business websites.</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-semibold text-blue-800">03 · Software, Mobile &amp; Games</p>
            <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">From KSh 3,500</p>
            <p className="text-sm text-slate-600 mt-1">Custom POS systems, Android/iOS apps &amp; 2D/3D games.</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-semibold text-emerald-800">04 · ICT &amp; Programming</p>
            <p className="font-display text-2xl font-bold text-slate-900 mt-1 tabular-nums">KSh 1,500</p>
            <p className="text-sm text-slate-600 mt-1">Per session for Computer Packages, Python &amp; Web Dev.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
