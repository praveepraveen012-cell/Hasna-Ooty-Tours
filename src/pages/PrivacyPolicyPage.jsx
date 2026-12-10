import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { openWhatsApp } from '../utils/whatsapp';
import OfficialWhatsAppIcon from '../components/OfficialWhatsAppIcon';

export default function PrivacyPolicyPage() {
  const handleWhatsApp = () => {
    openWhatsApp("Hello Hasna Ooty Tours, I have a question regarding your privacy policy.");
  };

  return (
    <div className="bg-surface-light min-h-screen py-10 sm:py-14">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-600 hover:text-forest-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-card border border-slate-100 space-y-8">
          <div className="border-b border-slate-100 pb-6">
            <span className="text-xs font-bold text-nature uppercase tracking-wider block mb-2">
              Data Protection & Privacy
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-forest-900 font-heading">
              Privacy Policy
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              Last Updated: 2026 • Hasna Ooty Tours, The Nilgiris, Tamil Nadu
            </p>
          </div>

          <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-forest-900 font-heading">1. Information You Provide</h2>
              <p>
                When you submit a tour enquiry or booking request on our website, we collect only the trip details you enter—such as your name, contact number, email address (optional), travel dates, number of travellers, pickup location, and vehicle preference—to prepare your WhatsApp booking message.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-forest-900 font-heading">2. How We Use Your Information</h2>
              <p>
                Your details are used solely to respond to your tour enquiries, share accurate package quotes, assign a dedicated vehicle and driver, and coordinate doorstep pickup and sightseeing services. We do not sell, rent, or trade your personal contact information to third parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-forest-900 font-heading">3. WhatsApp & Third-Party Links</h2>
              <p>
                Our website connects you directly to our official WhatsApp business number ({SITE_CONFIG.phone}) via WhatsApp links. Once you initiate a chat on WhatsApp, your communication is also subject to WhatsApp’s own privacy policy. External links (such as Google Maps embeds or partner links) are governed by their respective privacy practices.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-forest-900 font-heading">4. No Online Payment Data Stored</h2>
              <p>
                Hasna Ooty Tours does not collect or store credit card, debit card, or banking credentials on this website. All booking confirmations and payment discussions take place directly with our management team.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-forest-900 font-heading">5. Contact for Privacy Requests</h2>
              <p>
                If you would like to update or remove any contact details shared with us during a tour enquiry, please reach out to us at{' '}
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-nature font-semibold hover:underline">
                  {SITE_CONFIG.email}
                </a>{' '}
                or call{' '}
                <a href={`tel:${SITE_CONFIG.phoneCall}`} className="text-nature font-semibold hover:underline">
                  {SITE_CONFIG.phone}
                </a>.
              </p>
            </section>
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-nature" />
              <span>Your trip details stay private with our local team</span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`tel:${SITE_CONFIG.phoneCall}`}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full border border-slate-200 text-forest-800 hover:bg-forest-50 text-xs font-semibold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-nature" />
                <span>Call {SITE_CONFIG.phone}</span>
              </a>
              <button
                onClick={handleWhatsApp}
                className="inline-flex items-center space-x-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold px-5 py-2 rounded-full transition-colors cursor-pointer"
              >
                <OfficialWhatsAppIcon className="w-4 h-4 text-white" />
                <span>Contact on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
