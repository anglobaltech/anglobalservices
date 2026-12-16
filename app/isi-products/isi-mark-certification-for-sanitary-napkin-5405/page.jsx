import Image from "next/image";
import Link from "next/link";

export const revalidate = 86400

export const metadata = {
  title:
    "ISI Certification for Sanitary Napkins (IS 5405)",

  description:
    "Mandatory ISI Certification for Sanitary Napkins under IS 5405. Get BIS license approval with expert support for product testing, factory inspection, in-house lab setup, documentation, and fast-track ISI certification for manufacturers in India.",

  keywords: [
    "ISI Certification for Sanitary Napkins",
    "Sanitary Napkin ISI IS 5405",
    "BIS License for Sanitary Napkins India",
    "ISI Mark Mandatory for Sanitary Napkins",
    "IS 5405 BIS Certification",
    "BIS ISI Certification Scheme I",
    "Sanitary Napkin BIS Testing & Approval",
    "BIS Factory Inspection for Sanitary Napkins",
    "Medical & Hygiene Product ISI Certification",
    "Feminine Hygiene BIS Certification",
    "ISI Mark Consultant for Sanitary Napkins",
    "AN Global Services BIS ISI Certification",
  ],

  openGraph: {
    title:
      "ISI Certification for Sanitary Napkins (IS 5405) | Mandatory BIS Approval",
    description:
      "Apply for mandatory ISI  Certification for Sanitary Napkins as per IS 5405. Complete BIS support for testing, factory audit, documentation, and license approval in India.",
    url:
      "https://www.anglobalservices.com/isi-products/isi-mark-certification-for-sanitary-napkin-5405",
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
      "https://www.anglobalservices.com/isi-products/isi-mark-certification-for-sanitary-napkin-5405",
  },
  twitter: {
    card: "summary_large_image",
    title: "ISI Certification for Sanitary Napkins (IS 5405)",
    description: "Mandatory ISI Certification for Sanitary Napkins under IS 5405. Get BIS license approval with expert support for product testing, factory inspection, in-house lab setup, documentation, and fast-track ISI certification for manufacturers in India.",
  },
};

export default function MedicalProductsISIPage() {
  return (
    <main className="w-full bg-white">
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[480px_1fr] gap-12 items-start">
          {/* LEFT IMAGE */}
          <div className="relative rounded-xl overflow-hidden shadow-lg bg-white border border-gray-200">
            <Image
              src="/isi-products/sanitary-napkins.png"
              alt="BIS ISI Certification for Disposable Sanitary Napkins IS 5405"
              width={420}
              height={320}
              className="w-full h-auto object-cover"
              priority
          fetchPriority="high"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <h1 className="inline-block bg-[#0072b1] text-white text-lg md:text-xl uppercase font-semibold px-6 py-2 rounded-md shadow-md mb-4">
              BIS ISI Certification for Disposable Sanitary Napkins IS 5405
            </h1>

            <p className="text-gray-600 text-[15px] leading-6 text-justify pb-4">
              Indian Standard IS-5405 specifies the quality, safety, and
              performance requirements for disposable sanitary napkins
              manufactured or sold in India. Sanitary napkins are personal
              hygiene products that come in direct and prolonged contact with
              the skin, making material safety, comfort, and absorbency critical
              factors for user health and hygiene.
            </p>

            <p className="text-gray-600 text-[15px] leading-6 text-justify pb-4">
              The standard lays down requirements related to absorbent
              efficiency, leakage protection, pH value, softness, and freedom
              from harmful substances. All raw materials used in disposable
              sanitary napkins must be safe during normal use and must comply
              with the applicable provisions of IS 5405 to ensure skin
              compatibility and user comfort.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12 space-y-8">
        {/* Quality Parameters */}
        <div>
          <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
            IS 5405 Specifies the Quality Parameters of Disposable Sanitary
            Napkins
          </h2>

          <ul className="mt-6 space-y-2 text-[15px] text-gray-700">
            <li>(i) Top sheet for skin comfort and softness</li>
            <li>
              (ii) Absorbent core for efficient fluid absorption and retention
            </li>
            <li>(iii) Leak-proof back sheet and protective barrier</li>
            <li>(iv) Shape, size, and thickness of sanitary napkins</li>
            <li>(v) pH value to ensure skin friendliness</li>
            <li>
              (vi) Absorption capacity, strike-through time, and rewet
              performance
            </li>
            <li>(vii) Adhesive or fastening mechanism for proper placement</li>
            <li>(viii) Limits for bacterial and fungal contamination</li>
          </ul>
        </div>

        {/* Mandate */}
        <div>
          <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
            Mandate for ISI Mark Certification of Disposable Sanitary Napkins
            (IS 5405)
          </h2>

          <p className="mt-5 text-gray-600 text-[15px] leading-6 text-justify">
            The Government of India has made compliance with Indian Standard IS-
            5405 mandatory for disposable sanitary napkins to safeguard public
            health and hygiene. Manufacturers and importers are required to
            obtain ISI Mark Certification before selling sanitary napkins in the
            Indian market. Certification ensures consistent product quality,
            safety, and regulatory compliance as per BIS guidelines.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12">
        <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
          Process Required for BIS ISI Mark Certification for Disposable
          Sanitary Napkins (IS 5405)
        </h2>

        <p className="mt-6 text-gray-600 text-[15px] leading-6 text-justify mb-6">
          To obtain the BIS ISI Mark for disposable sanitary napkins under
          Indian Standard IS-5405, manufacturers must comply with the Product
          Certification Scheme (Scheme I) of BIS. The certification process
          ensures that sanitary napkins meet prescribed quality, hygiene,
          absorbency, and safety requirements before being manufactured or sold
          in the Indian market.
        </p>

        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
          <p className="text-gray-600 text-[15px] leading-6">
            <strong>Estimated Timeline:</strong> The BIS ISI certification
            process for domestic manufacturers generally takes around{" "}
            <strong>30 to 45 days</strong>, depending on factory preparedness,
            inspection scheduling, and laboratory test results.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Step-by-Step Certification Process
          </h3>

          <ol className="list-decimal pl-6 text-[15px] text-gray-600 space-y-3">
            <li>
              <strong>Application Submission:</strong> Submit Form-V through the
              BIS Manak Online portal along with product details, applicable
              Indian Standard (IS 5405), factory layout, manufacturing process,
              and list of machinery.
            </li>

            <li>
              <strong>In-House Testing Facility:</strong> Establish an in-house
              testing laboratory with mandatory equipment required under IS
              5405. All testing instruments must be calibrated and supported by
              valid NABL calibration certificates.
            </li>

            <li>
              <strong>Factory Inspection & Audit:</strong> A BIS officer visits
              the manufacturing unit to verify production processes, hygiene
              controls, testing facilities, and competency of quality control
              personnel.
            </li>

            <li>
              <strong>Sample Drawing & Testing:</strong> Product samples are
              sealed during inspection. One set is tested in the manufacturer’s
              laboratory, while another set is sent to a BIS-recognized
              laboratory for independent testing.
            </li>

            <li>
              <strong>Grant of BIS ISI License:</strong> Upon satisfactory audit and
              conforming test results, BIS grants the Certification Marks
              License (CM/L), authorizing the manufacturer to use the ISI Mark
              on sanitary napkins.
            </li>
          </ol>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12 space-y-8">
        {/* Requirements */}
        <div>
          <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
            Requirements to Obtain BIS ISI License for Disposable Sanitary Napkins
            (IS 5405)
          </h2>

          <ul className="mt-6 list-disc pl-6 text-[15px] text-gray-700 space-y-2">
            <li>
              Compliance of raw materials with the requirements specified under
              Indian Standard IS-5405.
            </li>
            <li>
              Availability of an in-house testing laboratory capable of
              conducting mandatory tests such as absorbency, pH value, leakage
              resistance, and microbiological limits.
            </li>
            <li>
              Appointment of qualified Quality Control personnel to monitor
              production quality and testing activities.
            </li>
            <li>
              Strict adherence to BIS guidelines and the Scheme of Inspection
              and Testing (SIT) applicable to disposable sanitary napkins.
            </li>
          </ul>
        </div>

        {/* Documents */}
        <div>
          <p className="mt-5 text-gray-600 text-[15px] leading-6 text-justify">
            For obtaining BIS ISI certification under Product Certification
            Scheme-I, manufacturers of disposable sanitary napkins are required
            to submit documents broadly classified into the following
            categories:
          </p>

          <ul className="mt-4 list-disc pl-6 text-[15px] text-gray-700 space-y-2">
            <li>
              <strong>Administrative Details:</strong> Company incorporation or
              registration documents, factory address proof, GST registration,
              PAN, and related legal records.
            </li>
            <li>
              <strong>Technical Details:</strong> Product specifications, raw
              material details, manufacturing process flow chart, and test
              parameters as per IS 5405.
            </li>
            <li>
              <strong>Quality Control Personnel Details:</strong> Qualification,
              experience, and appointment records of QC staff.
            </li>
            <li>
              <strong>Commercial Details:</strong> Brand name, trademark
              details, authorization letters, and labeling information.
            </li>
          </ul>
        </div>

        {/* Cost Section */}
        <div>
          <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
            Cost of BIS ISI Certification for Disposable Sanitary Napkins (IS 5405)
          </h2>

          <p className="mt-5 text-gray-600 text-[15px] leading-6 text-justify mb-6">
            Below are indicative government charges involved in obtaining BIS
            ISI certification for disposable sanitary napkins under Product
            Certification Scheme-I. All statutory fees are payable directly to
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
                    Audit Fee
                  </td>
                  <td className="border border-gray-200 px-4 py-2">₹7,000</td>
                  <td className="border border-gray-200 px-4 py-2">
                    Payable to BIS
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-200 px-4 py-2">3</td>
                  <td className="border border-gray-200 px-4 py-2">
                    Sample Testing Fee
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    As applicable
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    Depends on lab
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-4 py-2">4</td>
                  <td className="border border-gray-200 px-4 py-2">
                    Marking Fee
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    As per actual
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    As per IS 5405
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-5 bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-[14px] leading-6">
              <strong>Important Note:</strong> Product testing is the most
              critical stage of BIS ISI certification for sanitary napkins.
              Manufacturers must invest in adequate in-house testing facilities.
              In some cases, a pre-inspection visit may be conducted to assess
              factory readiness and compliance with BIS requirements.
            </p>
          </div>
        </div>
      </section>
      
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-12">
        {/* Heading */}
        <h2 className="bg-[#0072b1] text-white text-lg md:text-xl font-semibold px-6 py-2 rounded-md shadow-md">
          Benefits of Getting ISI Mark Certification for Disposable Sanitary
          Napkins
        </h2>

        {/* Intro */}
        <p className="mt-6 text-gray-600 text-[15px] leading-6 text-justify mb-8">
          Obtaining the ISI Mark for disposable sanitary napkins under Indian
          Standard IS 5405 provides manufacturers with essential legal approval,
          improved market credibility, and enhanced consumer trust. ISI
          certification confirms that sanitary napkins comply with prescribed
          quality, hygiene, and safety standards required for sale in the Indian
          market.
        </p>

        {/* Benefits List */}
        <div className="space-y-3">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              1. Mandatory Legal Compliance
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              Disposable sanitary napkins are a regulated product in India, and
              ISI Mark certification is mandatory for lawful manufacturing and
              sale. Certified manufacturers can operate without legal risk,
              while non-compliant products may face penalties, fines, or market
              seizure.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              2. Wider Market Acceptance
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              ISI-certified sanitary napkins are preferred by retailers,
              pharmacies, hospitals, government procurement agencies, and online
              marketplaces. Certification helps manufacturers access organized
              retail and expand their distribution network across India.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              3. Consumer Safety and Hygiene Assurance
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              The ISI Mark assures consumers that sanitary napkins meet
              stringent hygiene, absorbency, pH, and microbiological
              requirements. This builds confidence among users by ensuring
              safety during prolonged skin contact and regular use.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              4. Improved Brand Credibility and Trust
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              ISI certification enhances brand reputation by demonstrating a
              commitment to quality and compliance with Indian Standards.
              Positive user experience and trust contribute to strong brand
              recall and long-term customer loyalty.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-1">
              5. Competitive Advantage in the Indian Market
            </h3>
            <p className="text-gray-600 text-[15px] leading-6 text-justify">
              ISI-marked sanitary napkins gain a competitive edge over
              uncertified products. Certification helps manufacturers
              differentiate their offerings, justify pricing, and position their
              products as reliable, safe, and standard-compliant.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
