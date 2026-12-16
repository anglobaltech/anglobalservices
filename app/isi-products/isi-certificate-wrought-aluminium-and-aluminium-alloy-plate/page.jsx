import Image from "next/image";
import Link from "next/link";

export const revalidate = 86400;

export const metadata = {
  title:
    "BIS ISI Certification for Wrought Aluminium and Aluminium Alloy Plates (IS 736:1986)",

  description:
    "Get BIS ISI Certification for Wrought Aluminium and Aluminium Alloy Plates as per IS 736:1986. Complete assistance for BIS documentation, product testing, factory inspection, and ISI license approval for aluminium plate manufacturers in India.",

  keywords: [
    "ISI Certification for Aluminium Plates",
    "BIS ISI Certification IS 736",
    "Wrought Aluminium Plates ISI Certification India",
    "ISI Mark for Aluminium Alloy Plates",
    "BIS License for Aluminium Plate Manufacturers",
    "IS 736 Aluminium Plates Certification",
    "BIS ISI Mark for Aluminium Plates",
    "Aluminium Plate BIS Certification India",
    "ISI Certification Scheme I",
    "BIS Factory Inspection for Aluminium Plates",
    "Aluminium Plates BIS Testing India",
    "ISI Mark Consultant for Aluminium Plates",
    "BIS Certification for Aluminium Sheets Plates",
    "AN Global Services BIS ISI Certification",
  ],

  openGraph: {
    title: "ISI Mark Certification for Aluminium Plates (IS 736:1986)",

    description:
      "Apply for BIS ISI Mark Certification for Wrought Aluminium and Aluminium Alloy Plates under IS 736:1986. Get complete BIS support including documentation, testing, inspection, and license approval.",

    url: "https://www.anglobalservices.com/isi-products/isi-certificate-wrought-aluminium-and-aluminium-alloy-plate",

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
      "https://www.anglobalservices.com/isi-products/isi-certificate-wrought-aluminium-and-aluminium-alloy-plate",
  },
  twitter: {
    card: "summary_large_image",
    title: "BIS ISI Certification for Wrought Aluminium and Aluminium Alloy Plates (IS 736:1986)",
    description: "Get BIS ISI Certification for Wrought Aluminium and Aluminium Alloy Plates as per IS 736:1986. Complete assistance for BIS documentation, product testing, factory inspection, and ISI license approval for aluminium plate manufacturers in India.",
  },
};
export default function AluminiumAlloyPlate() {
  return (
    <main className="w-full bg-white">
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[480px_1fr] gap-12 items-start">
          <div className="relative rounded-xl overflow-hidden shadow-lg bg-white border border-gray-200">
            <Image
              src="/isi-products/isi-certificate-aluminium-alloy-plates.webp"
              alt="BIS ISI Certification for Wrought Aluminium Plates IS 736"
              width={420}
              height={320}
              className="w-full h-auto object-cover"
              priority
          fetchPriority="high"
            />
          </div>

          <div>
            <h1 className="inline-block bg-[#0072b1] text-white text-lg md:text-xl uppercase font-semibold px-6 py-2 rounded-md shadow-md mb-4">
              BIS ISI Certification for Wrought Aluminium and Aluminium Alloy
              Plates IS 736:1986
            </h1>

            <p className="text-gray-600 text-[15px] leading-6 text-justify pb-4">
              Wrought aluminium and aluminium alloy plates are flat, rectangular
              products widely used in general engineering applications. These
              plates are manufactured through mechanical processes such as hot
              rolling and cold rolling to achieve the required thickness,
              dimensions, and mechanical properties.
            </p>

            <p className="text-gray-600 text-[15px] leading-6 text-justify pb-4">
              Indian Standard IS 736:1986 specifies the requirements for wrought
              aluminium and aluminium alloy plates intended for general
              engineering purposes. The standard defines chemical composition,
              mechanical properties, dimensions, tolerances, and quality
              parameters to ensure reliable performance in industrial
              applications.
            </p>

            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              <Link
                href="/bis-isi-mark-certification"
                className="text-[#0072b1] font-medium hover:underline"
              >
                BIS ISI certification
              </Link>{" "}
              under IS 736:1986 is required for these products. Manufacturers
              must obtain a BIS ISI license to use the ISI mark before
              manufacturing, importing, or selling them in the Indian market.
              This certification ensures compliance with prescribed quality and
              performance standards.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12 space-y-8">
        <div>
          <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
            IS 736:1986 – Key Technical Requirements for Wrought Aluminium
            Plates
          </h2>

          <ul className="mt-6 space-y-2 text-[15px] text-gray-700">
            <li>(i) Chemical composition requirements of aluminium alloys</li>
            <li>(ii) Mechanical properties including tensile strength</li>
            <li>(iii) Dimensional accuracy and thickness tolerances</li>
            <li>(iv) Freedom from surface and internal defects</li>
            <li>
              (v) Manufacturing processes such as hot rolling and cold rolling
            </li>
            <li>(vi) Marking, identification, and traceability requirements</li>
            <li>(vii) Inspection and testing procedures as per the standard</li>
          </ul>
        </div>

        <div>
          <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
            Overview of ISI Mark Certification for Wrought Aluminium Plates
          </h2>

          <p className="mt-5 text-gray-600 text-[15px] leading-6 text-justify">
            IS 736:1986 applies to wrought aluminium and aluminium alloy plates
            used in general engineering applications such as fabrication,
            structural components, transportation, and machinery manufacturing.
          </p>

          <p className="mt-4 text-gray-600 text-[15px] leading-6 text-justify">
            The standard ensures that plates meet specified requirements for
            composition, strength, dimensions, and surface quality. It also
            defines acceptable manufacturing practices and inspection procedures
            to maintain product consistency.
          </p>

          <p className="mt-4 text-gray-600 text-[15px] leading-6 text-justify">
            BIS ISI certification under the Product Certification Scheme (Scheme
            I) confirms compliance with IS 736:1986. Manufacturers must
            establish proper manufacturing infrastructure, testing capability,
            and quality control systems before obtaining the license.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12">
        <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
          Process Required for BIS ISI Mark Certification for Wrought Aluminium
          Plates (IS 736:1986)
        </h2>

        <p className="mt-6 text-gray-600 text-[15px] leading-6 text-justify mb-6">
          To obtain BIS ISI Mark Certification under IS 736:1986, manufacturers
          must follow the BIS Product Certification Scheme (Scheme I). The
          process ensures that the products comply with all specified
          requirements before being marketed in India.
        </p>

        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
          <p className="text-gray-600 text-[15px] leading-6">
            <strong>Estimated Timeline:</strong> The BIS certification process
            generally takes around <strong>30 to 45 days</strong> depending on
            inspection and testing timelines.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Step-by-Step Certification Process
          </h3>

          <ol className="list-decimal pl-6 text-[15px] text-gray-600 space-y-3">
            <li>
              <strong>Application Submission:</strong> Submit application on BIS
              Manak Online portal with product details and IS 736:1986 standard.
            </li>

            <li>
              <strong>Product Testing Preparation:</strong> Ensure testing
              facilities for chemical composition, tensile properties, and
              dimensional checks.
            </li>

            <li>
              <strong>Factory Inspection:</strong> BIS officials inspect
              manufacturing unit, production process, and quality control
              system.
            </li>

            <li>
              <strong>Sample Testing:</strong> Samples are tested in
              BIS-recognized laboratories as per IS 736:1986.
            </li>

            <li>
              <strong>Grant of BIS ISI License:</strong> After successful
              compliance, BIS grants CM/L license to use ISI mark.
            </li>
          </ol>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12 space-y-8">
        {/* Requirements Section */}
        <div>
          <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
            Requirements to Obtain BIS ISI License for Wrought Aluminium and
            Aluminium Alloy Plates (IS 736:1986)
          </h2>

          <ul className="mt-6 list-disc pl-6 text-[15px] text-gray-700 space-y-2">
            <li>
              Compliance of aluminium plates with chemical composition,
              mechanical properties, and dimensional requirements as specified
              under IS 736:1986.
            </li>

            <li>
              Availability of testing facilities for chemical analysis, tensile
              testing, and dimensional verification of plates.
            </li>

            <li>
              Appointment of qualified quality control personnel responsible for
              monitoring production processes and ensuring compliance with BIS
              standards.
            </li>

            <li>
              Implementation of the Scheme of Inspection and Testing (SIT)
              prescribed by BIS for consistent product quality and conformity.
            </li>
          </ul>
        </div>

        <div>
          <p className="mt-5 text-gray-600 text-[15px] leading-6 text-justify">
            To obtain BIS ISI Mark Certification for wrought aluminium and
            aluminium alloy plates under Product Certification Scheme-I,
            manufacturers must submit documents categorized as follows:
          </p>

          <ul className="mt-4 list-disc pl-6 text-[15px] text-gray-700 space-y-2">
            <li>
              <strong>Administrative Details:</strong> Business registration
              documents, factory address proof, GST registration, and other
              statutory approvals.
            </li>

            <li>
              <strong>Technical Details:</strong> Product specifications, alloy
              grades, plate dimensions, manufacturing processes (hot
              rolling/cold rolling), and testing parameters as per IS 736:1986.
            </li>

            <li>
              <strong>Quality Control Personnel Details:</strong> Qualification
              and experience of personnel responsible for inspection and
              testing.
            </li>

            <li>
              <strong>Commercial Details:</strong> Brand name, trademark details
              (if applicable), and authorization documents.
            </li>
          </ul>
        </div>

        {/* Cost Section */}
        <div>
          <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
            Cost of BIS ISI Certification for Wrought Aluminium and Aluminium
            Alloy Plates (IS 736:1986)
          </h2>

          <p className="mt-5 text-gray-600 text-[15px] leading-6 text-justify mb-6">
            The following are indicative government charges involved in
            obtaining BIS ISI Certification under Product Certification
            Scheme-I. These fees are payable to BIS.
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

                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-2">3</td>
                  <td className="border border-gray-200 px-4 py-2">
                    Product Testing Fee
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    As applicable
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    Depends on product type and laboratory testing
                  </td>
                </tr>

                <tr>
                  <td className="border border-gray-200 px-4 py-2">4</td>
                  <td className="border border-gray-200 px-4 py-2">
                    Marking Fee
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    As per actual
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    As per BIS fee structure
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-5 bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-[14px] leading-6">
              <strong>Important Note:</strong> Product testing as per IS
              736:1986 is required before grant of license. BIS evaluates
              manufacturing capability, testing facilities, and quality control
              systems during certification. Fees are indicative and subject to
              change as per BIS guidelines.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12">
        <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
          Benefits of Getting ISI Mark Certification for Wrought Aluminium
          Plates (IS 736:1986)
        </h2>

        <p className="mt-6 text-gray-600 text-[15px] leading-6 text-justify mb-8">
          ISI certification for aluminium plates ensures compliance with Indian
          standards and provides multiple advantages to manufacturers and users.
        </p>

        <div className="space-y-3">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              1. Assured Product Quality
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Certification ensures compliance with chemical composition,
              mechanical properties, and dimensional accuracy as per IS
              736:1986.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              2. Mandatory Market Compliance
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              BIS ISI certification is required for products covered under IS
              736:1986 before they can be marketed in India.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              3. Improved Market Acceptance
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              ISI-marked aluminium plates are widely accepted in engineering,
              fabrication, and industrial applications.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              4. Enhanced Brand Credibility
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              The ISI mark enhances trust among customers and regulatory
              authorities.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              5. Competitive Advantage
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Certified manufacturers gain preference in industrial supply
              chains and government procurement.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-16">
        <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
          Frequently Asked Questions (FAQs) – BIS ISI Certification for
          Aluminium Plates (IS 736:1986)
        </h2>

        <div className="mt-8 space-y-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              1. Which standard applies to aluminium plates?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Aluminium plates for general engineering purposes are covered
              under IS 736:1986.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              2. Is BIS ISI certification required for aluminium plates?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Yes, BIS ISI certification is required for products covered under
              IS 736:1986.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              3. What tests are conducted under IS 736?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Tests include chemical composition, tensile testing, dimensional
              checks, and inspection for surface defects.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              4. What is the validity of BIS ISI license?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              The BIS ISI license is granted for one year and can be
              renewed.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              5. How long does certification take?
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              The certification process typically takes 30 to 45 days.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
