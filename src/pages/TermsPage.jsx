import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { openWhatsApp } from '../utils/whatsapp';
import OfficialWhatsAppIcon from '../components/OfficialWhatsAppIcon';

export default function TermsPage() {
  const handleWhatsApp = () => {
    openWhatsApp("Hello Hasna Ooty Tours, I have a question regarding your booking terms and conditions.");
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
              Legal Information
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-forest-900 font-heading">
              Terms and Conditions
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              Last Updated: 2026 • Hasna Ooty Tours, The Nilgiris, Tamil Nadu
            </p>
          </div>

          <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-forest-900 font-heading">1. Booking & Confirmation</h2>
              <p>
                All tour package enquiries and private car bookings with Hasna Ooty Tours are confirmed directly through our official WhatsApp travel desk ({SITE_CONFIG.phone}) or phone call. Availability of specific vehicle models (such as Toyota Innova Crysta, Innova, Etios, Swift Dzire, or Tempo Traveller) is confirmed at the time of booking based on your travel dates.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-forest-900 font-heading">2. Pricing & Payments</h2>
              <p>
                Tour quotes shared via WhatsApp include vehicle rental, driver allowance, fuel, and standard sightseeing routes as agreed in your itinerary. Any optional entry tickets, boating fees, camera charges, or additional out-of-route detours requested during the trip are payable directly as applicable. No online payment gateway is used on this website; payment terms are communicated clearly before your trip begins.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-forest-900 font-heading">3. Sightseeing & Itinerary Flexibility</h2>
              <p>
                Sightseeing schedules in hill stations like Ooty, Coonoor, Kodaikanal, Coorg, and Wayanad depend on local traffic, weather conditions, and forest department or attraction opening hours. Our drivers will coordinate with you to cover all listed viewpoints comfortably within standard daily hours.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-forest-900 font-heading">4. Cancellations & Rescheduling</h2>
              <p>
                If your travel plans change, please notify our team as early as possible via WhatsApp or phone at {SITE_CONFIG.phone}. We will assist with rescheduling your dates or modifying pickup details subject to vehicle availability.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-forest-900 font-heading">5. Passenger Conduct & Safety</h2>
              <p>
                All vehicles provided are private and dedicated to your group. Guests are requested to follow local hill-station safety guidelines, avoid littering in eco-sensitive Nilgiri zones, and cooperate with the driver on ghat roads and hairpin bends. Smoking or consumption of alcohol inside the vehicle is strictly prohibited.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-forest-900 font-heading">6. Contact Us</h2>
              <p>
                For any clarification regarding these terms, please contact Hasna Ooty Tours at{' '}
                <a href={`tel:${SITE_CONFIG.phoneCall}`} className="text-nature font-semibold hover:underline">
                  {SITE_CONFIG.phone}
                </a>{' '}
                or email{' '}
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-nature font-semibold hover:underline">
                  {SITE_CONFIG.email}
                </a>.
              </p>
            </section>
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-nature" />
              <span>Transparent local service with no hidden charges</span>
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
