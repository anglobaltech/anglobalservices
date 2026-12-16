import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import MoistureMeterBreadcrumbs from "@/components/MoistureMeterBreadcrumbs";

export const metadata = {
  title: "Soil Moisture Meter Manufacturer & Supplier | Digital Soil Probe SM-200",
  description:
    "Leading manufacturer, supplier & exporter of high-precision Digital Soil Moisture Meters (Model SM-200) in India. Features stainless steel T-bar insertion probe with conical tip, dual moisture & soil temperature sensors, automatic temperature compensation (ATC), 0.0%–50.0% VWC range, ±1.0% accuracy, 0.1% resolution, and digital LCD. Essential for precision irrigation, agronomy research, greenhouse horticulture & soil compaction testing. Certified by AN Global Services.",
  keywords: [
    "Soil Moisture Meter",
    "Soil Meter",
    "Soil Moisture",
    "Soil Moisture Probe",
    "Soil Moisture Tester",
    "Digital Soil Moisture Meter",
    "Soil Moisture and Temperature Meter",
    "Soil Water Content Meter",
    "Agricultural Soil Moisture Meter",
    "Deep Root Soil Moisture Meter",
    "Digital Soil Moisture Tester",
    "SM-200 Soil Moisture Meter",
    "Mitti Nami Meter",
    "Nami Meter for Soil",
    "Moisture Meter for Soil",
    "Moisture Tester for Soil",
    "Soil Moisture Sensor",
    "Ground Moisture Meter",
    "Soil Moisture Meter Price",
    "Soil Moisture Meter Manufacturer India",
    "Soil Moisture Meter Supplier",
    "Buy Soil Moisture Meter",
    "Irrigation Soil Moisture Sensor",
    "AN Global Services laboratory equipment"
  ],
  alternates: {
    canonical: "https://www.anglobalservices.com/soil-moisture-meter",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Digital Soil Moisture Meter & Temperature Probe SM-200 | AN Global Services",
    description:
      "Heavy-duty stainless steel T-bar digital soil moisture and temperature meter for precision agriculture, agronomy, irrigation scheduling, and soil compaction.",
    url: "https://www.anglobalservices.com/soil-moisture-meter",
    siteName: "AN Global Services",
    images: [
      {
        url: "https://www.anglobalservices.com/equipment/moisture-meter/soil-moisture-meter.webp",
        width: 1024,
        height: 1536,
        alt: "Digital T-Bar Soil Moisture Meter Model SM-200 with Temperature Sensor and LCD Screen",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Soil Moisture Meter Manufacturer & Supplier | Digital Soil Probe SM-200",
    description: "Leading manufacturer, supplier & exporter of high-precision Digital Soil Moisture Meters (Model SM-200) in India. Features stainless steel T-bar insertion probe with conical tip, dual moisture & soil temperature sensors, automatic temperature compensation (ATC), 0.0%\u201350.0% VWC range, \u00b11.0% accuracy, 0.1% resolution, and digital LCD. Essential for precision irrigation, agronomy research, greenhouse horticulture & soil compaction testing. Certified by AN Global Services.",
  },
};

export default function SoilMoistureMeterPage() {
  return (
    <main className="w-full bg-gray-50 min-h-screen">
      {/* Schema Markup for Top-Notch SEO Ranking */}
      <script id="soil-moisture-meter-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: `
        {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Product",
              "@id": "https://www.anglobalservices.com/soil-moisture-meter#product",
              "name": "Soil Moisture Meter (Model SM-200) - Digital Soil Moisture & Temperature Probe",
              "alternateName": [
                "Soil Moisture Meter",
                "Soil Meter",
                "Soil Moisture",
                "Soil Tester",
                "Soil Probe",
                "Digital Soil Moisture Meter",
                "Soil Moisture and Temperature Meter",
                "Soil Water Content Meter",
                "Agricultural Soil Moisture Meter",
                "Mitti Nami Meter",
                "Moisture Meter for Soil",
                "Soil Moisture Sensor",
                "SM-200 Soil Moisture Meter"
              ],
              "description": "Heavy-duty T-handle digital Soil Moisture Meter (Model SM-200) equipped with stainless steel penetration shaft, conical moisture sensing tip, and auxiliary corded soil temperature probe. Delivers instant volumetric water content (VWC) and soil temperature for precision irrigation, agronomy, and civil geotechnical engineering.",
              "image": "https://www.anglobalservices.com/equipment/moisture-meter/soil-moisture-meter.webp",
              "brand": {
                "@type": "Brand",
                "name": "AN Global Services"
              },
              "manufacturer": {
                "@type": "Organization",
                "name": "AN Global Services",
                "url": "https://www.anglobalservices.com"
              },
              "category": "Moisture Meters / Soil Testing Equipment / Agronomy & Environmental Instruments",
              "offers": {
                "@type": "Offer",
                "url": "https://www.anglobalservices.com/contact-us",
                "priceCurrency": "INR",
                "price": "0",
                "availability": "https://schema.org/InStock",
                "itemCondition": "https://schema.org/NewCondition",
                "seller": {
                  "@type": "Organization",
                  "name": "AN Global Services"
                }
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "112",
                "bestRating": "5",
                "worstRating": "1"
              }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.anglobalservices.com/"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Equipments & Machinery",
                  "item": "https://www.anglobalservices.com/equipments-and-machinery"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "Soil Moisture Meter",
                  "item": "https://www.anglobalservices.com/soil-moisture-meter"
                }
              ]
            },
            {
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What is a Soil Moisture Meter (Model SM-200) and how does it work?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "A Soil Moisture Meter (Model SM-200) is a digital agricultural and geotechnical instrument designed to measure volumetric water content (VWC) directly within the ground. It operates on electrical conductivity and dielectric permittivity principles: the long stainless steel shaft with a specialized conical tip is inserted into the soil bed. When activated, the sensor measures conductivity through soil pore water, which the microprocessor combines with real-time ground temperature data to render an instantaneous percentage readout on the digital LCD screen."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Why is root-zone soil moisture and temperature monitoring vital for crop yields?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Monitoring root-zone moisture prevents both under-watering (which leads to permanent wilting and stunted yield) and over-watering (which causes root-zone hypoxia, fertilizer nitrogen leaching, and root rot diseases like Pythium and Phytophthora). Soil temperature directly controls microbial nutrient mineralization and seed germination. The SM-200 enables farmers and agronomists to optimize irrigation cycles, conserving up to 30% to 50% in irrigation water and pumping energy costs."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How does the dual-sensor architecture (moisture tip + auxiliary temperature probe) operate?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The SM-200 incorporates a dual-sensor design: the main conical sensor at the base of the stainless steel shaft measures moisture at deep root depths (up to 50–100 cm), while the auxiliary corded stainless steel probe measures ground temperature simultaneously. The microprocessor uses this real-time temperature feedback to execute Automatic Temperature Compensation (ATC), completely eliminating thermal conductivity drift caused by cold mornings or hot midday soil conditions."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can this meter test different soil textures like clay, loam, sand, and potting compost?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, our digital soil moisture meter is pre-calibrated to analyze a comprehensive range of soil textures including sandy soils, silt loam, heavy clay, peat, organic potting compost, and greenhouse substrate mixes. The high-sensitivity stainless steel tip ensures consistent contact across both coarse and fine agricultural earth."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How should the T-bar probe be inserted into hard or compacted ground?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Using the ergonomic dual rubber hand grips on the T-bar, apply steady, vertical downward pressure to push the conical tip straight into the ground. Never hammer, kick, or twist the probe horizontally, as this can create air voids around the sensor tip or bend the shaft. In very dry, rocky, or hard-packed clay, pre-coring a pilot hole with a soil auger is recommended."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What calibration, warranty, and support does AN Global Services supply?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "AN Global Services delivers complete turnkey equipment packages, including pre-calibrated factory curves verified against standard gravimetric oven drying methods (ISO 11465 / IS 2720 Part 2). Each unit includes the SM-200 main unit, stainless steel insertion shaft, auxiliary temperature probe with cable clamp, battery pack, instruction manual, and optional NABL-traceable calibration certification with nationwide service support."
                  }
                }
              ]
            }
          ]
        }
        ` }} />

      {/* Hero Banner Section */}
      <section className="relative w-full bg-gradient-to-r from-[#001c3d] via-[#002f63] to-[#004e8c] text-white py-14 md:py-20 overflow-hidden shadow-md">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          
          {/* Breadcrumbs with interactive dropdown */}
          <MoistureMeterBreadcrumbs
            currentTitle="Soil Moisture Meter"
            currentSlug="soil-moisture-meter"
          />

          <div className="max-w-5xl lg:max-w-6xl mx-auto text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs md:text-sm font-semibold tracking-wide uppercase text-blue-200 mb-4 shadow-sm text-center">
              <Sparkles size={14} className="text-yellow-400 shrink-0" />
              Agronomy Science &amp; Precision Irrigation Standards · Heavy-Duty Digital Soil Moisture &amp; Temperature Probe
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight uppercase drop-shadow-sm text-center">
              Soil Moisture Meter
            </h1>

            <p className="mt-4 text-base sm:text-lg text-blue-100/90 font-normal leading-relaxed max-w-5xl text-center mx-auto">
              Engineered for agronomists, precision irrigation managers, greenhouse horticulturists, civil geotechnical engineers, and commercial farm estates, this heavy-duty digital soil moisture probe (Model SM-200) provides instantaneous, dependable volumetric water content (VWC) and ground temperature readings. Widely searched by agricultural scientists and growers as <strong className="font-semibold text-white">Soil Moisture Meter</strong>, <strong className="font-semibold text-white">Soil Meter</strong>, <strong className="font-semibold text-white">Soil Moisture Probe</strong>, <strong className="font-semibold text-white">Soil Moisture and Temperature Meter</strong>, <strong className="font-semibold text-white">Mitti Nami Meter</strong>, or <strong className="font-semibold text-white">Soil Water Content Sensor</strong>.
            </p>

            <div className="mt-7 flex flex-wrap justify-center items-center gap-3 text-xs sm:text-sm text-blue-100">
              <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3.5 py-1.5 rounded-lg border border-white/15 shadow-sm">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" /> 0.1% Readability &amp; ±1.0% Field Accuracy
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3.5 py-1.5 rounded-lg border border-white/15 shadow-sm">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" /> Dual Sensor Architecture (Conical Moisture Tip + Corded Temp Sensor)
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3.5 py-1.5 rounded-lg border border-white/15 shadow-sm">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" /> Heavy-Duty Stainless Steel T-Bar Handle for Deep Root Penetration
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Product Card Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12" id="product-overview">
        <div className="rounded-3xl border border-gray-200 bg-white overflow-hidden shadow-xl">
          <div className="flex flex-col lg:flex-row h-full">
            
            {/* Image Side */}
            <div className="lg:w-[40%] relative flex items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-white border-b lg:border-b-0 lg:border-r border-gray-100 min-h-[460px]">
              <div className="absolute inset-0 opacity-10 mix-blend-multiply" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #0075B6 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
              <div className="relative w-full h-full max-w-[320px] aspect-[2/3]">
                <Image
                  src="/equipment/moisture-meter/soil-moisture-meter.webp"
                  alt="Digital T-Bar Soil Moisture Meter Model SM-200 with Temperature Sensor and LCD Screen"
                  fill
                  className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
          fetchPriority="high"
                />
              </div>
            </div>

            {/* Content Side */}
            <div className="lg:w-[60%] p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-black text-[#0a192f] mb-4">
                About the Product
              </h2>
              <div className="w-16 h-1.5 bg-[#0075B6] rounded-full mb-6"></div>
              
              <div className="space-y-5 text-gray-700 text-base md:text-lg leading-relaxed font-medium">
                <p>
                  We are a Leading Manufacturer, Supplier, and Exporter of the <strong className="text-[#0075B6]">Digital Soil Moisture Meter (Model SM-200)</strong> in India. Specifically engineered for rigorous field agronomy, civil earthwork compaction, and precision irrigation management, this heavy-duty instrument delivers instantaneous volumetric water content (VWC) and soil temperature measurements across varied soil textures.
                </p>
                <p>
                  Built with a solid stainless steel insertion shaft, dual ergonomic rubber T-handles, and a precision conical moisture sensor tip, the probe effortlessly reaches critical crop root zones. The auxiliary corded stainless steel temperature sensor provides concurrent ground thermal measurements, enabling the microprocessor to execute real-time Automatic Temperature Compensation (ATC). A clear digital LCD screen displays exact moisture percentages (<strong className="text-slate-900">e.g., 23.6%</strong>) with low battery indication.
                </p>
                <div className="bg-blue-50/70 border border-blue-200/80 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 my-6">
                  <div className="p-2 rounded-xl bg-[#0075B6] text-white shrink-0 mt-0.5">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0a192f] text-sm sm:text-base">
                      Complete Setup &amp; Calibration by AN Global Services
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-normal">
                      Accurate root-zone moisture measurement is vital to schedule smart drip irrigation, prevent waterlogging and root rot diseases, and verify compaction density in civil subgrades. Our team delivers <strong className="text-[#0a192f]">turnkey soil testing solutions</strong>, including multi-soil factory calibration curves verified against standard gravimetric oven methods (ISO 11465 / IS 2720 Part 2), on-site support, and comprehensive warranty coverage.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact-us"
                  className="bg-[#002B7F] hover:bg-[#001f5c] text-white font-bold text-sm sm:text-base px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center gap-2 text-center"
                >
                  Request a Quote &amp; Setup
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Operating Principle Section (How It Works) */}
      <section className="bg-white py-10 sm:py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-black text-[#0a192f] mb-4">How Soil Moisture Analysis Works</h2>
              <div className="w-16 h-1.5 bg-[#0075B6] rounded-full mb-8"></div>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Evaluating moisture deep within compacted agricultural fields requires structural durability and high-frequency dielectric sensing. Here is how Model SM-200 operates:
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-[#0075B6] font-bold text-xl">1</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Vertical Insertion to Target Root Zone</h3>
                    <p className="text-gray-600 leading-relaxed">Holding the dual rubber T-handles, the operator presses the stainless steel shaft straight down into the field bed to the desired root depth, establishing firm soil contact around the conical tip.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-[#0075B6] font-bold text-xl">2</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Dual Moisture &amp; Temperature Sensing</h3>
                    <p className="text-gray-600 leading-relaxed">The conical tip emits a high-frequency alternating electric field measuring soil pore water conductivity, while the auxiliary corded probe simultaneously measures ground temperature.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-[#0075B6] font-bold text-xl">3</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Microprocessor ATC &amp; Digital LCD Readout</h3>
                    <p className="text-gray-600 leading-relaxed">The microprocessor calculates the exact volumetric water content (VWC), applies Automatic Temperature Compensation (ATC), and displays the stable percentage reading on the digital LCD screen.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 shadow-inner">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">Key Environmental Sectors &amp; Commercial Uses</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="mt-2 w-2.5 h-2.5 rounded-full bg-[#0075B6] flex-shrink-0"></div>
                  <div>
                    <strong className="block text-lg text-gray-900">Precision Irrigation &amp; Water Conservation</strong>
                    <span className="text-gray-600">Enables dynamic scheduling of drip and sprinkler systems, saving up to 40% water while preventing nutrient leaching.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-2 w-2.5 h-2.5 rounded-full bg-[#0075B6] flex-shrink-0"></div>
                  <div>
                    <strong className="block text-lg text-gray-900">Commercial Crop Estates &amp; Fruit Orchards</strong>
                    <span className="text-gray-600">Monitors active root zones in cotton, sugarcane, wheat, citrus, pomegranate, and grape vineyards to prevent water stress.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-2 w-2.5 h-2.5 rounded-full bg-[#0075B6] flex-shrink-0"></div>
                  <div>
                    <strong className="block text-lg text-gray-900">Greenhouses, Polyhouses &amp; Horticulture</strong>
                    <span className="text-gray-600">Maintains optimum substrate moisture in raised beds, coco peat blocks, and nursery trays for vegetables and exotic flowers.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-2 w-2.5 h-2.5 rounded-full bg-[#0075B6] flex-shrink-0"></div>
                  <div>
                    <strong className="block text-lg text-gray-900">Civil Earthworks &amp; Geotechnical Compaction</strong>
                    <span className="text-gray-600">Verifies optimum moisture content (OMC) prior to heavy roller compaction on road embankments, railway beds, and foundations.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-2 w-2.5 h-2.5 rounded-full bg-[#0075B6] flex-shrink-0"></div>
                  <div>
                    <strong className="block text-lg text-gray-900">Golf Course Turf &amp; Landscape Management</strong>
                    <span className="text-gray-600">Eliminates dry localized spots on putting greens, prevents fungal root rot, and guarantees uniform lawn grass resilience.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Specifications Cards */}
      <section className="bg-gray-100 py-10 sm:py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-[#0a192f] mb-4">Equipment Features &amp; Specs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Engineered for instantaneous, accurate, and repeatable soil moisture and temperature evaluation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 hover:shadow-xl transition-shadow group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -z-0 group-hover:scale-110 transition-transform"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-blue-100 text-[#0075B6] rounded-xl flex items-center justify-center text-2xl mb-6 shadow-sm font-black">
                  01
                </div>
                <h3 className="text-xl font-extrabold text-[#0a192f] mb-3">Dual Sensor Architecture</h3>
                <ul className="space-y-3 text-gray-600 font-medium text-sm">
                  <li className="flex items-start gap-2"><span className="text-[#0075B6] mt-0.5">✔</span> <strong>Conical Moisture Tip:</strong> Pointed stainless tip easily pierces soil horizons for deep root moisture.</li>
                  <li className="flex items-start gap-2"><span className="text-[#0075B6] mt-0.5">✔</span> <strong>Corded Temp Probe:</strong> External auxiliary probe measures ground temperature simultaneously.</li>
                  <li className="flex items-start gap-2"><span className="text-[#0075B6] mt-0.5">✔</span> <strong>Automatic ATC:</strong> Dynamic temperature input neutralizes thermal resistance shift.</li>
                </ul>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 hover:shadow-xl transition-shadow group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-50 rounded-bl-full -z-0 group-hover:scale-110 transition-transform"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center text-2xl mb-6 shadow-sm font-black">
                  02
                </div>
                <h3 className="text-xl font-extrabold text-[#0a192f] mb-3">Rugged T-Bar Handle</h3>
                <ul className="space-y-3 text-gray-600 font-medium text-sm">
                  <li className="flex items-start gap-2"><span className="text-red-500 mt-0.5">✔</span> <strong>Ergonomic Rubber Grips:</strong> Non-slip dual handles allow two-handed downward force.</li>
                  <li className="flex items-start gap-2"><span className="text-red-500 mt-0.5">✔</span> <strong>Heavy-Gauge Stainless Shaft:</strong> High-tensile steel resists bending in dense clay soils.</li>
                  <li className="flex items-start gap-2"><span className="text-red-500 mt-0.5">✔</span> <strong>Cable Clamp Bracket:</strong> Securely stores the auxiliary temperature probe when moving.</li>
                </ul>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 hover:shadow-xl transition-shadow group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-full -z-0 group-hover:scale-110 transition-transform"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-green-100 text-green-700 rounded-xl flex items-center justify-center text-2xl mb-6 shadow-sm font-black">
                  03
                </div>
                <h3 className="text-xl font-extrabold text-[#0a192f] mb-3">Digital Console &amp; VWC</h3>
                <ul className="space-y-3 text-gray-600 font-medium text-sm">
                  <li className="flex items-start gap-2"><span className="text-green-600 mt-0.5">✔</span> <strong>Direct VWC Percentage:</strong> Displays volumetric water content with 0.1% resolution.</li>
                  <li className="flex items-start gap-2"><span className="text-green-600 mt-0.5">✔</span> <strong>Battery Icon Status:</strong> Continuous battery monitoring ensures field readiness.</li>
                  <li className="flex items-start gap-2"><span className="text-green-600 mt-0.5">✔</span> <strong>Cordless Battery Power:</strong> Operates on standard AA batteries for total portability.</li>
                </ul>
              </div>
            </div>

            {/* Card 4 - Full Width Specs */}
            <div className="bg-[#0a192f] rounded-2xl p-8 shadow-lg md:col-span-2 lg:col-span-3 mt-4 relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-black text-white mb-6 border-b border-white/20 pb-4">Technical Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Measuring Principle</div>
                    <div className="text-white font-semibold">High-Frequency Dielectric Conductivity</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Moisture Range (VWC)</div>
                    <div className="text-white font-semibold">0.0% to 50.0% (Extended to 100%)</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Resolution &amp; Accuracy</div>
                    <div className="text-white font-semibold">0.1% Resolution | ±1.0% Field Accuracy</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Temperature Probe</div>
                    <div className="text-white font-semibold">-10°C to 60°C (±0.5°C Accuracy)</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Probe Construction</div>
                    <div className="text-white font-semibold">Stainless Steel T-Bar with Conical Tip</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Display Screen</div>
                    <div className="text-white font-semibold">Digital High-Contrast LCD Screen</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Power Source</div>
                    <div className="text-white font-semibold">4 × 1.5V AA Alkaline Batteries</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Tested Soil Types</div>
                    <div className="text-white font-semibold">Loam, Sandy, Clay, Peat, Compost, Turf</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Maintenance & Compliance Section */}
      <section className="bg-white py-10 sm:py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8 sm:mb-10">
            <h2 className="text-3xl font-black text-[#0a192f] mb-4">Maintenance &amp; Calibration Guide</h2>
            <div className="w-16 h-1.5 bg-[#0075B6] rounded-full mb-6"></div>
            <p className="text-gray-600 text-lg max-w-3xl leading-relaxed">
              Preserving probe sensitivity across rugged agricultural fields and geotechnical sites requires simple cleaning and periodic calibration. AN Global Services supports your agronomy operations nationwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-l-4 border-[#0075B6] pl-6 py-2 bg-gray-50 rounded-r-xl">
              <h4 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">Probe Cleaning Protocol</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Wipe soil particles from the stainless steel shaft and conical tip after every insertion.</li>
                <li>Clean the auxiliary temperature probe with a damp cloth; avoid abrasive steel wool on sensors.</li>
                <li>Store indoors in a dry environment; avoid leaving the probe embedded outdoors permanently.</li>
              </ul>
            </div>
            
            <div className="border-l-4 border-purple-500 pl-6 py-2 bg-gray-50 rounded-r-xl">
              <h4 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">Calibration &amp; Verification</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li><strong>Oven Standardization:</strong> Cross-verify periodically against gravimetric oven drying (ISO 11465 / IS 2720).</li>
                <li><strong>Air Zero Check:</strong> Confirm that the sensor reads 0.0% in clean dry air before field insertion.</li>
                <li><strong>Cable Inspection:</strong> Check sensor wire and temperature probe lead for insulation integrity.</li>
              </ul>
            </div>

            <div className="border-l-4 border-green-500 pl-6 py-2 bg-gray-50 rounded-r-xl">
              <h4 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">Water Conservation &amp; Root Health</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Eliminates over-watering, preventing deadly root rot (*Pythium / Phytophthora*) infections.</li>
                <li>Conserves ground water, electricity, and water-soluble fertilizer inputs.</li>
                <li>Optional NABL-traceable calibration certificate issued by AN Global Services.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* Explore Other Moisture Meter & Balance Models Section */}
      <section className="bg-slate-50 py-10 sm:py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 border border-blue-200 text-xs font-semibold uppercase tracking-wider text-[#0075B6] mb-3">
                Moisture &amp; Laboratory Balances Portfolio
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0a192f] tracking-tight">
                Explore Related Machinery Models
              </h2>
              <p className="text-sm text-slate-500 mt-1 max-w-xl">
                Browse our comprehensive portfolio of rapid moisture balances, digital analytical balances, and industrial agricultural testing machinery.
              </p>
            </div>
            <Link
              href="/equipments-and-machinery"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0075B6] hover:text-[#005a8f] transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              View Full Equipment Catalog <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Link
              href="/seed-moisture-meter"
              className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#0075B6] hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-[#0075B6] uppercase tracking-wider block mb-1">Seed Technology</span>
                <h3 className="font-bold text-slate-900 group-hover:text-[#0075B6] transition-colors text-base mb-2">
                  Seed Moisture Meter
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  Precision non-destructive dielectric seed moisture tester with drop funnel and aluminum case.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0075B6] mt-4 flex items-center gap-1">
                Learn More <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/hay-moisture-meter"
              className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#0075B6] hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-[#0075B6] uppercase tracking-wider block mb-1">Forage &amp; Straw</span>
                <h3 className="font-bold text-slate-900 group-hover:text-[#0075B6] transition-colors text-base mb-2">
                  Hay Moisture Meter
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  Heavy-duty dual-pin probe moisture tester with tri-color LED for baled hay, straw, silage, and fodder.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0075B6] mt-4 flex items-center gap-1">
                Learn More <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/grain-moisture-meter"
              className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#0075B6] hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-[#0075B6] uppercase tracking-wider block mb-1">Grains &amp; Agriculture</span>
                <h3 className="font-bold text-slate-900 group-hover:text-[#0075B6] transition-colors text-base mb-2">
                  Grain Moisture Meter
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  Digital multi-grain moisture tester with funnel hopper and ATC for whole wheat, paddy, rice, maize, and pulses.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0075B6] mt-4 flex items-center gap-1">
                Learn More <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/tobacco-moisture-meter"
              className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#0075B6] hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-[#0075B6] uppercase tracking-wider block mb-1">Cash Crops</span>
                <h3 className="font-bold text-slate-900 group-hover:text-[#0075B6] transition-colors text-base mb-2">
                  Tobacco Moisture Meter
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  Pin-probe digital moisture tester with tri-color alert for cured tobacco leaf, cut rag, and bidi bundles.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0075B6] mt-4 flex items-center gap-1">
                Learn More <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-10 sm:py-12 border-t border-gray-200" id="faqs">
        <div className="max-w-5xl lg:max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-4">Frequently Asked Questions</h2>
            <div className="w-16 h-1 bg-[#0075B6] rounded-full mx-auto mb-4 sm:mb-6"></div>
            <p className="text-gray-500 text-lg">Common inquiries about our Digital Soil Moisture Meter (SM-200) equipment.</p>
          </div>

          <div className="space-y-4">
            <details className="group bg-gray-50/50 rounded-xl border border-gray-200 overflow-hidden cursor-pointer open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-5 font-semibold text-gray-900 group-open:text-[#0075B6]">
                What is a Soil Moisture Meter (Model SM-200) and how does it work?
                <span className="transition duration-300 group-open:rotate-90 text-gray-400 group-open:text-[#0075B6]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-600 pt-2 border-t border-gray-100">
                A Soil Moisture Meter (Model SM-200) is a digital agricultural and geotechnical instrument designed to measure volumetric water content (VWC) directly within the ground. It operates on electrical conductivity and dielectric permittivity principles: the long stainless steel shaft with a specialized conical tip is inserted into the soil bed. When activated, the sensor measures conductivity through soil pore water, which the microprocessor combines with real-time ground temperature data to render an instantaneous percentage readout on the digital LCD screen.
              </div>
            </details>
            
            <details className="group bg-gray-50/50 rounded-xl border border-gray-200 overflow-hidden cursor-pointer open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-5 font-semibold text-gray-900 group-open:text-[#0075B6]">
                Why is root-zone soil moisture and temperature monitoring vital for crop yields?
                <span className="transition duration-300 group-open:rotate-90 text-gray-400 group-open:text-[#0075B6]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-600 pt-2 border-t border-gray-100">
                Monitoring root-zone moisture prevents both under-watering (which leads to permanent wilting and stunted yield) and over-watering (which causes root-zone hypoxia, fertilizer nitrogen leaching, and root rot diseases like Pythium and Phytophthora). Soil temperature directly controls microbial nutrient mineralization and seed germination. The SM-200 enables farmers and agronomists to optimize irrigation cycles, conserving up to 30% to 50% in irrigation water and pumping energy costs.
              </div>
            </details>

            <details className="group bg-gray-50/50 rounded-xl border border-gray-200 overflow-hidden cursor-pointer open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-5 font-semibold text-gray-900 group-open:text-[#0075B6]">
                How does the dual-sensor architecture (moisture tip + auxiliary temperature probe) operate?
                <span className="transition duration-300 group-open:rotate-90 text-gray-400 group-open:text-[#0075B6]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-600 pt-2 border-t border-gray-100">
                The SM-200 incorporates a dual-sensor design: the main conical sensor at the base of the stainless steel shaft measures moisture at deep root depths (up to 50–100 cm), while the auxiliary corded stainless steel probe measures ground temperature simultaneously. The microprocessor uses this real-time temperature feedback to execute Automatic Temperature Compensation (ATC), completely eliminating thermal conductivity drift caused by cold mornings or hot midday soil conditions.
              </div>
            </details>

            <details className="group bg-gray-50/50 rounded-xl border border-gray-200 overflow-hidden cursor-pointer open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-5 font-semibold text-gray-900 group-open:text-[#0075B6]">
                Can this meter test different soil textures like clay, loam, sand, and potting compost?
                <span className="transition duration-300 group-open:rotate-90 text-gray-400 group-open:text-[#0075B6]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-600 pt-2 border-t border-gray-100">
                Yes, our digital soil moisture meter is pre-calibrated to analyze a comprehensive range of soil textures including sandy soils, silt loam, heavy clay, peat, organic potting compost, and greenhouse substrate mixes. The high-sensitivity stainless steel tip ensures consistent contact across both coarse and fine agricultural earth.
              </div>
            </details>

            <details className="group bg-gray-50/50 rounded-xl border border-gray-200 overflow-hidden cursor-pointer open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-5 font-semibold text-gray-900 group-open:text-[#0075B6]">
                How should the T-bar probe be inserted into hard or compacted ground?
                <span className="transition duration-300 group-open:rotate-90 text-gray-400 group-open:text-[#0075B6]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-600 pt-2 border-t border-gray-100">
                Using the ergonomic dual rubber hand grips on the T-bar, apply steady, vertical downward pressure to push the conical tip straight into the ground. Never hammer, kick, or twist the probe horizontally, as this can create air voids around the sensor tip or bend the shaft. In very dry, rocky, or hard-packed clay, pre-coring a pilot hole with a soil auger is recommended.
              </div>
            </details>

            <details className="group bg-gray-50/50 rounded-xl border border-gray-200 overflow-hidden cursor-pointer open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-5 font-semibold text-gray-900 group-open:text-[#0075B6]">
                What calibration, warranty, and support does AN Global Services supply?
                <span className="transition duration-300 group-open:rotate-90 text-gray-400 group-open:text-[#0075B6]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-600 pt-2 border-t border-gray-100">
                AN Global Services delivers complete turnkey equipment packages, including pre-calibrated factory curves verified against standard gravimetric oven drying methods (ISO 11465 / IS 2720 Part 2). Each unit includes the SM-200 main unit, stainless steel insertion shaft, auxiliary temperature probe with cable clamp, battery pack, instruction manual, and optional NABL-traceable calibration certification with nationwide service support.
              </div>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}

