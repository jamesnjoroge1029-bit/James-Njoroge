import { useMemo, useState } from 'react';
import { Check, MessageCircle, Plus, Search } from 'lucide-react';
import {
  buildSingleServiceWhatsAppUrl,
  CYBER_SERVICES,
  CyberService,
  ServiceCategory,
  STUDIO_IMAGES,
  WHATSAPP_DISPLAY,
} from '../data/services';
import { ResilientImage } from './ResilientImage';

interface ServiceCatalogProps {
  selectedIds: string[];
  onToggleService: (id: string) => void;
}

type FilterOption = 'all' | ServiceCategory;

function ServiceItemCard({
  service,
  isSelected,
  onToggle,
}: {
  service: CyberService;
  isSelected: boolean;
  onToggle: (id: string) => void;
}) {
  const singleWaUrl = buildSingleServiceWhatsAppUrl(service);

  const priceColorClass =
    service.accentTone === 'red'
      ? 'text-red-700'
      : service.accentTone === 'green'
        ? 'text-emerald-800'
        : 'text-blue-800';

  return (
    <article
      className={`flex flex-col justify-between p-5 sm:p-6 rounded-xl border transition-colors duration-150 bg-white ${
        isSelected ? 'border-blue-700 ring-1 ring-blue-700 bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
            <span className="font-mono text-sm font-semibold text-slate-500 mr-2 tabular-nums">
              {service.index}.
            </span>
            {service.name}
          </h3>
          <span
            className={`font-mono text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 tabular-nums ${priceColorClass}`}
          >
            {service.priceLabel}
          </span>
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>{service.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{service.turnaround}</span>
        </div>

        <p className="mt-3 text-sm text-slate-600 leading-relaxed">{service.summary}</p>

        <ul className="mt-4 space-y-1 text-xs sm:text-sm text-slate-700">
          {service.deliverables.map((item) => (
            <li key={item} className="leading-snug">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
        <a
          href={singleWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp Now</span>
        </a>

        <button
          type="button"
          onClick={() => onToggle(service.id)}
          aria-pressed={isSelected}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
            isSelected
              ? 'bg-blue-700 text-white border-blue-700 hover:bg-blue-800'
              : 'bg-white text-slate-800 border-slate-300 hover:border-blue-700 hover:text-blue-800'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Added</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Add to Order</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export function ServiceCatalog({ selectedIds, onToggleService }: ServiceCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CYBER_SERVICES.filter((service) => {
      const matchesCategory = activeFilter === 'all' || service.category === activeFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        service.name.toLowerCase().includes(query) ||
        service.summary.toLowerCase().includes(query) ||
        service.categoryLabel.toLowerCase().includes(query) ||
        service.deliverables.some((d) => d.toLowerCase().includes(query))
      );
    });
  }, [activeFilter, searchQuery]);

  const cyberTwoHundred = filteredServices.filter((s) => s.category === 'cyber-200');
  const designSoftware = filteredServices.filter((s) => s.category === 'design-software');
  const ictTraining = filteredServices.filter((s) => s.category === 'ict-training');

  const filterButtons: { id: FilterOption; label: string }[] = [
    { id: 'all', label: 'All Services (15)' },
    { id: 'cyber-200', label: 'KSh 200 Cyber & Gov' },
    { id: 'design-software', label: 'Design & Software' },
    { id: 'ict-training', label: 'ICT & Coding' },
  ];

  return (
    <section id="services-catalog" className="py-14 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Catalog Header & Interactive Filter Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-blue-800">
              Complete Service Directory &amp; Transparent Pricing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Every service priced clearly. Order any item straight to WhatsApp.
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Tap <span className="font-semibold text-emerald-800">WhatsApp Now</span> for instant single-service
              chat with {WHATSAPP_DISPLAY}, or click <span className="font-semibold text-blue-800">Add to Order</span>{' '}
              to bundle multiple items.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search KRA, eCitizen, Python..."
                aria-label="Search Sparksource services"
                className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
              />
            </div>

            {/* Segmented Filter Control */}
            <div
              role="group"
              aria-label="Filter services by category"
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
            >
              {filterButtons.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                      isActive
                        ? 'bg-blue-700 text-white'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-white/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Empty State if Search Returns Zero Matches */}
        {filteredServices.length === 0 && (
          <div className="p-10 border border-slate-200 rounded-xl bg-slate-50 text-center space-y-3">
            <p className="font-display text-lg font-bold text-slate-900">
              No service matched "{searchQuery}"
            </p>
            <p className="text-sm text-slate-600">
              Reset your search filter or message us directly on WhatsApp ({WHATSAPP_DISPLAY}) for custom cyber or
              software requests.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Group 1: KSh 200 Express Cyber, eCitizen & KRA Services */}
        {cyberTwoHundred.length > 0 && (
          <div id="cyber-200" className="space-y-6 scroll-mt-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 rounded-xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                  <ResilientImage
                    src={STUDIO_IMAGES.cyberPrint}
                    alt="Sparksource printing, photocopying, scanning, and government portal service counter"
                    fallbackTitle="KSh 200 Express Cyber Counter"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-red-700">Express Cyber &amp; Portal Desk</span>
                      <span className="font-mono text-sm font-semibold text-red-700 tabular-nums">
                        KSh 200 / Service
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 mt-1.5 text-balance">
                      Printing, Photocopy, Scanning, eCitizen &amp; KRA — All 200 Bob
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      Send your PDFs, ID photos, or portal details straight to WhatsApp{' '}
                      <span className="font-mono font-semibold text-slate-900">{WHATSAPP_DISPLAY}</span>. We process
                      your documents accurately and notify you immediately once done.
                    </p>
                  </div>
                  <div className="text-xs text-slate-500 pt-3 border-t border-slate-200">
                    M-Pesa Till / WhatsApp Confirm · Zero Hidden Charges
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {cyberTwoHundred.map((service) => (
                  <ServiceItemCard
                    key={service.id}
                    service={service}
                    isSelected={selectedIds.includes(service.id)}
                    onToggle={onToggleService}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Group 2: Design, Software, Mobile App & Game Development */}
        {designSoftware.length > 0 && (
          <div id="software-design" className="pt-8 border-t border-slate-200 space-y-6 scroll-mt-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 lg:order-2 rounded-xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                  <ResilientImage
                    src={STUDIO_IMAGES.softwareHub}
                    alt="Software engineer building web platforms, mobile apps, and system architecture"
                    fallbackTitle="Software, Mobile & Game Engineering"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-blue-800">Creative &amp; Engineering Studio</span>
                      <span className="font-mono text-sm font-semibold text-blue-800 tabular-nums">
                        Affordable Custom Quotes
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 mt-1.5 text-balance">
                      Web Design, Graphic Design, Software, Mobile Apps &amp; Game Development
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      Built locally at budget-friendly rates for startups, shops, schools, and creators. Pay in clear
                      milestones and preview builds directly over WhatsApp.
                    </p>
                  </div>
                  <div className="text-xs text-slate-500 pt-3 border-t border-slate-200">
                    Includes Source Delivery · Local M-Pesa Integration Support
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {designSoftware.map((service) => (
                  <ServiceItemCard
                    key={service.id}
                    service={service}
                    isSelected={selectedIds.includes(service.id)}
                    onToggle={onToggleService}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Group 3: ICT Teaching & Programming Classes */}
        {ictTraining.length > 0 && (
          <div id="ict-training" className="pt-8 border-t border-slate-200 space-y-6 scroll-mt-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 rounded-xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                  <ResilientImage
                    src={STUDIO_IMAGES.ictLab}
                    alt="ICT teaching and hands-on programming mentorship class at Sparksource"
                    fallbackTitle="ICT & Programming Training Lab"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-xs font-semibold text-emerald-800">Sparksource Learning Lab</span>
                    <h3 className="font-display text-2xl font-bold text-slate-900 mt-1 text-balance">
                      ICT Teaching &amp; Programming at Affordable Prices
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      Practical keyboard-first instruction tailored for students, job seekers, and aspiring software
                      developers.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ictTraining.map((service) => (
                  <ServiceItemCard
                    key={service.id}
                    service={service}
                    isSelected={selectedIds.includes(service.id)}
                    onToggle={onToggleService}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
