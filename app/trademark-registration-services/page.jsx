import Image from "next/image";
import Link from "next/link";
export const revalidate = 86400

export const metadata = {
  title: "Trademark Registration in India",
  description:
    "Apply for trademark registration in India with expert legal support. Online trademark search, filing, objection handling, journal publication and registration certificate by AN Global Services.",

  keywords: [
    "Trademark registration India",
    "Trademark registration services",
    "Online trademark registration",
    "TM registration India",
    "Trademark consultant India",
    "Brand name registration India",
    "Trademark lawyer India",
  ],

  alternates: {
    canonical: "https://www.anglobalservices.com/trademark-registration-services",
  },

  robots: {
    index: true,
    follow: true,
  },

  authors: [{ name: "AN Global Services" }],
  openGraph: {
    title: "Trademark Registration in India | AN Global Services",
    description: "Apply for trademark registration in India with expert legal support. Online trademark search, filing, objection handling, journal publication and registration certificate by AN Global Services.",
    url: "https://www.anglobalservices.com/trademark-registration-services",
    siteName: "AN Global Services",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trademark Registration in India",
    description: "Apply for trademark registration in India with expert legal support. Online trademark search, filing, objection handling, journal publication and registration certificate by AN Global Services.",
  },
};

export default function TrademarkPage() {
  return (
    <main className="w-full">
      <section className="relative w-full h-65 md:h-68">
        <Image
          src="/service/pages-of-services-dash-1.webp"
          alt="Trademark Registration Services"
          fill
          priority
          fetchPriority="high"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0a3d62]/40 flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-4">
            <h1 className="text-white text-center text-3xl md:text-4xl font-extrabold tracking-wide drop-shadow-[0_4px_4px_rgba(0,0,0,0.9)]">
              TRADEMARK REGISTRATION SERVICES
            </h1>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-12">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 xl:gap-14 items-start">
          <div className="w-full max-w-[550px] mx-auto xl:max-w-none xl:col-span-1">
            <div className="relative rounded-xl overflow-hidden shadow-md bg-white">
              <Image
                src="/service/trademark-registration-services-2.webp"
                alt="Trademark Registration Services"
                width={800}
                height={800}
                className="w-full h-auto object-contain"
          loading="eager"
              />
            </div>
          </div>

          <div className="flex flex-col gap-5 xl:col-span-1">
            {/* Trademark Registration Services */}
            <div className="">
              <h2 className="text-lg md:text-xl font-bold text-gray-900 uppercase leading-snug md:leading-normal">
                Trademark Registration Services
              </h2>
              <div className="w-full h-0.5 bg-gray-200 relative mb-4">
                <span className="absolute left-0 top-0 h-0.5 w-98 bg-[#0072b1]" />
              </div>

              <p className="text-gray-600 text-[15px] leading-6 text-justify">
                Trademark Registration is the legal process of protecting a
                brand name, logo, symbol, word, or slogan that identifies your
                business, products, or services. A registered trademark gives
                the owner exclusive rights and helps prevent unauthorized use or
                imitation by others. It also builds brand trust, recognition,
                and long-term business value.
              </p>
            </div>

            {/* Trademark Symbols */}
            <div>
              <h2 className="text-lg md:text-xl font-bold text-gray-900 uppercase leading-snug md:leading-normal">
                Trademark Symbols and Their Significance
              </h2>
              <div className="w-full h-0.5 bg-gray-200 relative mb-6">
                <span className="absolute left-0 top-0 h-0.5 w-125 bg-[#0072b1]" />
              </div>
              <p className="text-gray-600 text-[15px] leading-6 text-justify">
                <strong>™ (Trademark Symbol):</strong>
                This symbol is used for an unregistered trademark. It can be
                used while the trademark application is under process and
                indicates that the brand is claimed by the owner.
              </p>

              <p className="text-gray-600 text-[15px] leading-6 text-justify mt-3">
                <strong>® (Registered Trademark Symbol):</strong>
                This symbol can be used only after the trademark is officially
                registered with the Trademark Registry. It provides legal
                protection and confirms exclusive ownership of the trademark.
              </p>

              <p className="text-gray-600 text-[15px] leading-6 text-justify mt-4">
                Trademark registration also helps protect your brand identity in
                legal disputes and prevents competitors from using similar names
                or logos. It provides nationwide protection, allows you to take
                legal action against infringement, and increases the credibility
                of your business in the market. A registered trademark is a
                valuable intellectual property asset that can be licensed, sold,
                or transferred as your business grows.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-12 pb-12 space-y-6">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-gray-900 uppercase leading-snug md:leading-normal">
            Benefits of Trademark Registration
          </h2>

          <div className="w-full h-0.5 bg-gray-200 relative mb-6">
            <span className="absolute left-0 top-0 h-0.5 w-105 bg-[#0072b1]" />
          </div>

          <p className="text-gray-600 text-[15px] leading-6 text-justify">
            Trademark registration provides legal ownership of your brand name,
            logo, or symbol and protects it from unauthorized use. Once
            registered, it becomes your exclusive intellectual property and
            cannot be used by others.
          </p>

          <p className="text-gray-600 text-[15px] leading-6 text-justify mt-4">
            A registered trademark builds brand trust and credibility among
            customers. It helps consumers easily identify your products or
            services and distinguishes your brand from competitors in the
            market.
          </p>

          <p className="text-gray-600 text-[15px] leading-6 text-justify mt-4">
            Trademark registration gives you the legal right to take action
            against infringement, counterfeiting, or misuse of your brand. It
            offers nationwide protection and strengthens your position in legal
            disputes.
          </p>

          <p className="text-gray-600 text-[15px] leading-6 text-justify mt-4">
            A trademark is also a valuable business asset. It can be licensed,
            franchised, sold, or transferred, helping increase the long-term
            value of your business and supporting future growth and expansion.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 mx-auto px-4 md:px-6 ">
        <div className="max-w-7xl mx-auto px-4 md:px-6 pb-12">
          <h2 className="text-lg md:text-xl font-bold text-gray-900 uppercase leading-snug md:leading-normal max-w-4xl">
            How to Get Trademark Registration in India: Step-by-Step Process
          </h2>

          <div className="w-full h-0.5 bg-gray-200 relative mb-6">
            <span className="absolute left-0 top-0 h-0.5 w-32 md:w-192 bg-[#0072b1]" />
          </div>

          <p className="text-gray-600 text-[15px] leading-6 text-justify mb-6">
            Trademark registration in India follows a defined legal process to
            ensure that the proposed brand name or logo is unique and eligible
            for protection. The process involves examination by the Trademark
            Registry and public review before granting exclusive ownership
            rights.
          </p>

          <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg">
            <table className="w-full border-collapse text-[15px]">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    Step
                  </th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    Stage
                  </th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    Description
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                <tr>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    1
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Trademark Search
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    A preliminary trademark search is conducted to check
                    availability and avoid conflict with existing registered or
                    applied trademarks.
                  </td>
                </tr>

                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    2
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Application Filing
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    The trademark application is filed with the Trademark
                    Registry along with applicant details, class of goods or
                    services, and supporting documents. The ™ symbol can be used
                    after filing.
                  </td>
                </tr>

                <tr>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    3
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Examination by Registry
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    The Trademark Office examines the application and may issue
                    an examination report with objections, if any, which must be
                    replied to within the prescribed time.
                  </td>
                </tr>

                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    4
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Trademark Journal Publication
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    Once accepted, the trademark is published in the Trademark
                    Journal for public inspection to invite opposition, if any.
                  </td>
                </tr>

                <tr>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    5
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Opposition Handling (If Applicable)
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    If an opposition is filed, both parties are given an
                    opportunity to present their case before the Trademark
                    Authority.
                  </td>
                </tr>

                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    6
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Grant of Registration
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    If no opposition is raised or the opposition is resolved in
                    favor of the applicant, the trademark is registered and the
                    Registration Certificate is issued. The ® symbol can then be
                    used.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Note */}
          <div className="mt-5 bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-[14px] leading-6">
              <strong>Note:</strong> The trademark registration process may take
              several months depending on objections or opposition. However,
              legal protection begins from the date of application filing.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12 space-y-6">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-gray-900 uppercase leading-snug md:leading-normal">
            Document Requirements for Trademark Registration
          </h2>

          <div className="w-full h-0.5 bg-gray-200 relative mb-6">
            <span className="absolute left-0 top-0 h-0.5 w-155 bg-[#0072b1]" />
          </div>

          <p className="text-gray-600 text-[15px] leading-6 text-justify">
            Trademark registration requires only a few basic documents. These
            documents help establish ownership of the trademark and verify the
            identity of the applicant. The requirements may vary slightly
            depending on whether the applicant is an individual, partnership, or
            company.
          </p>

          <ol className="mt-6 list-decimal pl-6 space-y-4 text-gray-600 text-[15px] leading-5">
            <li>
              <strong>Trademark Details:</strong>
              Brand name, logo, or slogan proposed for registration along with
              the class of goods or services.
            </li>

            <li>
              <strong>Applicant Identity Proof:</strong>
              PAN card, Aadhaar card, or passport of the individual or
              authorized signatory.
            </li>

            <li>
              <strong>Business Registration Proof:</strong>
              Certificate of Incorporation, Partnership Deed, LLP Agreement, or
              proprietorship proof, as applicable.
            </li>

            <li>
              <strong>Address Proof:</strong>
              Utility bill, bank statement, or other valid address proof of the
              applicant or business.
            </li>

            <li>
              <strong>Logo File (if applicable):</strong>
              Soft copy of the logo in JPEG or PNG format, if the trademark
              includes a logo or device mark.
            </li>

            <li>
              <strong>Authorization Letter:</strong>
              Signed authorization allowing the trademark agent or consultant to
              file and represent the application on behalf of the applicant.
            </li>

            <li>
              <strong>Usage Proof (if already in use):</strong>
              Invoices, website screenshots, brochures, or advertisements
              showing prior use of the trademark, if applicable.
            </li>
          </ol>
        </div>

        {/* Note */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-gray-600 text-[14px] leading-6">
            <strong>Note:</strong> If the trademark is not yet in use, the
            application can be filed on a proposed-to-be-used basis. Additional
            documents may be requested by the Trademark Registry during
            examination, if required.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 mx-auto px-4 md:px-6  pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-lg md:text-xl font-bold text-gray-900 uppercase leading-snug md:leading-normal">
            Timeline for Trademark Registration
          </h2>
          <div className="w-full h-0.5 bg-gray-200 relative mb-6">
            <span className="absolute left-0 top-0 h-0.5 w-110 bg-[#0072b1]" />
          </div>

          <p className="text-gray-600 text-[15px] leading-6 text-justify mb-6">
            Trademark registration follows a structured legal process involving
            examination and public scrutiny by the Trademark Registry. Although
            trademark rights begin from the date of application filing, the
            complete registration process typically takes several months,
            depending on examination objections, oppositions, and administrative
            timelines.
          </p>

          <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg">
            <table className="w-full border-collapse text-[15px]">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    Stage
                  </th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    Estimated Timeline
                  </th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    Description
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                <tr>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Trademark Search & Filing
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    1–2 Working Days
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    A comprehensive trademark search is conducted to assess
                    availability, followed by filing of the application with the
                    Trademark Registry. The ™ symbol may be used after filing.
                  </td>
                </tr>

                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Examination by Trademark Office
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    1–3 Months
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    The application is examined by the Trademark Office, and an
                    examination report may be issued raising objections, if any.
                  </td>
                </tr>

                <tr>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Reply to Examination Objection (If Applicable)
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    1–2 Months
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    A detailed response is submitted to address objections
                    raised by the Trademark Registry within the prescribed time
                    period.
                  </td>
                </tr>

                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Trademark Journal Publication
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    3–4 Months
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    Upon acceptance, the trademark is published in the Trademark
                    Journal for public review and opposition, if any.
                  </td>
                </tr>

                <tr>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Grant of Registration Certificate
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    6–12 Months (Overall)
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    If no opposition is filed, or opposition is resolved in
                    favor of the applicant, the trademark is registered and the
                    Registration Certificate is issued. The ® symbol may then be
                    legally used.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Note */}
          <div className="mt-5 bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-[14px] leading-6">
              <strong>Note:</strong> Actual timelines may vary based on the
              nature of objections, opposition proceedings, and the workload of
              the Trademark Registry. Legal rights and priority, however, are
              secured from the date of application filing.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 mx-auto px-4 md:px-6  pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-lg md:text-xl font-bold text-gray-900 uppercase leading-snug md:leading-normal">
            How AN Global Services Assists with Trademark Registration
          </h2>

          <div className="w-full h-0.5 bg-gray-200 relative mb-6">
            <span className="absolute left-0 top-0 h-0.5 w-180 bg-[#0072b1]" />
          </div>

          <p className="text-gray-600 text-[15px] leading-6 text-justify mb-6">
            AN Global Services provides end-to-end support for trademark
            registration, ensuring a smooth, compliant, and hassle-free
            experience. From initial brand search to final registration, our
            experts handle every step of the process while keeping you informed
            at each stage.
          </p>

          <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg">
            <table className="w-full border-collapse text-[15px]">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    Stage
                  </th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    How AN Global Services Supports You
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                <tr>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Trademark Search & Advisory
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    We conduct a detailed trademark search to check availability
                    and advise on the best strategy to reduce the risk of
                    objections or rejection.
                  </td>
                </tr>

                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Application Filing
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    Our team prepares and files the trademark application
                    accurately with the Trademark Registry, ensuring correct
                    class selection and documentation.
                  </td>
                </tr>

                <tr>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Examination & Objection Handling
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    If objections are raised, we draft and submit professional
                    replies to examination reports within the prescribed
                    timelines.
                  </td>
                </tr>

                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Journal Publication & Opposition Support
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    We monitor trademark journal publication and provide support
                    in case of any opposition proceedings.
                  </td>
                </tr>

                <tr>
                  <td className="border border-gray-200 px-4 py-3 text-gray-900">
                    Registration Certificate
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-600">
                    Continuous follow-up with the Trademark Registry until the
                    Registration Certificate is issued and shared with you.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Benefit Note */}
          <div className="mt-5 bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-[14px] leading-6">
              <strong>Why Choose AN Global Services?</strong> Our structured
              approach, legal expertise, and proactive follow-ups help minimize
              delays, avoid unnecessary objections, and ensure a smooth
              trademark registration process from start to finish.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12 space-y-8">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-gray-900 uppercase leading-snug md:leading-normal">
            Frequently Asked Questions on Trademark Registration
          </h2>

          <div className="w-24 md:w-165 h-0.5 bg-[#0072b1] mb-6" />
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-900 text-[16px]">
              1. What is a trademark?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify mt-2">
              A trademark is a word, name, logo, symbol, or slogan that
              identifies and distinguishes the goods or services of one business
              from others. It represents the brand identity of a business.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 text-[16px]">
              2. Is trademark registration mandatory in India?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify mt-2">
              Trademark registration is not mandatory, but it is highly
              recommended. Registration provides legal ownership, exclusive
              rights, and protection against misuse or infringement.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 text-[16px]">
              3. How long does trademark registration take?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify mt-2">
              The complete trademark registration process generally takes 6 to
              12 months, depending on examination objections or opposition.
              However, legal protection starts from the date of application
              filing.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 text-[16px]">
              4. Can I use the ™ symbol after filing the trademark?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify mt-2">
              Yes, the ™ symbol can be used immediately after filing the
              trademark application. The ® symbol can only be used after the
              trademark is officially registered.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 text-[16px]">
              5. What happens if someone objects to my trademark?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify mt-2">
              If an objection or opposition is raised, a formal reply must be
              submitted with legal justification. If handled properly, the
              trademark can still proceed to registration.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 text-[16px]">
              6. How long is a trademark valid?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify mt-2">
              A registered trademark is valid for 10 years from the date of
              filing and can be renewed indefinitely every 10 years by paying
              the renewal fee.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
