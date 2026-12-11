import { useEffect, useState } from "react";
import { RevealOnScroll } from "../components/animations/RevealOnScroll";

const SECTIONS = [
  { id: "executive-summary", label: "Executive Summary" },
  { id: "corporate", label: "Corporate & General" },
  { id: "data-consumer", label: "Data & Consumer Protection" },
  { id: "financial", label: "Financial & Partnership Layer" },
  { id: "partnerships", label: "Regulatory Requirements & Partnerships" },
  { id: "compliance-summary", label: "Compliance Summary" },
  { id: "special-obligations", label: "Special Obligations" },
  { id: "ongoing", label: "Ongoing Compliance" },
  { id: "contact", label: "Contact" },
];

export function RegulatoryCompliance() {
  const [activeSection, setActiveSection] = useState("executive-summary");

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
          <div className="md:sticky md:top-[120px] flex flex-col gap-2">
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
            <h1 className="text-4xl md:text-[48px] font-bold text-[#130D13] tracking-tight">Regulatory &amp; Compliance Brief</h1>
            <p className="text-[#666666] font-medium">Last updated: December 11, 2026</p>
          </div>

          <div className="flex flex-col gap-16 text-[#666666] leading-[1.6] text-[17px]">

            <section id="executive-summary" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Executive Summary</h2>
              <p>
                This brief sets out the regulatory framework for PITUPI TECHNOLOGIES LTD, a FinTech company operating a WhatsApp-based financial services platform that enables digital asset and fiat on-ramping and off-ramping, bill payments, and related financial technology services for Web3 and crypto users and for members of the public who wish to transact through a familiar and easily navigable messaging platform.
              </p>
              <p>
                Although Pitupi will be leveraging the licence of a partner Mobile Money Operator (MMO) rather than holding a direct financial licence, it remains subject to mandatory registration and compliance as a Designated Non-Financial Business and Profession (DNFBP) with the Special Control Unit Against Money Laundering (SCUML), alongside the Nigeria Data Protection Commission (NDPC), and the Federal Competition and Consumer Protection Commission (FCCPC), and registration with the Securities and Exchange Commission (SEC) as a Digital Assets Exchange (DAX) through its ARIP programme.
              </p>
            </section>

            <section id="corporate" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Corporate &amp; General</h2>
              <ul className="list-disc pl-5 flex flex-col gap-3 mt-1">
                <li>
                  <strong className="text-[#130D13]">CAC Incorporation</strong> — registration with the Corporate Affairs Commission.
                </li>
                <li>
                  <strong className="text-[#130D13]">Minimum Share Capital</strong> — due to Pitupi's operations and prospective DAX registration, it needs to increase its share capital to a statutory minimum share capital of ₦2,000,000,000 (Two Billion Naira) to operate as a DAX.
                </li>
                <li>
                  <strong className="text-[#130D13]">Tax Registrations</strong> — mandatory TIN, VAT, and CIT registration with the Nigeria Revenue Service (NRS); PAYE/Withholding with the relevant State IRS.
                </li>
              </ul>
            </section>

            <section id="data-consumer" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Data &amp; Consumer Protection</h2>
              <ul className="list-disc pl-5 flex flex-col gap-3 mt-1">
                <li>
                  <strong className="text-[#130D13]">NDPA/NDPC Compliance</strong> — as Pitupi will process highly sensitive financial data (including user bank details and merchant settlement information), it qualifies as a Data Controller of Major Importance (DCMI) and must register with the NDPC as an ultra-high-level tier Data Controller and Processor.
                </li>
                <li>
                  <strong className="text-[#130D13]">FCCPC Compliance</strong> — Pitupi must adhere to digital consumer service regulations to ensure its services are fair, non-deceptive, and appropriately registered regarding consumer protection standards.
                </li>
              </ul>
            </section>

            <section id="financial" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Financial &amp; Partnership Layer</h2>
              <ul className="list-disc pl-5 flex flex-col gap-3 mt-1">
                <li>
                  <strong className="text-[#130D13]">SCUML Registration</strong> — registration with SCUML is mandatory. Because Pitupi acts as a payment facilitator through a partner MMO rather than holding a direct CBN licence, it qualifies as a DNFBP under the “Financial services” facilitation category.
                </li>
                <li>
                  <strong className="text-[#130D13]">Partner MMO/PSSP (CBN)</strong> — Pitupi must formally partner with an already licensed Mobile Money Operator (MMO) or Payment Solution Service Provider (PSSP) to process and route funds online.
                </li>
              </ul>
            </section>

            <section id="partnerships" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Regulatory Requirements &amp; Partnerships</h2>
              <ul className="list-disc pl-5 flex flex-col gap-3 mt-1">
                <li>
                  <strong className="text-[#130D13]">Payment Routing &amp; Switching (NIBSS)</strong> — Pitupi will not integrate with NIBSS directly. Its role is to facilitate payments through its partner MMO, which is licensed by the CBN and integrated with NIBSS to execute transactions on behalf of the partner bank.
                </li>
                <li>
                  <strong className="text-[#130D13]">Bank Partnerships (CBN)</strong> — formal agreements with CBN-licensed acquiring banks are required to hold and settle merchant funds securely.
                </li>
                <li>
                  <strong className="text-[#130D13]">AML/CFT (SCUML)</strong> — despite being a facilitator, Pitupi must have its own independent AML/CFT compliance programme, register with SCUML, conduct strict Know Your Customer (KYC) onboarding, and file Suspicious Transaction Reports (STRs) and Cash Transaction Reports (CTRs) as required by law.
                </li>
              </ul>
            </section>

            <section id="compliance-summary" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Compliance Summary</h2>
              <p>The following table summarises the compliance layers:</p>
              <div className="overflow-x-auto mt-1">
                <table className="w-full min-w-[560px] border-collapse text-[15px]">
                  <thead>
                    <tr className="bg-[#F8F5FF] text-left">
                      <th className="border border-[#E9DFED] px-4 py-3 font-semibold text-[#130D13]">Category</th>
                      <th className="border border-[#E9DFED] px-4 py-3 font-semibold text-[#130D13]">Obligation / Licence</th>
                      <th className="border border-[#E9DFED] px-4 py-3 font-semibold text-[#130D13]">Primary Regulator</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-[#E9DFED] px-4 py-3">Corporate</td>
                      <td className="border border-[#E9DFED] px-4 py-3">Incorporation &amp; Tax Registrations</td>
                      <td className="border border-[#E9DFED] px-4 py-3">CAC, NRS, State IRS</td>
                    </tr>
                    <tr>
                      <td className="border border-[#E9DFED] px-4 py-3">Payments</td>
                      <td className="border border-[#E9DFED] px-4 py-3">Partnership with Licensed PSSP</td>
                      <td className="border border-[#E9DFED] px-4 py-3">CBN (via Partner)</td>
                    </tr>
                    <tr>
                      <td className="border border-[#E9DFED] px-4 py-3">SEC Compliance</td>
                      <td className="border border-[#E9DFED] px-4 py-3">ARIP / DAX licence</td>
                      <td className="border border-[#E9DFED] px-4 py-3">SEC</td>
                    </tr>
                    <tr>
                      <td className="border border-[#E9DFED] px-4 py-3">Data Privacy</td>
                      <td className="border border-[#E9DFED] px-4 py-3">DCMI Registration &amp; Compliance</td>
                      <td className="border border-[#E9DFED] px-4 py-3">NDPC</td>
                    </tr>
                    <tr>
                      <td className="border border-[#E9DFED] px-4 py-3">AML/CFT</td>
                      <td className="border border-[#E9DFED] px-4 py-3">SCUML Registration, KYC, STRs</td>
                      <td className="border border-[#E9DFED] px-4 py-3">SCUML</td>
                    </tr>
                    <tr>
                      <td className="border border-[#E9DFED] px-4 py-3">Consumer</td>
                      <td className="border border-[#E9DFED] px-4 py-3">Consumer Protection Policies</td>
                      <td className="border border-[#E9DFED] px-4 py-3">FCCPC</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="special-obligations" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Special / Industry-Specific Obligations</h2>
              <ul className="list-disc pl-5 flex flex-col gap-3 mt-1">
                <li>
                  <strong className="text-[#130D13]">Financial Consumer Protection</strong> — all user interfaces, marketing materials, and communications must be transparent, non-deceptive, and clearly disclose all transaction fees and limits in line with both FCCPC and CBN rules.
                </li>
                <li>
                  <strong className="text-[#130D13]">Data Security</strong> — Pitupi must comply with all Nigeria Data Protection Act (NDPA) 2023 obligations and implement robust cybersecurity to protect the highly sensitive financial and personal data it processes.
                </li>
              </ul>
            </section>

            <section id="ongoing" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Ongoing Compliance Expectations</h2>
              <ul className="list-disc pl-5 flex flex-col gap-3 mt-1">
                <li><strong className="text-[#130D13]">CAC</strong> — filing of annual returns.</li>
                <li><strong className="text-[#130D13]">NRS / State IRS</strong> — regular remittances of CIT, VAT, PAYE, and WHT.</li>
                <li><strong className="text-[#130D13]">NDPC</strong> — annual filing of the data protection compliance audit (via a DPCO).</li>
                <li><strong className="text-[#130D13]">FCCPC</strong> — ongoing adherence to consumer protection rules and handling of complaints.</li>
                <li><strong className="text-[#130D13]">Partner MMO / Banks</strong> — compliance with all covenants in the partnership agreements.</li>
                <li><strong className="text-[#130D13]">SCUML</strong> — filing of mandatory AML reports (e.g. Suspicious Transaction Reports) and maintenance of up-to-date KYC records.</li>
              </ul>
            </section>

            <section id="contact" className="scroll-mt-32 flex flex-col gap-4">
              <h2 className="text-[26px] font-semibold text-[#130D13] mb-1">Contact</h2>
              <p>For questions about this Regulatory &amp; Compliance Brief, please contact us at:</p>
              <div className="text-[15px] text-[#130D13] leading-relaxed flex flex-col gap-1">
                <p><strong>Pitupi Compliance Department</strong></p>
                <p>Email: admin@pitupi.co</p>
                <p>Address: 5, Olufunmilola Okikiolu Street, Off Toyin Street, Ikeja, Lagos, Nigeria</p>
              </div>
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
