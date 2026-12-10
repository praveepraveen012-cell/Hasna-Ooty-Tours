import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { openWhatsApp } from '../utils/whatsapp';
import OfficialWhatsAppIcon from '../components/OfficialWhatsAppIcon';

export default function TermsPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Terms & Conditions | Hasna Ooty Tours';
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Read the Terms & Conditions for Hasna Ooty Tours governing website usage, private car sightseeing, bookings, cancellations, and travel arrangements across South India.'
      );
    }
    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, []);

  const handleWhatsApp = () => {
    openWhatsApp('Hello Hasna Ooty Tours, I have a question regarding your Terms & Conditions.');
  };

  return (
    <div className="bg-surface-light min-h-screen py-10 sm:py-14">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-forest-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        <article className="bg-white rounded-2xl p-6 sm:p-10 lg:p-12 shadow-card border border-slate-100 space-y-8">
          <header className="border-b border-slate-100 pb-6">
            <span className="text-xs font-bold text-nature uppercase tracking-wider block mb-2">
              Legal Information
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-forest-900 font-heading">
              Terms &amp; Conditions
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              Hasna Ooty Tours • Ooty, The Nilgiris, Tamil Nadu, India
            </p>
          </header>

          <div className="space-y-7 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                Introduction and Scope of Services
              </h2>
              <p>
                Welcome to Hasna Ooty Tours. These Terms &amp; Conditions govern your access to and use of the Hasna Ooty Tours website and the travel, sightseeing and private transportation services offered by us.
              </p>
              <p>
                Hasna Ooty Tours provides private car sightseeing and travel arrangements across popular destinations in South India, including Ooty, Coonoor, Kodaikanal, Mysore, Coorg, Wayanad and Coimbatore.
              </p>
              <p>
                By accessing our website, submitting an enquiry or confirming a booking, you agree to these Terms &amp; Conditions. Please read them carefully before using our services.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                1. Applicability of Terms
              </h2>
              <p>
                These Terms &amp; Conditions apply to all visitors, customers and individuals making enquiries or bookings through Hasna Ooty Tours.
              </p>
              <p>
                By using our website or booking our services, you acknowledge that you have read and understood these terms.
              </p>
              <p>
                If you do not agree with these conditions, please discontinue using our website and services.
              </p>
              <p>
                Customers making reservations on behalf of other travellers are responsible for communicating the applicable booking details and conditions to those travellers.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                2. Eligibility
              </h2>
              <p>
                Customers making bookings must be legally eligible to enter into a service agreement under applicable Indian law.
              </p>
              <p>
                Customers must provide accurate and complete information when making enquiries or reservations.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                3. Services Offered
              </h2>
              <p>Hasna Ooty Tours offers travel-related services, including:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
                <li>Private car sightseeing tours.</li>
                <li>Ooty local sightseeing.</li>
                <li>Coonoor sightseeing.</li>
                <li>Kodaikanal sightseeing.</li>
                <li>Mysore and Coorg travel arrangements.</li>
                <li>Wayanad sightseeing.</li>
                <li>Coimbatore travel arrangements.</li>
                <li>Customized travel itineraries.</li>
                <li>Private vehicle transportation.</li>
              </ul>
              <p>
                The availability of vehicles, routes, drivers and sightseeing arrangements depends on the selected travel dates and operational conditions.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                4. Booking Policy
              </h2>
              <p>
                Customers can enquire about tours and transportation services through our website, telephone or WhatsApp.
              </p>
              <p>To request a booking, customers may be required to provide:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
                <li>Full name.</li>
                <li>Contact number.</li>
                <li>Travel date.</li>
                <li>Number of passengers.</li>
                <li>Pickup location.</li>
                <li>Destination and preferred itinerary.</li>
                <li>Any additional travel requirements.</li>
              </ul>
              <p>
                Submitting an enquiry does not automatically guarantee a confirmed booking.
              </p>
              <p>
                A booking will be considered confirmed only after Hasna Ooty Tours communicates acceptance and confirms the applicable arrangements.
              </p>
              <p>
                Customers should verify the travel date, pickup location, vehicle, itinerary and agreed fare before confirming their reservation.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                5. Pricing and Payments
              </h2>
              <p>
                All tour and transportation prices are subject to the selected itinerary, vehicle type, travel duration, distance and availability.
              </p>
              <p>
                The final fare will be communicated to the customer before booking confirmation.
              </p>
              <p>
                Customers must follow the payment instructions communicated by Hasna Ooty Tours.
              </p>
              <p>
                Any applicable advance payment and remaining balance must be agreed upon during booking confirmation.
              </p>
              <p>
                Additional services or changes requested after confirmation may result in additional charges.
              </p>
              <p>
                Customers should obtain confirmation of payment and retain their transaction records.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                6. Cancellation Policy
              </h2>
              <p>
                Customers who wish to cancel a confirmed booking should contact Hasna Ooty Tours through the official communication channels as early as possible.
              </p>
              <p>
                Cancellation requests will be reviewed according to the cancellation conditions communicated during booking confirmation.
              </p>
              <p>
                Any applicable cancellation charges or refund eligibility must be determined by the agreed booking conditions.
              </p>
              <p>
                Customers are encouraged to review the cancellation conditions before making payment.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                7. Refund Policy
              </h2>
              <p>
                Refund requests will be considered according to the agreed booking conditions and applicable cancellation policy.
              </p>
              <p>
                Where a refund is approved, the amount and processing arrangements will be communicated to the customer.
              </p>
              <p>
                Refunds may be subject to applicable payment-provider or banking processing procedures.
              </p>
              <p>
                No specific refund period or refund percentage is guaranteed unless communicated and agreed upon during booking.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                8. Changes to Tour Packages and Itineraries
              </h2>
              <p>
                Customers may request itinerary changes subject to availability and operational feasibility.
              </p>
              <p>
                Hasna Ooty Tours reserves the right to make reasonable changes to travel arrangements when required due to:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
                <li>Weather conditions.</li>
                <li>Heavy rainfall or landslides.</li>
                <li>Road closures.</li>
                <li>Traffic restrictions.</li>
                <li>Government regulations.</li>
                <li>Safety concerns.</li>
                <li>Other unforeseen circumstances.</li>
              </ul>
              <p>
                Where possible, customers will be informed about significant changes and alternative arrangements.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                9. Transportation and Vehicle Policy
              </h2>
              <p>
                Hasna Ooty Tours arranges private transportation according to the confirmed booking.
              </p>
              <p>
                Customers must respect the vehicle&apos;s passenger capacity and follow applicable transportation and safety regulations.
              </p>
              <p>
                The vehicle is intended for the agreed itinerary and confirmed travel duration.
              </p>
              <p>
                Any additional stops, route changes, waiting time or extended travel duration must be discussed with the booking team and may involve additional charges.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                10. Customer Responsibilities
              </h2>
              <p>Customers are expected to:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
                <li>Provide correct booking and contact information.</li>
                <li>Be available at the agreed pickup location and time.</li>
                <li>Follow the driver&apos;s reasonable safety instructions.</li>
                <li>Treat drivers and vehicles respectfully.</li>
                <li>Avoid carrying prohibited or unlawful items.</li>
                <li>Take responsibility for their personal belongings.</li>
                <li>Inform the company about special travel requirements in advance.</li>
              </ul>
              <p>
                Hasna Ooty Tours will not be responsible for personal belongings left unattended in vehicles, subject to applicable law.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                11. Driver and Passenger Safety
              </h2>
              <p>
                Passenger safety is an important consideration during every trip.
              </p>
              <p>
                Customers must follow traffic regulations and applicable safety instructions.
              </p>
              <p>
                The driver may refuse unsafe or unlawful requests that could endanger passengers, the driver or other road users.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                12. Unforeseen Circumstances and Force Majeure
              </h2>
              <p>
                Hasna Ooty Tours cannot guarantee uninterrupted travel arrangements when circumstances beyond reasonable control affect the service.
              </p>
              <p>
                Such circumstances may include severe weather, natural disasters, landslides, road closures, government restrictions, strikes or other emergencies.
              </p>
              <p>
                Where possible, alternative arrangements will be discussed with affected customers.
              </p>
              <p>
                Any applicable refund or rescheduling arrangements will be handled according to the confirmed booking conditions and applicable law.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                13. Disclaimer
              </h2>
              <p>
                Information published on our website is provided for general travel-planning and informational purposes.
              </p>
              <p>
                Tour descriptions, destinations, photographs, itineraries and travel information are intended to help customers understand the services available.
              </p>
              <p>
                Actual travel conditions, accessibility, weather, traffic and attraction operating arrangements may vary.
              </p>
              <p>
                Customers should confirm important travel details with Hasna Ooty Tours before departure.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                14. Limitation of Liability
              </h2>
              <p>
                Hasna Ooty Tours will take reasonable care when arranging its services.
              </p>
              <p>
                However, we cannot guarantee that all travel arrangements will remain unaffected by circumstances outside our reasonable control.
              </p>
              <p>
                Nothing in these terms excludes or limits liability where such exclusion or limitation is prohibited under applicable law.
              </p>
              <p>
                Customers are responsible for their personal belongings, travel documents and individual requirements during their journeys.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                15. Third-Party Services
              </h2>
              <p>
                Certain travel arrangements or facilities may involve independent third-party service providers.
              </p>
              <p>
                Where third-party services are involved, their applicable terms and conditions may also apply.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                16. Website Usage
              </h2>
              <p>Visitors must use this website for lawful purposes. Users must not:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
                <li>Submit false or misleading booking information.</li>
                <li>Attempt unauthorized access to the website.</li>
                <li>Interfere with website functionality.</li>
                <li>Use website content for unlawful purposes.</li>
                <li>Attempt to disrupt website services.</li>
              </ul>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                17. Changes to These Terms
              </h2>
              <p>
                Hasna Ooty Tours reserves the right to update these Terms &amp; Conditions when necessary.
              </p>
              <p>
                Updated terms will be published on this page. Continued use of our website and services after an update will be subject to the updated terms, to the extent permitted by applicable law.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                18. Governing Law and Jurisdiction
              </h2>
              <p>
                These Terms &amp; Conditions shall be governed by the applicable laws of India.
              </p>
              <p>
                Any disputes shall be handled by the competent courts having jurisdiction, subject to applicable consumer protection laws.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                19. Contact Information
              </h2>
              <p>
                For booking-related questions, cancellations or clarification regarding these terms, please contact Hasna Ooty Tours through the official contact information displayed on our website.
              </p>
              <ul className="space-y-1.5 text-slate-700 pt-1">
                <li>
                  <strong className="text-forest-900">Website:</strong>{' '}
                  <a href="https://hasnaootytours.in/" className="text-nature font-semibold hover:underline">
                    https://hasnaootytours.in/
                  </a>
                </li>
                <li>
                  <strong className="text-forest-900">Phone / WhatsApp:</strong>{' '}
                  <a href={`tel:${SITE_CONFIG.phoneCall}`} className="text-nature font-semibold hover:underline">
                    +91 98948 61681
                  </a>
                </li>
                <li>
                  <strong className="text-forest-900">Email:</strong>{' '}
                  <a href="mailto:Imranisha9@gmail.com" className="text-nature font-semibold hover:underline">
                    Imranisha9@gmail.com
                  </a>
                </li>
                <li>
                  <strong className="text-forest-900">Location:</strong> Ooty, The Nilgiris, Tamil Nadu, India.
                </li>
              </ul>
            </section>
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-nature" />
              <span>Hasna Ooty Tours • Private Car Sightseeing</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/"
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full border border-slate-200 text-forest-800 hover:bg-forest-50 text-xs font-semibold transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Homepage</span>
              </Link>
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
        </article>
      </div>
    </div>
  );
}
