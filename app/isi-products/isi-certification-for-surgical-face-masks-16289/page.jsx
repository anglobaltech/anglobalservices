import Image from "next/image";
import Link from "next/link";

export const revalidate = 86400;

export const metadata = {
  title:
    "ISI Certification for Surgical Face Masks IS 16289",

  description:
    "Get ISI Certification for Surgical Face Masks as per IS 16289:2014. Expert BIS support for documentation, product testing, factory inspection, and ISI license approval for Indian and foreign manufacturers.",

  keywords: [
    "ISI Certification for Surgical Face Masks",
    "BIS Certification for Surgical Masks IS 16289",
    "ISI Mark for Surgical Face Masks India",
    "Surgical Face Masks ISI Certification",
    "BIS License for Surgical Masks",
    "IS 16289:2014 Surgical Mask Certification",
    "BIS ISI Mark for Medical Face Masks",
    "Surgical Masks BIS Testing IS 16289",
    "ISI Certification Scheme I Surgical Masks",
    "BIS Factory Inspection for Surgical Masks",
    "Medical Face Masks BIS Certification",
    "ISI Mark Consultant for Surgical Masks",
    "AN Global Services BIS ISI Certification",
  ],

  openGraph: {
    title: "ISI Mark Certification for Surgical Face Masks (IS 16289:2014)",
    description:
      "Apply for ISI Mark Certification for Surgical Face Masks under IS 16289:2014. Complete BIS assistance for testing, documentation, factory inspection, and license approval.",
    url: "https://www.anglobalservices.com/isi-products/isi-certification-for-surgical-face-masks-16289",
    siteName: "AN Global Services",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical:
      "https://www.anglobalservices.com/isi-products/isi-certification-for-surgical-face-masks-16289",
  },
  twitter: {
    card: "summary_large_image",
    title: "ISI Certification for Surgical Face Masks IS 16289",
    description: "Get ISI Certification for Surgical Face Masks as per IS 16289:2014. Expert BIS support for documentation, product testing, factory inspection, and ISI license approval for Indian and foreign manufacturers.",
  },
};

export default function SurgicalFaceMask() {
  return (
    <main className="w-full bg-white">
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[480px_1fr] gap-12 items-start">
          {/* Image */}
          <div className="relative rounded-xl overflow-hidden shadow-lg bg-white border border-gray-200">
            <Image
              src="/isi-products/bis-isi-certification-surgical-face-masks.png"
              alt="BIS ISI Certification for Surgical Face Masks IS 16289"
              width={420}
              height={320}
              className="w-full h-auto object-cover"
              priority
          fetchPriority="high"
            />
          </div>

          {/* Content */}
          <div>
            <h1 className="inline-block bg-[#0072b1] text-white text-lg md:text-xl uppercase font-semibold px-6 py-2 rounded-md shadow-md mb-4">
              BIS ISI Certification for Surgical Face Masks – IS 16289
            </h1>

            <p className="text-gray-600 text-[15px] leading-6 text-justify pb-4">
              Surgical face masks play a critical role in protecting patients
              and healthcare professionals from the transmission of infections,
              microorganisms, and body fluids. In India, BIS ISI certification
              is apply for surgical face masks to ensure consistent quality,
              safety, and performance in medical and healthcare environments.
            </p>

            <p className="text-gray-600 text-[15px] leading-6 text-justify pb-4">
              BIS ISI certification for Surgical Face Masks is governed by Indian
              Standard IS 16289:2014. This standard specifies requirements
              related to design, construction, filtration efficiency,
              breathability, resistance to fluids, and microbial cleanliness of
              surgical masks.
            </p>

            <p className="text-gray-600 text-[15px] leading-6 text-justify pb-4">
              <Link
                href="/bis-isi-mark-certification"
                className="text-[#0072b1] font-medium hover:underline"
              >
                BIS ISI Mark certification
              </Link>{" "}
              under IS 16289 allows manufacturers to legally manufacture and
              sell surgical face masks in India and builds trust among
              hospitals, healthcare institutions, and regulatory authorities.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12 space-y-8">
        {/* Key Requirements */}
        <div>
          <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
            IS 16289:2014 – Key Quality & Performance Requirements for Surgical
            Face Masks
          </h2>

          <ul className="mt-6 space-y-2 text-[15px] text-gray-700">
            <li>
              (i) Design and construction suitable for medical and surgical use
            </li>
            <li>(ii) Adequate bacterial and particle filtration efficiency</li>
            <li>(iii) Breathability to ensure comfort during prolonged use</li>
            <li>
              (iv) Resistance to penetration by synthetic blood and fluids
            </li>
            <li>(v) Microbial cleanliness within prescribed limits</li>
            <li>(vi) Proper ear loops or ties and secure facial fit</li>
            <li>(vii) Non-toxic materials with no adverse skin reaction</li>
            <li>
              (viii) marking, labeling, batch identification, and ISI
              Mark
            </li>
          </ul>
        </div>

        {/* Overview */}
        <div>
          <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
            Overview of ISI Mark Certification for Surgical Face Masks (IS
            16289)
          </h2>

          <p className="mt-5 text-gray-600 text-[15px] leading-6 text-justify">
            IS 16289:2014 is the Indian Standard that specifies performance and
            safety requirements for surgical face masks intended for use in
            hospitals, clinics, laboratories, and healthcare facilities. The
            standard ensures that masks provide effective protection against
            fluids, particles, and microorganisms.
          </p>

          <p className="mt-4 text-gray-600 text-[15px] leading-6 text-justify">
            The standard covers requirements related to filtration efficiency,
            breathability, resistance to synthetic blood penetration, microbial
            cleanliness, and overall construction quality to ensure user safety
            and comfort.
          </p>

          <p className="mt-4 text-gray-600 text-[15px] leading-6 text-justify">
            BIS grants ISI Mark certification for surgical face masks only after
            successful factory inspection, evaluation of quality control
            systems, and testing of samples in BIS-recognized laboratories.
            Certified masks are authorized to carry the ISI Mark, confirming
            compliance with Indian Standards and suitability for medical use.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12">
        <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
          Process Required for BIS ISI Mark Certification for Surgical Face
          Masks (IS 16289:2014)
        </h2>

        <p className="mt-6 text-gray-600 text-[15px] leading-6 text-justify mb-6">
          To obtain the BIS ISI Mark for Surgical Face Masks under Indian
          Standard IS 16289:2014, manufacturers must comply with the BIS Product
          Certification Scheme (Scheme-I). This certification ensures that
          surgical masks meet mandatory requirements related to filtration
          efficiency, breathability, resistance to synthetic blood, and
          microbial cleanliness before being manufactured or sold in the Indian
          market.
        </p>

        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
          <p className="text-gray-600 text-[15px] leading-6">
            <strong>Estimated Timeline:</strong> The BIS ISI certification
            process for surgical face masks generally takes around{" "}
            <strong>30–45 days for Indian manufacturers</strong> and up to{" "}
            <strong>5–6 months for foreign manufacturers</strong>, depending on
            factory preparedness, inspection scheduling, and laboratory testing.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Step-by-Step Certification Process
          </h3>

          <ol className="list-decimal pl-6 text-[15px] text-gray-600 space-y-3">
            <li>
              <strong>Product Testing:</strong> The product must be tested in
              BIS-approved laboratories as per the applicable Indian Standard IS
              16289:2014.
            </li>

            <li>
              <strong>Application Submission:</strong> The manufacturer submits
              the BIS application through the Manak Online portal with product
              details, applicable standard (IS 16289:2014), factory address,
              manufacturing process information, and quality control details.
            </li>

            <li>
              <strong>Factory Inspection:</strong> BIS officials conduct a
              factory inspection to evaluate manufacturing facilities, quality
              control systems, production process, and testing infrastructure.
            </li>

            <li>
              <strong>Sample Seal:</strong> Product samples are collected during
              inspection and tested at BIS-recognized laboratories according to
              the requirements of IS 16289:2014.
            </li>

            <li>
              <strong>Grant of BIS ISI License:</strong> After successful inspection
              and satisfactory test results, BIS grants the Certification Marks
              License (CM/L), allowing the manufacturer to use the ISI Mark on
              surgical face masks.
            </li>
          </ol>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12 space-y-8">
        {/* Requirements Section */}
        <div>
          <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
            Requirements to Obtain BIS ISI License for Surgical Face Masks (IS
            16289)
          </h2>

          <ul className="mt-6 list-disc pl-6 text-[15px] text-gray-700 space-y-2">
            <li>
              Compliance of surgical masks with design, performance, and safety
              requirements specified under IS 16289:2014.
            </li>
            <li>
              Use of non-toxic, skin-safe materials with adequate filtration
              layers.
            </li>
            <li>
              Availability of testing facilities for BFE, differential pressure,
              synthetic blood penetration, microbial cleanliness, and visual
              checks.
            </li>
            <li>
              Appointment of qualified quality control personnel to ensure
              consistent production conformity.
            </li>
            <li>
              Strict adherence to the Scheme of Inspection and Testing (SIT) and
              BIS ISI certification guidelines applicable to medical face masks.
            </li>
          </ul>
        </div>

        <div>
          <p className="mt-5 text-gray-600 text-[15px] leading-6 text-justify">
            To obtain BIS ISI certification for Surgical Face Masks under
            Product Certification Scheme-I, manufacturers are required to submit
            documents broadly classified into the following categories:
          </p>

          <ul className="mt-4 list-disc pl-6 text-[15px] text-gray-700 space-y-2">
            <li>
              <strong>Administrative Details:</strong> Business registration
              documents, factory address proof, GST registration, and statutory
              approvals.
            </li>
            <li>
              <strong>Technical Details:</strong> Product specifications, mask
              type, layer construction, filtration media details, and compliance
              declaration as per IS 16289:2014.
            </li>
            <li>
              <strong>Quality Control Personnel Details:</strong>{" "}
              Qualifications, experience, and responsibilities of personnel
              managing quality assurance and testing.
            </li>
            <li>
              <strong>Commercial Details:</strong> Brand name, trademark
              ownership (if applicable), and authorization documents.
            </li>
          </ul>
        </div>

        {/* Cost Section */}
        <div>
          <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
            Cost of BIS ISI Certification for Surgical Face Masks (IS 16289)
          </h2>

          <p className="mt-5 text-gray-600 text-[15px] leading-6 text-justify mb-6">
            The following are indicative statutory charges involved in obtaining
            BIS ISI certification for Surgical Face Masks under Product
            Certification Scheme-I. All government fees are payable directly to
            the Bureau of Indian Standards (BIS).
          </p>

          <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg">
            <table className="w-full border-collapse text-[15px]">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border border-gray-200 px-4 py-2 text-left">
                    S. No.
                  </th>
                  <th className="border border-gray-200 px-4 py-2 text-left">
                    Particular
                  </th>
                  <th className="border border-gray-200 px-4 py-2 text-left">
                    Amount (INR)
                  </th>
                  <th className="border border-gray-200 px-4 py-2 text-left">
                    Remarks
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="border border-gray-200 px-4 py-2">1</td>
                  <td className="border border-gray-200 px-4 py-2">
                    Application Fee
                  </td>
                  <td className="border border-gray-200 px-4 py-2">₹1,000</td>
                  <td className="border border-gray-200 px-4 py-2">
                    Payable to BIS
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-2">2</td>
                  <td className="border border-gray-200 px-4 py-2">
                    Inspection / Audit Fee
                  </td>
                  <td className="border border-gray-200 px-4 py-2">₹7,000</td>
                  <td className="border border-gray-200 px-4 py-2">
                    Payable to BIS
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-200 px-4 py-2">3</td>
                  <td className="border border-gray-200 px-4 py-2">
                    Product Testing Fee
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    As applicable
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    Depends on mask type & laboratory
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-2">4</td>
                  <td className="border border-gray-200 px-4 py-2">
                    Marking Fee
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    As per BIS norms
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    Based on annual production
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-5 bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-[14px] leading-6">
              <strong>Important Note:</strong> Product testing as per IS
              16289:2014 is a critical stage in the BIS ISI certification
              process. BIS may conduct a factory pre-assessment to evaluate
              readiness prior to inspection. Charges mentioned above are
              indicative and may vary depending on mask type and testing scope.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12">
        {/* Heading */}
        <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
          Benefits of Getting ISI Mark Certification for Surgical Face Masks (IS
          16289:2014)
        </h2>

        {/* Intro */}
        <p className="mt-6 text-gray-600 text-[15px] leading-6 text-justify mb-8">
          Obtaining the ISI Mark for Surgical Face Masks under Indian Standard
          IS 16289:2014 provides essential regulatory, commercial, and quality
          advantages. ISI certification confirms that surgical masks meet
          prescribed Indian requirements for filtration efficiency,
          breathability, fluid resistance, and microbial cleanliness, making
          them legally approved for manufacture and sale in India.
        </p>

        {/* Benefits List */}
        <div className="space-y-3">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              1. Legal Compliance
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Surgical face masks are regulated medical products in India. ISI
              Mark certification under IS 16289:2014 is required for lawful
              manufacturing, sale, or distribution in the Indian market.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              2. Acceptance in Hospitals & Healthcare Institutions
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              ISI-certified surgical masks are widely accepted by hospitals,
              clinics, laboratories, and healthcare facilities. Certification
              simplifies procurement approvals and compliance audits.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              3. Assured Safety, Performance & Protection
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Certified masks are tested for bacterial filtration efficiency,
              breathability, resistance to synthetic blood penetration, and
              microbial cleanliness, ensuring reliable protection for medical
              use.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              4. Enhanced Brand Credibility & Market Trust
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              The ISI Mark builds confidence among healthcare professionals,
              procurement authorities, and end users. Certified surgical masks
              are recognized as compliant with national quality and safety
              standards.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              5. Competitive Advantage & Business Growth
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              ISI-certified surgical face masks gain preference in government
              tenders, hospital supply contracts, and institutional procurement,
              enabling manufacturers to expand market reach and credibility.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12">
        {/* Heading */}
        <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
          Frequently Asked Questions (FAQs) – BIS ISI Certification for Surgical
          Face Masks (IS 16289:2014)
        </h2>

        <div className="mt-8 space-y-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              1. Is BIS ISI certification required for surgical face masks?
            </h3>

            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Surgical face masks are covered under Indian Standard IS
              16289:2014. Manufacturers may obtain BIS ISI Mark certification to
              demonstrate compliance with Indian quality and safety standards
              for surgical masks.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              2. Which Indian Standard governs surgical face masks?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Surgical face masks are governed by Indian Standard IS 16289:2014,
              which specifies design, performance, and testing requirements.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              3. What are the key performance requirements under IS 16289?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Key requirements include bacterial filtration efficiency (BFE),
              breathability, resistance to synthetic blood penetration,
              microbial cleanliness, and proper construction quality.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              4. What tests are conducted on surgical face masks under IS 16289?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Testing includes bacterial filtration efficiency, differential
              pressure (breathability), synthetic blood penetration resistance,
              microbial cleanliness, and visual inspection.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              5. What are the consequences of supplying non-ISI certified
              surgical face masks?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Supplying non-ISI certified surgical face masks may result in
              penalties, product seizure, rejection in hospital procurement, and
              legal action under the Bureau of Indian Standards Act, 2016.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
