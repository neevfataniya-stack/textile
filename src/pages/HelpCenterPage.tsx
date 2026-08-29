import React, { useState } from 'react';
import { ShieldCheck, HelpCircle, FileText, ChevronDown, MessageSquare, Send } from 'lucide-react';

export const HelpCenterPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does the Global Textile Trade Escrow protect my payment?',
      a: 'When you place an order or accept a mill quotation, your funds are deposited into an audited Trade Escrow account. The supplier receives a verified production authorization notice. The funds are only released to the supplier once pre-shipment quality inspection (or bill of lading tracking) is confirmed by the buyer.',
    },
    {
      q: 'What is the Minimum Order Quantity (MOQ) policy for fabric sampling?',
      a: 'Every fabric listing specifies both a Sample Price (1 to MOQ-1 units) and a Wholesale Price (≥ MOQ units). You can purchase sample cuts or lab dip swatches directly through standard checkout before issuing a container-level production purchase order.',
    },
    {
      q: 'How are fabric testing specifications (GSM, Yarn Count, Shrinkage) verified?',
      a: 'Suppliers on our platform hold laboratory test certifications such as OEKO-TEX Standard 100, GOTS, ISO 9001 and SITRA compliance reports. Buyers can also request third-party SGS or Intertek inspection through our RFQ portal before shipment dispatch.',
    },
    {
      q: 'What payment methods are supported for international textile imports?',
      a: 'We support international Letters of Credit (LC at Sight / Usance LC), Wire Transfer (SWIFT), Credit/Debit Cards, Stripe, and domestic Indian payment rails including UPI, NEFT, and Net Banking.',
    },
    {
      q: 'How do I register my weaving or spinning mill as a verified seller?',
      a: 'Click "Join as Supplier" in the navigation bar. You will need your business registration (GST/Tax ID), factory premises address, machinery count, and relevant quality certificates. Our audit team reviews and verifies credentials within 24 to 48 business hours.',
    },
  ];

  return (
    <div id="help-center-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-4xl mx-auto px-4 space-y-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Support & Policies
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Help Center & Trade Assurance
          </h1>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            Everything you need to know about escrow protection, sampling workflows, international logistics and mill disputes.
          </p>
        </div>

        {/* FAQs Accordion */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">
            Frequently Asked Sourcing & Trade Questions
          </h2>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {faqs.map((faq, i) => (
              <div key={i} className="py-4">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between text-left font-bold text-sm text-slate-900 dark:text-white"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      openFaq === i ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="p-8 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-center space-y-3">
          <MessageSquare className="w-8 h-8 text-blue-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Need Direct Assistance with a Custom Sourcing Order?
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            Our global textile trade specialists in Mumbai and Istanbul are ready to assist with custom lab dips, container freight routing, and seller disputes.
          </p>
          <div className="pt-2">
            <a
              href="mailto:support@globaltextilemarketplace.com"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-6 py-2.5 rounded-xl transition-colors"
            >
              Contact Trade Support Desk
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
