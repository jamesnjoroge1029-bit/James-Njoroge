import { MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from '../data/services';

export function Footer() {
  const year = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl(`Hello Sparksource Cyber Cafe (${WHATSAPP_DISPLAY}), I have a quick question.`);

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="grid grid-cols-3 h-1 w-full" aria-hidden="true">
        <div className="bg-blue-700" />
        <div className="bg-red-600" />
        <div className="bg-emerald-600" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-xl font-bold text-white tracking-tight">Sparksource Cyber Cafe</p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Fast KSh 200 online cyber services (printing, photocopying, scanning, eCitizen, KRA), paired with
              affordable web design, graphic design, software, mobile apps, game development, and ICT programming
              classes.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-white">Quick Links</p>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#cyber-200" className="hover:text-white transition-colors">
                  KSh 200 Cyber &amp; Gov
                </a>
              </li>
              <li>
                <a href="#software-design" className="hover:text-white transition-colors">
                  Software &amp; Design Studio
                </a>
              </li>
              <li>
                <a href="#ict-training" className="hover:text-white transition-colors">
                  ICT &amp; Programming
                </a>
              </li>
              <li>
                <a href="#whatsapp-desk" className="hover:text-white transition-colors">
                  WhatsApp Order Desk
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <p className="font-semibold text-white">Direct Contact &amp; WhatsApp</p>
            <div className="space-y-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
              <div>
                <a
                  href={`tel:+254${WHATSAPP_DISPLAY.slice(1)}`}
                  className="inline-flex items-center gap-2 font-mono text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call: {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>
            <p className="text-xs text-slate-400">Mon – Sat · Walk-in Counter &amp; Remote Online Support</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {year} Sparksource Cyber Cafe. All rights reserved.</p>
          <p>Online Cyber · Software Development · ICT Training</p>
        </div>
      </div>
    </footer>
  );
}
