import { FormEvent, useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Phone, Trash2 } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CYBER_SERVICES,
  WHATSAPP_DISPLAY,
} from '../data/services';

interface WhatsAppDeskProps {
  selectedIds: string[];
  onToggleService: (id: string) => void;
  onClearSelection: () => void;
}

export function WhatsAppDesk({
  selectedIds,
  onToggleService,
  onClearSelection,
}: WhatsAppDeskProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<'online' | 'walkin'>('online');
  const [details, setDetails] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmedPrompt, setConfirmedPrompt] = useState<boolean>(false);
  const [copied, setCopied] = useState(false);

  const selectedServices = useMemo(
    () => CYBER_SERVICES.filter((service) => selectedIds.includes(service.id)),
    [selectedIds]
  );

  const twoHundredTotal = useMemo(
    () =>
      selectedServices
        .filter((s) => s.isFixedTwoHundred)
        .reduce((sum, s) => sum + s.numericBasePrice, 0),
    [selectedServices]
  );

  const hasCustomEstimateItems = useMemo(
    () => selectedServices.some((s) => !s.isFixedTwoHundred),
    [selectedServices]
  );

  const formattedMessage = useMemo(() => {
    const lines: string[] = [
      `Hello Sparksource Cyber Cafe (${WHATSAPP_DISPLAY}),`,
      `I would like to request the following service(s):`,
      '',
    ];

    if (selectedServices.length > 0) {
      selectedServices.forEach((s, idx) => {
        lines.push(`${idx + 1}. ${s.name} — ${s.priceLabel}`);
      });
      lines.push('');
      if (twoHundredTotal > 0 && !hasCustomEstimateItems) {
        lines.push(`Estimated Cyber Total: KSh ${twoHundredTotal.toLocaleString()}`);
      } else if (twoHundredTotal > 0 && hasCustomEstimateItems) {
        lines.push(
          `Fixed Cyber Subtotal: KSh ${twoHundredTotal.toLocaleString()} (+ affordable quote for custom design/software/ICT items)`
        );
      } else {
        lines.push(`Pricing Tier: Affordable custom package / session`);
      }
    } else {
      lines.push(`(General Inquiry — No specific preset selected yet)`);
    }

    lines.push('');
    lines.push(`Service Mode: ${deliveryMode === 'online' ? 'Online / WhatsApp Delivery' : 'Walk-in at Cyber Counter'}`);
    if (customerName.trim()) {
      lines.push(`Name: ${customerName.trim()}`);
    }
    if (customerContact.trim()) {
      lines.push(`Contact: ${customerContact.trim()}`);
    }
    if (details.trim()) {
      lines.push(`Details: ${details.trim()}`);
    }
    lines.push('');
    lines.push(`Please confirm and guide me on the next step.`);

    return lines.join('\n');
  }, [selectedServices, twoHundredTotal, hasCustomEstimateItems, deliveryMode, customerName, customerContact, details]);

  const whatsAppHref = useMemo(() => buildWhatsAppUrl(formattedMessage), [formattedMessage]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (customerName.trim().length < 2) {
      setErrorMessage('Please enter your name (at least 2 characters) so we know who we are assisting.');
      setConfirmedPrompt(false);
      return;
    }

    if (selectedServices.length === 0 && details.trim().length < 5) {
      setErrorMessage('Select at least one service or write a short note about what you need.');
      setConfirmedPrompt(false);
      return;
    }

    if (customerContact.trim().length > 0) {
      const cleaned = customerContact.trim();
      const looksLikePhoneOrEmail =
        /^(\+?\d[\d\s-]{6,15})$/.test(cleaned) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned);
      if (!looksLikePhoneOrEmail) {
        setErrorMessage('Please enter a valid phone number (e.g. 0712345678) or email address.');
        setConfirmedPrompt(false);
        return;
      }
    }

    setConfirmedPrompt(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="whatsapp-desk" className="py-14 lg:py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Form & Service Picker */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-emerald-800">
                Direct WhatsApp Prompt Builder · {WHATSAPP_DISPLAY}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                Send your cyber, design, software, or ICT request directly to WhatsApp
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Pick one or multiple services below, add any file notes or project requirements, and launch your
                ready-to-send prompt to <span className="font-mono font-semibold text-slate-900">{WHATSAPP_DISPLAY}</span>.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6 bg-slate-50/70 border border-slate-200 rounded-xl p-5 sm:p-7">
              {/* Quick Multi-Service Selector */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <label className="text-sm font-semibold text-slate-900">
                    1. Select Services ({selectedServices.length} selected)
                  </label>
                  {selectedServices.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        onClearSelection();
                        setConfirmedPrompt(false);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-800"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Clear all</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
                  {CYBER_SERVICES.map((service) => {
                    const checked = selectedIds.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          onToggleService(service.id);
                          setConfirmedPrompt(false);
                        }}
                        aria-pressed={checked}
                        className={`flex items-center justify-between gap-2 px-3 py-2.5 text-left text-xs rounded-lg border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                          checked
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-blue-600'
                        }`}
                      >
                        <span className="font-medium truncate">{service.name}</span>
                        <span
                          className={`font-mono font-semibold shrink-0 tabular-nums ${
                            checked ? 'text-blue-100' : service.isFixedTwoHundred ? 'text-red-700' : 'text-blue-800'
                          }`}
                        >
                          {service.isFixedTwoHundred ? 'KSh 200' : service.priceLabel.split('·')[0].trim()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Client Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="client-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    2. Your Name <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setConfirmedPrompt(false);
                    }}
                    placeholder="e.g. Brian Mwangi"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label htmlFor="client-contact" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Your Phone or Email (Optional)
                  </label>
                  <input
                    id="client-contact"
                    type="text"
                    value={customerContact}
                    onChange={(e) => {
                      setCustomerContact(e.target.value);
                      setConfirmedPrompt(false);
                    }}
                    placeholder="e.g. 0712 345 678"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                  />
                </div>
              </div>

              {/* Mode Selector */}
              <div className="space-y-1.5">
                <span className="block text-sm font-semibold text-slate-800">3. How would you like to proceed?</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('online')}
                    className={`px-4 py-2.5 text-sm font-semibold rounded-lg border text-left transition-colors ${
                      deliveryMode === 'online'
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-700'
                    }`}
                  >
                    Online / WhatsApp Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('walkin')}
                    className={`px-4 py-2.5 text-sm font-semibold rounded-lg border text-left transition-colors ${
                      deliveryMode === 'walkin'
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-blue-700'
                    }`}
                  >
                    Walk-in at Cyber Counter
                  </button>
                </div>
              </div>

              {/* Project / Document Notes */}
              <div>
                <label htmlFor="order-details" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  4. Document, Portal, Software, or Class Details
                </label>
                <textarea
                  id="order-details"
                  rows={3}
                  value={details}
                  onChange={(e) => {
                    setDetails(e.target.value);
                    setConfirmedPrompt(false);
                  }}
                  placeholder="Example: Need KRA Nil Return + 5 printed pages, or want a quote for an Android POS mobile app..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700"
                />
              </div>

              {errorMessage && (
                <div role="alert" className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 font-medium">
                  {errorMessage}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  Prepare &amp; Verify WhatsApp Prompt
                </button>

                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send Straight to {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </form>
          </div>

          {/* Right Live WhatsApp Prompt Preview & Direct Launch Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="border border-slate-200 rounded-xl bg-blue-950 text-white p-6 space-y-5">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-blue-800/80">
                <div>
                  <p className="text-xs font-semibold text-emerald-300">Sparksource WhatsApp Line</p>
                  <p className="font-mono text-2xl font-bold tracking-tight mt-0.5 tabular-nums">
                    {WHATSAPP_DISPLAY}
                  </p>
                </div>
                <a
                  href={`tel:+254${WHATSAPP_DISPLAY.slice(1)}`}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Call Desk</span>
                </a>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-blue-200">
                  <span>Live WhatsApp Prompt Preview</span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 font-semibold"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="p-4 rounded-lg bg-slate-950/60 border border-blue-800/70 text-xs sm:text-sm text-slate-100 whitespace-pre-wrap font-sans leading-relaxed max-h-72 overflow-y-auto">
                  {formattedMessage}
                </pre>
              </div>

              {confirmedPrompt && (
                <div
                  role="status"
                  className="p-3.5 rounded-lg bg-emerald-900/60 border border-emerald-500/40 text-xs sm:text-sm text-emerald-100"
                >
                  Your order details are validated and formatted. Click below to open WhatsApp directly with{' '}
                  <span className="font-mono font-semibold">{WHATSAPP_DISPLAY}</span>.
                </div>
              )}

              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Open WhatsApp ({WHATSAPP_DISPLAY})</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <p className="text-xs text-blue-200 leading-relaxed">
                Need to send PDFs, ID photos, or UI sketches? Open the WhatsApp chat above and attach your files
                directly in the conversation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
