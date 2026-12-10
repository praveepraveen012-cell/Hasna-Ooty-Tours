import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { openWhatsApp } from '../utils/whatsapp';
import OfficialWhatsAppIcon from '../components/OfficialWhatsAppIcon';

export default function PrivacyPolicyPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Privacy Policy | Hasna Ooty Tours';
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Read the Privacy Policy of Hasna Ooty Tours explaining how we collect, use, store, and protect customer enquiry and booking information.'
      );
    }
    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, []);

  const handleWhatsApp = () => {
    openWhatsApp('Hello Hasna Ooty Tours, I have a question regarding your Privacy Policy.');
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
              Data Protection &amp; Privacy
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-forest-900 font-heading">
              Privacy Policy
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              Hasna Ooty Tours • Ooty, The Nilgiris, Tamil Nadu, India
            </p>
          </header>

          <div className="space-y-7 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                Introduction
              </h2>
              <p>
                Hasna Ooty Tours respects the privacy of its website visitors and customers.
              </p>
              <p>
                This Privacy Policy explains how we collect, use, store and protect personal information when you visit our website, submit an enquiry or book our travel and sightseeing services.
              </p>
              <p>
                By using our website or communicating with us regarding our services, you acknowledge the practices described in this policy.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                1. Information We Collect
              </h2>
              <p>
                We may collect personal information that customers voluntarily provide when using our website or contacting us. This may include:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
                <li>Full name.</li>
                <li>Phone number.</li>
                <li>Email address.</li>
                <li>Travel dates.</li>
                <li>Pickup and drop-off locations.</li>
                <li>Number of passengers.</li>
                <li>Preferred destinations.</li>
                <li>Tour and package preferences.</li>
                <li>Booking and enquiry details.</li>
                <li>Additional information voluntarily shared by customers.</li>
              </ul>
              <p>
                We may also collect basic technical information relating to website usage, depending on the website functionality and technologies actually enabled.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                2. How We Use Your Information
              </h2>
              <p>We use customer information for legitimate business purposes, including:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
                <li>Responding to travel enquiries.</li>
                <li>Preparing tour quotations.</li>
                <li>Checking vehicle and travel availability.</li>
                <li>Confirming reservations.</li>
                <li>Coordinating pickup and drop-off arrangements.</li>
                <li>Communicating itinerary details.</li>
                <li>Providing customer support.</li>
                <li>Managing cancellations and refund requests.</li>
                <li>Improving our website and customer experience.</li>
                <li>Meeting applicable legal obligations.</li>
              </ul>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                3. WhatsApp and Telephone Communication
              </h2>
              <p>
                Customers may contact Hasna Ooty Tours through WhatsApp or telephone.
              </p>
              <p>
                When customers communicate through these services, their contact information and messages may be processed by the respective communication platforms.
              </p>
              <p>
                We may use these communication channels to respond to enquiries, share quotations, confirm bookings and provide travel-related updates.
              </p>
              <p>
                Customers should avoid sharing unnecessary sensitive personal information through public or unsecured communication channels.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                4. Booking Information
              </h2>
              <p>
                Information submitted during booking enquiries may be used to organize and manage the requested travel services.
              </p>
              <p>
                We may retain relevant booking information to maintain customer records, respond to future enquiries and handle service-related matters.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                5. Sharing of Personal Information
              </h2>
              <p>
                Hasna Ooty Tours does not sell customers&apos; personal information as a business activity. Information may be shared where reasonably necessary:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
                <li>With drivers or service personnel involved in the confirmed travel arrangement.</li>
                <li>With third-party service providers assisting with website or business operations, where applicable.</li>
                <li>When required by law, regulation or a lawful government request.</li>
                <li>To protect the rights, safety and legitimate interests of customers or the business.</li>
              </ul>
              <p>
                We aim to limit shared information to what is reasonably necessary for the relevant purpose.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                6. Data Security
              </h2>
              <p>
                We take reasonable measures to protect personal information against unauthorized access, misuse, alteration or disclosure.
              </p>
              <p>
                However, no website, online communication method or electronic storage system can be guaranteed to be completely secure.
              </p>
              <p>
                Customers should take appropriate precautions when sharing personal information online.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                7. Cookies and Website Technologies
              </h2>
              <p>
                Our website may use cookies or similar technologies to support essential website functionality and improve browsing experiences.
              </p>
              <p>
                Where analytics or other tracking technologies are implemented, they may collect information about website usage.
              </p>
              <p>
                Customers can manage cookie preferences through available browser settings, subject to the functionality of the website.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                8. Data Retention
              </h2>
              <p>Personal information may be retained for as long as reasonably necessary to:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
                <li>Fulfil booking requests.</li>
                <li>Maintain business and transaction records.</li>
                <li>Respond to customer enquiries.</li>
                <li>Handle complaints and disputes.</li>
                <li>Comply with applicable legal requirements.</li>
              </ul>
              <p>
                When information is no longer required, reasonable steps will be taken to delete or securely dispose of it, subject to legal retention obligations.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                9. Customer Rights and Requests
              </h2>
              <p>Customers may contact Hasna Ooty Tours to:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
                <li>Request information about personal data held by us.</li>
                <li>Request correction of inaccurate information.</li>
                <li>Request deletion of personal information, where legally permissible.</li>
                <li>Withdraw consent where processing is based on consent.</li>
                <li>Raise questions or complaints regarding privacy.</li>
              </ul>
              <p>
                We may need to verify the identity of the requester before processing certain requests.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                10. Third-Party Websites
              </h2>
              <p>
                Our website may contain links to third-party websites or services.
              </p>
              <p>
                Hasna Ooty Tours is not responsible for the privacy practices, policies or content of external websites.
              </p>
              <p>
                Customers should review the privacy policies of third-party services before providing personal information.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                11. Children&apos;s Privacy
              </h2>
              <p>
                Our website and booking services are not specifically directed towards children.
              </p>
              <p>
                Where travel arrangements involve minors, a parent or legal guardian should provide the necessary booking information and make the arrangements on their behalf.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                12. Changes to This Privacy Policy
              </h2>
              <p>
                Hasna Ooty Tours may update this Privacy Policy from time to time to reflect changes in business operations, website functionality or applicable legal requirements.
              </p>
              <p>
                The latest version will be published on this page. Customers are encouraged to review this page periodically.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-bold text-forest-900 font-heading">
                13. Contact Us
              </h2>
              <p>
                If you have questions, concerns or requests relating to this Privacy Policy or the handling of your personal information, please contact:
              </p>
              <div className="bg-surface-light rounded-xl p-4 border border-slate-100 space-y-1 text-slate-700">
                <p className="font-bold text-forest-900 font-heading">Hasna Ooty Tours</p>
                <p>
                  <strong className="text-forest-900">Location:</strong> Ooty, The Nilgiris, Tamil Nadu, India.
                </p>
                <p>
                  <strong className="text-forest-900">Phone:</strong>{' '}
                  <a href={`tel:${SITE_CONFIG.phoneCall}`} className="text-nature font-semibold hover:underline">
                    +91 98948 61681
                  </a>
                </p>
                <p>
                  <strong className="text-forest-900">WhatsApp:</strong>{' '}
                  <button onClick={handleWhatsApp} className="text-nature font-semibold hover:underline cursor-pointer">
                    +91 98948 61681
                  </button>
                </p>
                <p>
                  <strong className="text-forest-900">Email:</strong>{' '}
                  <a href="mailto:Imranisha9@gmail.com" className="text-nature font-semibold hover:underline">
                    Imranisha9@gmail.com
                  </a>
                </p>
                <p>
                  <strong className="text-forest-900">Website:</strong>{' '}
                  <a href="https://hasnaootytours.in/" className="text-nature font-semibold hover:underline">
                    https://hasnaootytours.in/
                  </a>
                </p>
              </div>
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
