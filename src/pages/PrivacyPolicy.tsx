import { useEffect, useState } from "react";
import { RevealOnScroll } from "../components/animations/RevealOnScroll";

const SECTIONS = [
  { id: "about", label: "About Us" },
  { id: "scope", label: "Who This Policy Applies To" },
  { id: "data-we-collect", label: "Personal Data We Collect" },
  { id: "how-we-collect", label: "How We Collect Personal Data" },
  { id: "purposes", label: "Purposes for Processing" },
  { id: "lawful-basis", label: "Lawful Basis for Processing" },
  { id: "payment-data", label: "Payment Data" },
  { id: "sharing", label: "Sharing of Personal Data" },
  { id: "cross-border", label: "Cross-Border Transfers" },
  { id: "retention", label: "Data Retention" },
  { id: "your-rights", label: "Your Rights" },
  { id: "automated", label: "Automated Processing" },
  { id: "childrens-data", label: "Children's Data" },
  { id: "security", label: "Security & Data Breaches" },
  { id: "marketing", label: "Direct Marketing" },
  { id: "cookies", label: "Cookies & Tracking" },
  { id: "contact", label: "Privacy Contact & Complaints" },
  { id: "changes", label: "Changes & Governing Law" },
];

export function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150; // offset for sticky header

      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <main className="w-full bg-white pb-32 pt-12 md:pt-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[120px] flex flex-col md:flex-row gap-12 lg:gap-24 relative">

        {/* Sidebar */}
        <aside className="w-full md:w-[250px] shrink-0">
          <div className="md:sticky md:top-[120px] md:max-h-[calc(100vh-160px)] md:overflow-y-auto flex flex-col gap-2">
            <span className="text-[13px] font-bold text-[#666666] uppercase tracking-wider mb-2 px-4">Contents</span>
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={`text-left px-4 py-2.5 rounded-lg text-[15px] font-medium transition-all ${
                  activeSection === section.id
                    ? "bg-[#3C003D] text-white shadow-sm"
                    : "text-[#666666] hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1 max-w-[780px] flex flex-col gap-12">

          <div className="flex flex-col gap-3 border-b border-gray-100 pb-8">
            <h1 className="text-4xl md:text-[48px] font-bold text-[#130D13] tracking-tight">Privacy Policy</h1>
            <p className="text-[#666666] font-medium">Effective date: December 11, 2026 · Last updated: December 11, 2026</p>
          </div>

          <div className="flex flex-col gap-16 text-[#666666] leading-[1.6] text-[17px]">

            <section id="about" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">About Us</h2>
              <p>
                PITUPI TECHNOLOGIES LIMITED (“Pitupi”, “we”, “us” or “our”) is a financial technology company providing smart payment solutions, WhatsApp-based conversational payment interfaces, virtual bank account issuance, gift card trading, bill payment processing, and crypto asset transactional services.
              </p>
              <p>
                This Privacy Policy explains how we collect, use, store, disclose and protect personal data when you access or use our website (https://pitupi.co/), WhatsApp conversational payment channel, OCR payment-recognition technology, QR-code functionality, dedicated virtual accounts, gift card exchange, utility bill top-ups, crypto trading interfaces, and related payment services (collectively, the “Services”).
              </p>
              <p>
                This Policy is issued in accordance with the Nigeria Data Protection Act 2023 (“NDPA”), the NDPA General Application and Implementation Directive 2025 (“NDPA-GAID 2025”), and other applicable Nigerian data-protection laws and regulatory requirements.
              </p>
              <p>By using Pitupi, you acknowledge that you have read, understood and agreed to this Privacy Policy.</p>
            </section>

            <section id="scope" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Who This Policy Applies To</h2>
              <p>This Policy applies to individuals whose personal data we process in connection with Pitupi, including:</p>
              <ul className="list-disc pl-5 flex flex-col gap-2 mt-1">
                <li>merchants, vendors and their authorised representatives;</li>
                <li>customers who initiate, execute or receive fiat, utility, gift card or crypto asset transactions through Pitupi;</li>
                <li>users of our website, web applications or WhatsApp conversational channel;</li>
                <li>persons who communicate with us or request support; and</li>
                <li>individuals whose information is provided to us in connection with a Pitupi payment or transfer instruction.</li>
              </ul>
              <p>
                Where Pitupi processes personal data solely on behalf of a merchant or another organisation, that organisation may remain the Data Controller, while Pitupi acts as a Data Processor. In other circumstances, Pitupi acts as a Data Controller for its own processing activities.
              </p>
            </section>

            <section id="data-we-collect" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Personal Data We Collect</h2>
              <p>Depending on how you interact with Pitupi, we may collect:</p>

              <h3 className="text-[20px] font-semibold text-[#130D13] mt-2">Identity and contact information</h3>
              <ul className="list-disc pl-5 flex flex-col gap-2">
                <li>full name;</li>
                <li>telephone number;</li>
                <li>email address;</li>
                <li>business name and address;</li>
                <li>customer or merchant identification information;</li>
                <li>date of birth;</li>
                <li>Bank Verification Number (BVN) and National Identity Number (NIN) for statutory identity verification;</li>
                <li>government-issued identity cards and photo verification documents; and</li>
                <li>WhatsApp profile information, phone numbers and interaction logs.</li>
              </ul>

              <h3 className="text-[20px] font-semibold text-[#130D13] mt-2">Payment and financial information</h3>
              <p>Where necessary to provide the Services, we may process:</p>
              <ul className="list-disc pl-5 flex flex-col gap-2">
                <li>bank account name, bank name and account number;</li>
                <li>payment amount, transaction reference, status, date and time;</li>
                <li>beneficiary or payer information;</li>
                <li>dedicated virtual bank account numbers allocated for wallet funding and settlements;</li>
                <li>crypto asset wallet addresses, blockchain transaction hashes, asset swap logs and trading history; and</li>
                <li>gift card codes, card images, claim details and bill payment transaction histories.</li>
              </ul>
              <p>
                We do not require or intend to collect your banking password, debit card PIN, or private cryptographic keys through Pitupi. Where sensitive credentials are processed to execute transactions, they are encrypted in transit and at rest and are never accessible to unauthorised personnel.
              </p>

              <h3 className="text-[20px] font-semibold text-[#130D13] mt-2">Information obtained through OCR and QR functionality</h3>
              <p>
                Pitupi uses OCR technology and automated document recognition to process payment details, bank receipts, invoices, identity documents, and gift card images uploaded by users.
              </p>
              <p>
                The information extracted by OCR may include account names, account numbers, bank details, transaction references or other payment information appearing in the scanned material.
              </p>

              <h3 className="text-[20px] font-semibold text-[#130D13] mt-2">Device and technical information</h3>
              <p>We may collect:</p>
              <ul className="list-disc pl-5 flex flex-col gap-2">
                <li>IP address;</li>
                <li>device type and identifiers;</li>
                <li>operating system;</li>
                <li>browser/application information;</li>
                <li>log and diagnostic information;</li>
                <li>approximate location information where necessary and permitted; and</li>
                <li>information concerning your interaction with Pitupi, including AI-driven conversational prompt parsing on WhatsApp.</li>
              </ul>

              <h3 className="text-[20px] font-semibold text-[#130D13] mt-2">Communications and support information</h3>
              <p>We may collect information contained in enquiries, complaints, customer-support communications and correspondence with us.</p>
            </section>

            <section id="how-we-collect" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">How We Collect Personal Data</h2>
              <p>We may collect personal data:</p>
              <ul className="list-disc pl-5 flex flex-col gap-2 mt-1">
                <li>directly from you;</li>
                <li>from merchants, vendors, and WhatsApp conversational channels via Twilio and Meta APIs;</li>
                <li>from banks, payment service providers and other authorised payment partners;</li>
                <li>automatically when you use our website, application or Services;</li>
                <li>from your device or browser;</li>
                <li>from Prembly (IdentityPass API) for automated BVN, NIN, and identity verification; and</li>
                <li>from other lawful sources.</li>
              </ul>
              <p>We will not collect more personal data than is reasonably necessary for the relevant purpose.</p>
            </section>

            <section id="purposes" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Purposes for Processing Personal Data</h2>
              <p>We may process personal data for the following purposes:</p>
              <ul className="list-disc pl-5 flex flex-col gap-2 mt-1">
                <li>providing and operating Pitupi Services, including WhatsApp conversational banking;</li>
                <li>reading and processing payment information using OCR;</li>
                <li>generating and processing QR-code payment instructions;</li>
                <li>verifying customer identity via BVN and NIN validations using Prembly for statutory KYC compliance;</li>
                <li>issuing dedicated virtual accounts, processing airtime/data top-ups, facilitating gift card exchanges, and handling crypto transactions via MPC node infrastructures;</li>
                <li>initiating or facilitating payment transactions;</li>
                <li>providing transaction status and confirmations;</li>
                <li>verifying, authenticating and securing transactions;</li>
                <li>detecting and preventing fraud, abuse and unauthorised activity;</li>
                <li>providing customer and merchant support;</li>
                <li>maintaining and improving the Services;</li>
                <li>monitoring system performance and security;</li>
                <li>complying with legal, regulatory and contractual obligations;</li>
                <li>maintaining business, financial and transaction records;</li>
                <li>responding to complaints and resolving disputes;</li>
                <li>exercising or defending legal claims; and</li>
                <li>sending service-related communications.</li>
              </ul>
              <p>
                Where we intend to process personal data for a materially different purpose, we will clarify the lawful basis for such processing and obtain your prior consent where applicable before undertaking that processing.
              </p>
            </section>

            <section id="lawful-basis" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Lawful Basis for Processing</h2>
              <p>We process personal data only where a lawful basis exists under the NDPA and the NDPA-GAID. Depending on the circumstances, the lawful basis may include:</p>
              <ul className="list-disc pl-5 flex flex-col gap-2 mt-1">
                <li><strong className="text-[#130D13]">Performance of a contract</strong> — where necessary to provide Pitupi Services, fulfill payment instructions, or execute contracts with you or partner merchants.</li>
                <li><strong className="text-[#130D13]">Legal obligation</strong> — where necessary to comply with applicable Nigerian law, regulatory requirements, lawful requests or reporting obligations.</li>
                <li><strong className="text-[#130D13]">Legitimate interests</strong> — for legitimate business interests pursued by Pitupi, including service optimisation, fraud detection, AI interaction accuracy, and system integrity, provided these do not override your fundamental rights. Examples include fraud prevention, network security, service improvement and protection of our legal rights.</li>
                <li><strong className="text-[#130D13]">Consent</strong> — where consent is the appropriate lawful basis, we will obtain it in a clear and appropriate manner. You may withdraw consent at any time, although withdrawal will not affect processing lawfully carried out before withdrawal.</li>
              </ul>
            </section>

            <section id="payment-data" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Payment Data</h2>
              <p>
                Pitupi facilitates payment activities, dedicated virtual account transfers, gift card liquidations, utility bill purchases, and crypto asset trading, but does not, merely by providing its software and API interfaces, claim ownership of funds or digital assets belonging to users.
              </p>
              <p>
                Payment transactions may be processed through banks, payment service providers, switches, processors and other regulated or authorised third parties. Accordingly, payment information may be shared with the relevant institution where necessary to execute, verify, reconcile, secure or investigate a transaction.
              </p>
              <p>We will not use payment information for purposes unrelated to the Services except where permitted or required by law.</p>
            </section>

            <section id="sharing" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Sharing of Personal Data</h2>
              <p>We may disclose personal data to:</p>
              <ul className="list-disc pl-5 flex flex-col gap-2 mt-1">
                <li>Prembly (IdentityPass API) for BVN, NIN, and identity verifications;</li>
                <li>PalmPay for virtual account generation, fiat payment processing, and settlements;</li>
                <li>Thresh0ld for MPC crypto wallet infrastructure and blockchain processing;</li>
                <li>Reloadly for utility bill payments, airtime, and mobile data API integrations;</li>
                <li>Twilio for WhatsApp messaging gateway integrations;</li>
                <li>Zoho for customer support ticket management and email communications;</li>
                <li>Render and Digital Ocean for secure cloud backend hosting and server management;</li>
                <li>Sentry for real-time application error monitoring and diagnostics;</li>
                <li>OpenRouter for AI conversational intent parsing and LLM routing;</li>
                <li>cybersecurity and professional advisers;</li>
                <li>auditors and insurers;</li>
                <li>merchants or customers where necessary to complete a transaction;</li>
                <li>regulators, law-enforcement agencies or governmental authorities where legally required; and</li>
                <li>other service providers engaged to support the Services.</li>
              </ul>
              <p>
                We require third parties processing personal data on our behalf to maintain appropriate confidentiality, security and data-protection obligations.
              </p>
              <p><strong className="text-[#130D13]">We do not sell your personal data.</strong></p>
            </section>

            <section id="cross-border" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Cross-Border Transfers</h2>
              <p>
                To provide our conversational interface, cloud hosting, AI parsing, and infrastructure, personal data may be transferred to and processed in international jurisdictions including the United States, the United Kingdom, and India.
              </p>
              <p>
                Where personal data is transferred or made accessible outside Nigeria, we will do so in accordance with the NDPA, NDPA-GAID 2025 and other applicable requirements, including applicable safeguards for cross-border transfers. The NDPA-GAID 2025 provides for consideration of adequacy decisions, approved transfer mechanisms and appropriate safeguards for cross-border transfers.
              </p>
              <p>Where required, we will implement appropriate contractual, technical or organisational safeguards before transferring personal data.</p>
            </section>

            <section id="retention" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Data Retention</h2>
              <p>We retain personal data strictly in accordance with statutory requirements and industry standards:</p>
              <ul className="list-disc pl-5 flex flex-col gap-2 mt-1">
                <li>Transaction records, virtual account logs, and financial details are retained for a minimum of 5 years to comply with Anti-Money Laundering (AML) laws and legal record-keeping obligations;</li>
                <li>KYC verification data, BVN/NIN validation logs, and identity documents are retained for the duration of your active account plus 5 years following account closure;</li>
                <li>WhatsApp interaction logs, chat transcripts, and support communications are retained for 2 years for quality assurance and dispute resolution; and</li>
                <li>System diagnostics, Sentry error logs, and IP logs are retained for 90 days before deletion or complete anonymisation.</li>
              </ul>
              <p>
                When personal data is no longer required, we will securely delete, anonymise or otherwise dispose of it in accordance with our retention procedures and applicable law. Specific retention periods may vary depending on the nature of the information and applicable regulatory requirements.
              </p>
            </section>

            <section id="your-rights" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Your Rights</h2>
              <p>Subject to the limitations provided by law, you have rights in relation to your personal data, including the right to:</p>
              <ul className="list-disc pl-5 flex flex-col gap-2 mt-1">
                <li>request access to your personal data;</li>
                <li>request correction of inaccurate or incomplete data;</li>
                <li>request deletion of personal data where legally applicable;</li>
                <li>request restriction of processing in applicable circumstances;</li>
                <li>object to certain processing of your personal data;</li>
                <li>request portability of personal data where applicable;</li>
                <li>withdraw consent where processing is based on consent;</li>
                <li>object to direct marketing;</li>
                <li>request information about how your personal data is processed; and</li>
                <li>lodge a complaint concerning our processing of your personal data.</li>
              </ul>
              <p>
                These rights are subject to statutory limitations and may not apply in every circumstance. To exercise your rights, contact us using the contact details provided in this Privacy Policy. Where reasonably necessary to protect personal data, we may require sufficient information to verify your identity before acting on a request.
              </p>
            </section>

            <section id="automated" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Automated Processing</h2>
              <p>
                Pitupi uses automated decision-making and AI tools, including OpenRouter for parsing conversational text intent on WhatsApp and automated identity verification scripts for tier assignment based on BVN/NIN validation via Prembly.
              </p>
              <p>
                Where an automated process results in a transaction flag, restriction, or refusal, you have the right to request human intervention, contest the decision, or obtain manual review by contacting our DPO team.
              </p>
            </section>

            <section id="childrens-data" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Children's Data</h2>
              <p>
                Pitupi is intended for individuals 18 years and above (“Adults”) and businesses, and is not intended for individuals below 18 years of age (“Children” or “Child”).
              </p>
              <p>We do not knowingly collect Children's personal data except where such processing is lawful and necessary for the relevant service or transaction.</p>
              <p>
                Where the processing of a Child's personal data requires consent or additional safeguards under applicable law, we will obtain the required consent from the lawful Guardian of the Child and apply the required safeguards.
              </p>
            </section>

            <section id="security" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Security of Personal Data</h2>
              <p>We implement appropriate technical and organisational measures designed to protect personal data against:</p>
              <ul className="list-disc pl-5 flex flex-col gap-2 mt-1">
                <li>unauthorised access;</li>
                <li>unlawful processing;</li>
                <li>accidental loss;</li>
                <li>destruction;</li>
                <li>alteration;</li>
                <li>disclosure; and</li>
                <li>other security risks.</li>
              </ul>
              <p>
                We employ SSL/TLS encryption for all data in transit, AES-256 encryption for sensitive data at rest, Multi-Party Computation (MPC) nodes for secure crypto wallet key management, strict role-based access control, periodic vulnerability scans, and 24/7 web application firewall monitoring.
              </p>
              <p>
                No electronic system can be guaranteed to be completely secure. You should therefore also take reasonable precautions to protect your devices, accounts and authentication information.
              </p>

              <h3 className="text-[20px] font-semibold text-[#130D13] mt-2">Personal Data Breaches</h3>
              <p>
                Where a personal data breach occurs, we will assess the breach and take appropriate measures to contain, investigate and remediate it. Where notification is legally required, we will notify the Nigeria Data Protection Commission and/or affected data subjects within the applicable statutory period.
              </p>
              <p>
                The NDPA-GAID 2025 operationalises the NDPA's requirement for notification to the Commission within 72 hours where a breach is likely to result in a risk to the rights and freedoms of individuals, and provides for communication to affected data subjects where the required threshold is met.
              </p>
            </section>

            <section id="marketing" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Direct Marketing</h2>
              <p>We will not send promotional communications where a lawful basis or required consent does not exist.</p>
              <p>
                Where required, you may opt out of direct marketing at any time by using the unsubscribe mechanism provided or by contacting us. Opting out of marketing will not prevent us from sending essential service, transaction, security or regulatory communications.
              </p>
            </section>

            <section id="cookies" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Cookies and Similar Technologies</h2>
              <p>Our website and digital services may use cookies and other tracking technologies for purposes including:</p>
              <ul className="list-disc pl-5 flex flex-col gap-2 mt-1">
                <li>authentication;</li>
                <li>security;</li>
                <li>functionality;</li>
                <li>analytics;</li>
                <li>performance monitoring; and</li>
                <li>improving user experience.</li>
              </ul>
              <p>
                Where required by applicable law, we will obtain consent before placing non-essential cookies or similar technologies on your device. You may configure your browser or device to restrict cookies, although doing so may affect certain features and functionality of the Services.
              </p>
            </section>

            <section id="contact" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Privacy Contact and Complaints</h2>
              <p>For privacy enquiries, complaints or requests concerning your personal data, contact our Data Protection Officer / Privacy Team:</p>
              <div className="text-[15px] text-[#130D13] leading-relaxed flex flex-col gap-1">
                <p><strong>Pitupi Compliance &amp; DPO Department</strong></p>
                <p>Email: admin@pitupi.co</p>
                <p>Address: 5, Olufunmilola Okikiolu Street, Off Toyin Street, Ikeja, Lagos, Nigeria</p>
              </div>
              <p>
                When submitting a request, please provide sufficient information to enable us to identify you and understand your request. We will respond within the period required by applicable law.
              </p>
              <p>
                Where you are dissatisfied with our response, you may exercise your right to complain to the Nigeria Data Protection Commission (“NDPC”), subject to applicable procedures. We encourage you to contact us first so that we can investigate and attempt to resolve your privacy concern. Nothing in this Policy limits your statutory right to lodge a complaint with the NDPC.
              </p>
            </section>

            <section id="changes" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time to reflect changes in the Services, technology, law, regulatory requirements or our processing practices.
              </p>
              <p>
                When material updates occur, we will notify you through WhatsApp service broadcasts, in-app notifications, or email messages prior to the effective date of the changes. The “Last Updated” date at the beginning of this Policy indicates when it was most recently revised.
              </p>

              <h3 className="text-[20px] font-semibold text-[#130D13] mt-2">Governing Law</h3>
              <p>
                This Privacy Policy shall be governed by the laws of the Federal Republic of Nigeria, including the Nigeria Data Protection Act 2023 and applicable directives, regulations and guidance issued by the Nigeria Data Protection Commission.
              </p>
            </section>

          </div>

          {/* Secure Account Card */}
          <RevealOnScroll direction="up" delay={0.1}>
            <div className="mt-8 bg-[#F8F5FF] border border-[#E9DFED] rounded-[24px] p-8 md:p-10 flex flex-col gap-5">
              <h3 className="text-[22px] md:text-2xl font-bold text-[#130D13] tracking-tight">Lost Your Phone? Secure Your Account Instantly</h3>
              <p className="text-[#666666] leading-[1.6] text-[17px] max-w-[640px]">
                If you ever lose access to your device, you can instantly freeze your PituPi account and recover your funds using your security question. We've got your back.
              </p>
              <button className="bg-[#3C003D] text-white font-medium px-8 py-3.5 rounded-xl w-fit mt-2 hover:bg-[#2A002A] transition-colors shadow-sm">
                Secure Account
              </button>
            </div>
          </RevealOnScroll>

        </div>
      </div>
    </main>
  );
}
