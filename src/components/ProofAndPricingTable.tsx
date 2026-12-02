import { MessageCircle } from 'lucide-react';
import { buildSingleServiceWhatsAppUrl, CYBER_SERVICES, WHATSAPP_DISPLAY } from '../data/services';

export function ProofAndPricingTable() {
  return (
    <section className="py-14 lg:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header + 3 Concrete Operational Benchmarks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6 space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-red-700">Full Rate Card &amp; Turnaround</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 text-balance">
              All 15 Sparksource services named with exact pricing
            </h2>
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <p className="font-mono text-xl font-bold text-red-700 tabular-nums">KSh 200</p>
              <p className="text-xs text-slate-600 mt-1">Flat rate for Printing, Copy, Scan, eCitizen &amp; KRA</p>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <p className="font-mono text-xl font-bold text-blue-800 tabular-nums">5–20 mins</p>
              <p className="text-xs text-slate-600 mt-1">Average completion time for online cyber &amp; tax filings</p>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <p className="font-mono text-xl font-bold text-emerald-800 tabular-nums">{WHATSAPP_DISPLAY}</p>
              <p className="text-xs text-slate-600 mt-1">Direct WhatsApp line for files, support &amp; quotes</p>
            </div>
          </div>
        </div>

        {/* Clean Tabular Rate Sheet */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-5">Service Name</th>
                  <th className="py-3.5 px-5">Department</th>
                  <th className="py-3.5 px-5">Turnaround</th>
                  <th className="py-3.5 px-5 text-right">Listed Price</th>
                  <th className="py-3.5 px-5 text-right">Direct Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {CYBER_SERVICES.map((service) => (
                  <tr key={service.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-5 font-semibold text-slate-900">
                      <span className="font-mono text-xs text-slate-400 mr-2 tabular-nums">{service.index}</span>
                      {service.name}
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 whitespace-nowrap">{service.categoryLabel}</td>
                    <td className="py-3.5 px-5 text-slate-600 whitespace-nowrap">{service.turnaround}</td>
                    <td
                      className={`py-3.5 px-5 text-right font-mono font-semibold whitespace-nowrap tabular-nums ${
                        service.isFixedTwoHundred ? 'text-red-700' : 'text-blue-800'
                      }`}
                    >
                      {service.priceLabel}
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <a
                        href={buildSingleServiceWhatsAppUrl(service)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 hover:underline underline-offset-4"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Prompt WhatsApp</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
