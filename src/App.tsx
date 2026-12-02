import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServiceCatalog } from './components/ServiceCatalog';
import { ProofAndPricingTable } from './components/ProofAndPricingTable';
import { WhatsAppDesk } from './components/WhatsAppDesk';
import { Footer } from './components/Footer';
import { buildWhatsAppUrl, CYBER_SERVICES, WHATSAPP_DISPLAY } from './data/services';

export default function App() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['ecitizen']);

  const handleToggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleClearSelection = () => {
    setSelectedIds([]);
  };

  const selectedServices = CYBER_SERVICES.filter((s) => selectedIds.includes(s.id));
  const quickBundleUrl = buildWhatsAppUrl(
    [
      `Hello Sparksource Cyber Cafe (${WHATSAPP_DISPLAY}),`,
      `I would like to order:`,
      ...selectedServices.map((s, idx) => `${idx + 1}. ${s.name} (${s.priceLabel})`),
    ].join('\n')
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ServiceCatalog
          selectedIds={selectedIds}
          onToggleService={handleToggleService}
        />
        <ProofAndPricingTable />
        <WhatsAppDesk
          selectedIds={selectedIds}
          onToggleService={handleToggleService}
          onClearSelection={handleClearSelection}
        />
      </main>

      <Footer />

      {/* Compact single-line floating selection prompt bar when items are queued */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-3 right-3 left-3 sm:left-auto sm:max-w-md z-30">
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-blue-950 text-white rounded-xl border border-blue-800 shadow-lg">
            <a
              href="#whatsapp-desk"
              className="text-xs sm:text-sm font-medium text-blue-100 hover:text-white truncate"
            >
              <span className="font-mono font-bold text-white tabular-nums">{selectedIds.length}</span>{' '}
              {selectedIds.length === 1 ? 'service' : 'services'} queued · Review
            </a>

            <a
              href={quickBundleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp ({WHATSAPP_DISPLAY})</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
