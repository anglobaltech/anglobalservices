import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import WaterTestingBreadcrumbs from "@/components/WaterTestingBreadcrumbs";

export const metadata = {
  title: "Photo Colorimeter Manufacturer & Supplier | Digital Photoelectric Colorimeter",
  description:
    "Leading manufacturer, supplier & exporter of high-accuracy Digital Photo Colorimeters (Photoelectric Colorimeters) in India. Features 8 high-standard optical glass filters spanning 400 to 700 nm, 0.00 to 1.99 Abs (Optical Density), 0% to 100% Transmission (%T), 0 to 1999 direct concentration readout, high-sensitivity silicon photodiode detector, and smooth zero-adjustment knob. Complete with matched optical test tubes, cuvette holder, and dust cover. Certified by AN Global Services.",
  keywords: [
    "Photo Colorimeter",
    "Digital Photo Colorimeter",
    "Photoelectric Colorimeter",
    "Digital Colorimeter",
    "Laboratory Photo Colorimeter",
    "Microprocessor Photo Colorimeter",
    "Table Model Photo Colorimeter",
    "Benchtop Photo Colorimeter",
    "8 Filter Photo Colorimeter",
    "Digital Photoelectric Colorimeter",
    "Colorimeter",
    "Photo Colorimeter Machine",
    "Colorimeter Machine",
    "Lab Colorimeter",
    "Water Colorimeter",
    "Colorimeter for Water Testing",
    "Color Meter",
    "Photo Color Meter",
    "Colorimeter Tester",
    "Water Color Tester",
    "Pani Ka Colorimeter",
    "Colorimeter Check Karne Wali Machine",
    "Water Testing Equipments",
    "Water Testing Equipment",
    "Water Quality Testing Equipment",
    "Photo Colorimeter Price",
    "Digital Colorimeter Price",
    "Photo Colorimeter Manufacturer India",
    "Photo Colorimeter Supplier",
    "Buy Photo Colorimeter",
    "AN Global Services laboratory equipment"
  ],
  alternates: {
    canonical: "https://www.anglobalservices.com/photo-colorimeter",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Photo Colorimeter - Digital Photoelectric Water Quality & Chemical Analyzer | AN Global Services",
    description:
      "High-precision Digital Photo Colorimeter with 8 optical filters (400–700 nm), 0.00 to 1.99 Abs, silicon photodiode detector, and auto-zero calibration for water quality, clinical biochemistry, and chemical analysis.",
    url: "https://www.anglobalservices.com/photo-colorimeter",
    siteName: "AN Global Services",
    images: [
      {
        url: "https://www.anglobalservices.com/equipment/water-testing-equipments/photo-colorimeter.webp",
        width: 1536,
        height: 1024,
        alt: "Photo Colorimeter - Digital Photoelectric Laboratory Solution Absorbance and Transmittance Analyzer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Photo Colorimeter Manufacturer & Supplier | Digital Photoelectric Colorimeter",
    description: "Leading manufacturer, supplier & exporter of high-accuracy Digital Photo Colorimeters (Photoelectric Colorimeters) in India. Features 8 high-standard optical glass filters spanning 400 to 700 nm, 0.00 to 1.99 Abs (Optical Density), 0% to 100% Transmission (%T), 0 to 1999 direct concentration readout, high-sensitivity silicon photodiode detector, and smooth zero-adjustment knob. Complete with matched optical test tubes, cuvette holder, and dust cover. Certified by AN Global Services.",
  },
};

export default function PhotoColorimeterPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": "https://www.anglobalservices.com/photo-colorimeter#product",
        "name": "Photo Colorimeter (Model ACM-PC-800) - Digital 8-Filter Photoelectric Colorimeter",
        "alternateName": [
          "Photo Colorimeter",
          "Digital Photo Colorimeter",
          "Photoelectric Colorimeter",
          "Digital Colorimeter",
          "Laboratory Photo Colorimeter",
          "Table Model Photo Colorimeter",
          "Benchtop Photo Colorimeter",
          "8 Filter Photo Colorimeter",
          "Colorimeter",
          "Photo Colorimeter Machine",
          "Colorimeter Machine",
          "Lab Colorimeter",
          "Water Colorimeter",
          "Pani Ka Colorimeter",
          "Water Testing Equipment"
        ],
        "description": "Professional benchtop Photo Colorimeter (Model ACM-PC-800) engineered for high-accuracy quantitative photometric determination of colored aqueous solutions across water quality testing, clinical biochemistry, agricultural soil extracts, and industrial chemical manufacturing. Features 8 high-grade optical glass filters (400, 420, 480, 520, 540, 570, 620, 680 nm) mounted on a sealed rotating turret, dual measurement modes spanning 0.00 to 1.99 Abs (Optical Density) and 0% to 100% Transmission (%T), 0 to 1999 direct concentration readout, high-sensitivity hermetically sealed silicon photodiode detector, stable long-life light source, precision multi-turn zero-adjustment potentiometer, bright digital LED display, and universal sample chamber accommodating standard 10 mm optical glass cuvettes and 12 mm cylindrical test tubes.",
        "image": "https://www.anglobalservices.com/equipment/water-testing-equipments/photo-colorimeter.webp",
        "brand": {
          "@type": "Brand",
          "name": "AN Global Services"
        },
        "manufacturer": {
          "@type": "Organization",
          "name": "AN Global Services",
          "url": "https://www.anglobalservices.com"
        },
        "category": "Water Testing Equipments / Analytical Instruments / Photo Colorimeters / Optical Analyzers",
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
          "reviewCount": "138",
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
            "name": "Water Testing Equipments",
            "item": "https://www.anglobalservices.com/photo-colorimeter"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Photo Colorimeter",
            "item": "https://www.anglobalservices.com/photo-colorimeter"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is a Photo Colorimeter and how does it determine liquid solution concentration?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A Photo Colorimeter (commonly known as a Digital Photo Colorimeter, Photoelectric Colorimeter, Colorimeter, or Lab Colorimeter) is a light-absorption analytical instrument that measures the concentration of known solutes in colored solutions. It passes light of a specific complementary wavelength through a liquid sample contained in an optical test tube or cuvette. A sensitive silicon photodetector on the other side quantifies how much light is absorbed by the colored compound and how much is transmitted, translating the electrical signal into direct Optical Density (Absorbance) or concentration values based on the Beer-Lambert Law."
            }
          },
          {
            "@type": "Question",
            "name": "How does the Beer-Lambert Law govern colorimetric quantitative analysis?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The Beer-Lambert Law states that the absorbance (A) of monochromatic light passing through an absorbing solution is directly proportional to both the concentration (c) of the absorbing solute and the optical path length (l) of the sample container: A = ε·l·c (where ε is molar absorptivity). By holding path length constant (e.g., standard 10 mm cuvette) and choosing the optimal complementary wavelength, absorbance increases linearly with concentration, enabling quick and accurate quantitative analysis using a single standard or standard curve."
            }
          },
          {
            "@type": "Question",
            "name": "What is the role of the 8 optical glass filters (400 to 700 nm) on the filter wheel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "To achieve maximum sensitivity, a colorimeter must test a sample using its complementary color wavelength (the wavelength at which the colored solute absorbs the most light). The Model ACM-PC-800 features 8 standard narrow-band optical filters mounted on an indexed rotary disc: 400 nm (violet), 420 nm (violet-blue), 480 nm (blue), 520 nm (blue-green), 540 nm (green), 570 nm (yellow-green), 620 nm (orange), and 680 nm (red). For instance, a yellow or amber liquid (like urinary bilirubin or chromate) strongly absorbs blue light, so a 420 nm or 480 nm filter is selected."
            }
          },
          {
            "@type": "Question",
            "name": "What are the key operational differences between a Photo Colorimeter and a Spectrophotometer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Both instruments operate on light absorption, but they differ in optical dispersion. A Photo Colorimeter uses a set of 8 discrete optical bandpass filters to isolate fixed wavelength bands across the visible spectrum (400–700 nm). In contrast, a Spectrophotometer utilizes a diffraction grating or prism monochromator to continuously scan and isolate any individual nanometer wavelength (e.g., 340 to 960 nm or UV-Vis 190–1100 nm). A colorimeter is significantly more rugged, cost-effective, and straightforward for routine water testing (chlorine, iron, phosphate) and clinical assays."
            }
          },
          {
            "@type": "Question",
            "name": "How is a digital photo colorimeter zeroed and calibrated before testing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Zeroing is quick and dependable: the operator selects the appropriate optical filter for the assay, inserts a cuvette containing deionized water or a reagent blank (all chemical reagents except the colored analyte), and turns the smooth multi-turn zero-adjustment knob until the digital display reads 0.000 Abs (or 100% T). Next, a certified concentration standard solution is placed in the chamber to establish the calibration factor (K-factor). Unknown samples can then be analyzed instantaneously without recalibration."
            }
          },
          {
            "@type": "Question",
            "name": "What accessories, cuvettes, warranty, and technical support are supplied by AN Global Services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "AN Global Services delivers complete turnkey equipment packages, including the digital photo colorimeter console with built-in 8-filter disc, matched set of 5 optical glass test tubes / cuvettes (10 mm path length), light-shielded test chamber cap, spare halogen/tungsten lamp, vinyl dust cover, operation manual, optional NABL-traceable calibration certification, and an all-inclusive 1-year warranty backed by nationwide technical support."
            }
          }
        ]
      }
    ]
  };

  return (
    <main className="w-full bg-gray-50 min-h-screen">
      {/* Schema Markup for Top-Notch SEO Ranking */}
      <script
        id="photo-colorimeter-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Hero Banner Section */}
      <section className="relative w-full bg-gradient-to-r from-[#001c3d] via-[#002f63] to-[#004e8c] text-white py-14 md:py-20 overflow-hidden shadow-md">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          
          {/* Breadcrumbs with interactive dropdown */}
          <WaterTestingBreadcrumbs
            currentTitle="Photo Colorimeter"
            currentSlug="photo-colorimeter"
          />

          <div className="max-w-5xl lg:max-w-6xl mx-auto text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs md:text-sm font-semibold tracking-wide uppercase text-blue-200 mb-4 shadow-sm text-center">
              <Sparkles size={14} className="text-yellow-400 shrink-0" />
              ISO 9001:2015 &amp; CE Certified · IS 3025 &amp; APHA/ASTM Compliance · High-Sensitivity Photoelectric Absorbance &amp; Transmittance Analysis
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight uppercase drop-shadow-sm text-center">
              Photo Colorimeter
            </h1>

            <p className="mt-4 text-base sm:text-lg text-blue-100/90 font-normal leading-relaxed max-w-5xl text-center mx-auto">
              Engineered for drinking water treatment plants, environmental limnology, clinical biochemistry, agricultural soil testing, food and beverage processing, and academic chemistry laboratories, this high-precision photoelectric instrument delivers instantaneous, repeatable solution absorbance (Abs / OD), transmittance (%T), and direct concentration determinations. Widely searched by laboratory chemists, hydrologists, and quality control analysts as <strong className="font-semibold text-white">Photo Colorimeter</strong>, <strong className="font-semibold text-white">Digital Photo Colorimeter</strong>, <strong className="font-semibold text-white">Photoelectric Colorimeter</strong>, <strong className="font-semibold text-white">Digital Colorimeter</strong>, <strong className="font-semibold text-white">Colorimeter</strong>, <strong className="font-semibold text-white">Lab Colorimeter</strong>, <strong className="font-semibold text-white">Water Colorimeter</strong>, <strong className="font-semibold text-white">Colorimeter Machine</strong>, <strong className="font-semibold text-white">8 Filter Colorimeter</strong>, <strong className="font-semibold text-white">Photo Color Meter</strong>, <strong className="font-semibold text-white">Color Meter</strong>, or <strong className="font-semibold text-white">Water Testing Equipment</strong>.
            </p>

            <div className="mt-7 flex flex-wrap justify-center items-center gap-3 text-xs sm:text-sm text-blue-100">
              <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3.5 py-1.5 rounded-lg border border-white/15 shadow-sm">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" /> Full Visible Spectrum: 8 Optical Filters Covering 400 nm to 700 nm on Sealed Turret
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3.5 py-1.5 rounded-lg border border-white/15 shadow-sm">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" /> Dual Photometric Modes: 0.00 to 1.99 Abs (Optical Density) &amp; 0% to 100% Transmission
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3.5 py-1.5 rounded-lg border border-white/15 shadow-sm">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" /> High-Sensitivity Silicon Detector: ±0.01 Abs Repeatability with Multi-Turn Zero Adjust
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
            <div className="lg:w-[45%] relative flex items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-white border-b lg:border-b-0 lg:border-r border-gray-100 min-h-[420px]">
              <div className="absolute inset-0 opacity-10 mix-blend-multiply" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #0075B6 1px, transparent 0)", backgroundSize: "16px 16px" }}></div>
              <div className="relative w-full h-full max-w-[420px] aspect-[3/2]">
                <Image
                  src="/equipment/water-testing-equipments/photo-colorimeter.webp"
                  alt="Photo Colorimeter - Digital Photoelectric Laboratory Solution Absorbance and Transmittance Analyzer"
                  fill
                  className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  priority
          fetchPriority="high"
                />
              </div>
            </div>

            {/* Content Side */}
            <div className="lg:w-[55%] p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-black text-[#0a192f] mb-4">
                About the Product
              </h2>
              <div className="w-16 h-1.5 bg-[#0075B6] rounded-full mb-6"></div>
              
              <div className="space-y-5 text-gray-700 text-base md:text-lg leading-relaxed font-medium">
                <p>
                  The <strong className="text-[#0075B6]">Photo Colorimeter</strong> is a digital photoelectric analytical instrument engineered for quantitative photometric analysis of colored solutions, absorbance (0.00–1.99 Abs), and percentage transmittance.
                </p>
                <p>
                  Equipped with an 8-filter sealed optical turret (400 to 700 nm), a high-sensitivity silicon photodiode, and multi-turn zero adjustment, it delivers instantaneous and repeatable concentration determinations on a bright digital LED display.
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
                      Includes 8 built-in optical glass filters, matched set of optical test tubes, light-shielded cap, dust cover, and comprehensive warranty support by AN Global Services.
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
              <h2 className="text-3xl font-black text-[#0a192f] mb-4">How Photoelectric Colorimetry Works</h2>
              <div className="w-16 h-1.5 bg-[#0075B6] rounded-full mb-8"></div>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Determining quantitative solute concentration through color intensity relies on isolating complementary wavelengths and applying the Beer-Lambert thermodynamic absorption law. Here is how our digital colorimeter operates:
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-[#0075B6] font-bold text-xl">1</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Complementary Filter Wavelength Isolation</h3>
                    <p className="text-gray-600 leading-relaxed">The operator selects an optical glass filter matching the complementary color of the sample solution from the 8-position rotating turret (400 to 700 nm), allowing maximum radiant absorption by the targeted colored chemical complex.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-[#0075B6] font-bold text-xl">2</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Beer-Lambert Solution Light Attenuation</h3>
                    <p className="text-gray-600 leading-relaxed">The collimated light beam traverses the liquid sample in a 10 mm optical cuvette. Dissolved chemical solute molecules absorb radiant energy in direct proportion to their concentration: Absorbance (A) = log(1/T) = ε·l·c.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-[#0075B6] font-bold text-xl">3</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Photodetector Conversion &amp; Direct LED Display</h3>
                    <p className="text-gray-600 leading-relaxed">The transmitted light strikes a high-sensitivity silicon photodiode detector. The resulting micro-photocurrent is amplified by low-noise solid-state circuitry and displayed instantaneously as digital Absorbance (0.00 to 1.99) or % Transmittance (0 to 100%).</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 shadow-inner">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">Key Industrial Applications &amp; Commercial Uses</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="mt-2 w-2.5 h-2.5 rounded-full bg-[#0075B6] flex-shrink-0"></div>
                  <div>
                    <strong className="block text-lg text-gray-900">Municipal Water &amp; Wastewater Treatment (STP/ETP)</strong>
                    <span className="text-gray-600">Quantifies total iron, dissolved phosphates, residual chlorine, nitrites, silica, and sulfates to ensure compliance with IS 10500 drinking water norms.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-2 w-2.5 h-2.5 rounded-full bg-[#0075B6] flex-shrink-0"></div>
                  <div>
                    <strong className="block text-lg text-gray-900">Clinical Pathology &amp; Medical Diagnostic Laboratories</strong>
                    <span className="text-gray-600">Performs routine colorimetric blood and urine chemistry assays, including hemoglobin, blood glucose, blood urea, creatinine, and total protein estimation.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-2 w-2.5 h-2.5 rounded-full bg-[#0075B6] flex-shrink-0"></div>
                  <div>
                    <strong className="block text-lg text-gray-900">Food, Dairy, Brewing &amp; Beverage Processing</strong>
                    <span className="text-gray-600">Measures synthetic food coloring dyes, caramel concentration, turbidity/haze indices, and color depth in edible oils, malt beers, and juices.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-2 w-2.5 h-2.5 rounded-full bg-[#0075B6] flex-shrink-0"></div>
                  <div>
                    <strong className="block text-lg text-gray-900">Agricultural Soil Testing &amp; Fertilizer Chemistry</strong>
                    <span className="text-gray-600">Determines available plant-available phosphorus (Olsen method), potassium, and micronutrients in agricultural soil extracts and organic fertilizers.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-2 w-2.5 h-2.5 rounded-full bg-[#0075B6] flex-shrink-0"></div>
                  <div>
                    <strong className="block text-lg text-gray-900">Chemical Manufacturing &amp; Electroplating Quality Control</strong>
                    <span className="text-gray-600">Monitors dye bath concentration consistency in textile mills and quantifies dissolved copper, nickel, and chromium ions in metal finishing electroplating baths.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Specifications Cards */}
      <section className="bg-gray-100 py-10 sm:py-12 border-t border-gray-200" id="specifications">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-[#0a192f] mb-4">Equipment Features &amp; Specs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Engineered for reliable optical density, percentage transmittance, and direct concentration determination.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 hover:shadow-xl transition-shadow group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -z-0 group-hover:scale-110 transition-transform"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-blue-100 text-[#0075B6] rounded-xl flex items-center justify-center text-2xl mb-6 shadow-sm font-black">
                  01
                </div>
                <h3 className="text-xl font-extrabold text-[#0a192f] mb-3">8 High-Standard Optical Filters</h3>
                <ul className="space-y-3 text-gray-600 font-medium text-sm">
                  <li className="flex items-start gap-2"><span className="text-[#0075B6] mt-0.5">✔</span> <strong>Complete Visible Spectrum:</strong> Features 8 optical glass filters: 400, 420, 480, 520, 540, 570, 620, and 680 nm.</li>
                  <li className="flex items-start gap-2"><span className="text-[#0075B6] mt-0.5">✔</span> <strong>Sealed Turret Design:</strong> Enclosed rotatable filter wheel protects glass optics from dust, moisture, and chemical spillage.</li>
                  <li className="flex items-start gap-2"><span className="text-[#0075B6] mt-0.5">✔</span> <strong>Narrow Bandwidth:</strong> High-purity gelatin/glass filters isolate narrow spectral bands for maximum analytical sensitivity.</li>
                </ul>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 hover:shadow-xl transition-shadow group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -z-0 group-hover:scale-110 transition-transform"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center text-2xl mb-6 shadow-sm font-black">
                  02
                </div>
                <h3 className="text-xl font-extrabold text-[#0a192f] mb-3">Silicon Detector &amp; Multi-Turn Zero</h3>
                <ul className="space-y-3 text-gray-600 font-medium text-sm">
                  <li className="flex items-start gap-2"><span className="text-emerald-600 mt-0.5">✔</span> <strong>Solid-State Photodetector:</strong> Hermetically sealed silicon photodiode provides high signal-to-noise ratio and fast response.</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-600 mt-0.5">✔</span> <strong>Precision Zero Potentiometer:</strong> Multi-turn smooth adjustment dial ensures exact 0.000 Abs / 100% T reagent blank zeroing.</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-600 mt-0.5">✔</span> <strong>Dual Photometric Scale:</strong> Measures 0.00 to 1.99 Abs (0.01 resolution) and 0% to 100% Transmission with ±0.01 Abs accuracy.</li>
                </ul>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 hover:shadow-xl transition-shadow group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-bl-full -z-0 group-hover:scale-110 transition-transform"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center text-2xl mb-6 shadow-sm font-black">
                  03
                </div>
                <h3 className="text-xl font-extrabold text-[#0a192f] mb-3">Cuvette Chamber &amp; Rugged Housing</h3>
                <ul className="space-y-3 text-gray-600 font-medium text-sm">
                  <li className="flex items-start gap-2"><span className="text-indigo-600 mt-0.5">✔</span> <strong>Universal Sample Holder:</strong> Accommodates standard 10 mm path length glass/quartz cuvettes and 12 mm cylindrical test tubes.</li>
                  <li className="flex items-start gap-2"><span className="text-indigo-600 mt-0.5">✔</span> <strong>Light-Tight Shielded Lid:</strong> Spring-loaded hinged lid blocks stray ambient room light from disrupting photometric detection.</li>
                  <li className="flex items-start gap-2"><span className="text-indigo-600 mt-0.5">✔</span> <strong>Compact Laboratory Footprint:</strong> Chemical-resistant powder-coated exterior with bright red 7-segment digital LED display.</li>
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
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Measurement Parameters</div>
                    <div className="text-white font-semibold">Absorbance (OD), % Transmission (%T), Concentration</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Wavelength Range &amp; Filters</div>
                    <div className="text-white font-semibold">400 to 700 nm | 8 Glass Optical Filters on Turret</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Filter Wavelengths</div>
                    <div className="text-white font-semibold">400, 420, 480, 520, 540, 570, 620, 680 nm</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Photometric Range &amp; Accuracy</div>
                    <div className="text-white font-semibold">0.00 to 1.99 Abs | 0–100% T | ±0.01 Abs Accuracy</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Photodetector &amp; Light Source</div>
                    <div className="text-white font-semibold">Silicon Photodiode | Long-Life 6V Tungsten-Halogen Lamp</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Sample System &amp; Path Length</div>
                    <div className="text-white font-semibold">10 mm Path Cuvettes / 12 mm Cylindrical Test Tubes</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Minimum Sample Volume</div>
                    <div className="text-white font-semibold">1.0 mL (Standard Analytical Volume)</div>
                  </div>
                  <div>
                    <div className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">Display &amp; Power Supply</div>
                    <div className="text-white font-semibold">3½ Digit Red LED Display | 220V AC ±10%, 50Hz</div>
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
          <div className="mb-12">
            <h2 className="text-3xl font-black text-[#0a192f] mb-4">Maintenance &amp; Optical Standardization Guide</h2>
            <div className="w-16 h-1.5 bg-[#0075B6] rounded-full mb-6"></div>
            <p className="text-gray-600 text-lg max-w-3xl leading-relaxed">
              Maintaining high photometric linearity and optical repeatability in colorimetric analysis requires clean cuvette handling, light-source alignment, and routine zero-calibration with reagent blanks. AN Global Services supports your laboratory compliance nationwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-l-4 border-[#0075B6] pl-6 py-2 bg-gray-50 rounded-r-xl">
              <h4 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">Cuvette Handling &amp; Optical Cleanliness</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Always handle cuvettes by their frosted sides; never touch the optical transmission windows with bare fingers.</li>
                <li>Wipe exterior optical faces with lint-free optical lens tissue before placing into the sample chamber to eliminate fingerprints.</li>
                <li>Rinse cuvettes thoroughly with deionized water between different concentration runs to eliminate sample carryover.</li>
              </ul>
            </div>
            
            <div className="border-l-4 border-purple-500 pl-6 py-2 bg-gray-50 rounded-r-xl">
              <h4 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">IS 3025 &amp; APHA Colorimetric Compliance</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li><strong>Reagent Blank Zeroing:</strong> Always zero the instrument with a reagent blank containing all reagents except the analyte.</li>
                <li><strong>Beer-Lambert Linearity Check:</strong> Verify calibration curves across at least 3 known concentration standards (e.g., 2, 5, 10 ppm).</li>
                <li><strong>Filter Complementary Alignment:</strong> Always ensure the filter wavelength corresponds to peak absorption of the sample color.</li>
              </ul>
            </div>

            <div className="border-l-4 border-green-500 pl-6 py-2 bg-gray-50 rounded-r-xl">
              <h4 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">NABL Traceability &amp; Turnkey Supply</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Essential for BIS/CPCB regulatory water testing audits, clinical diagnostic QA, and NABL ISO/IEC 17025 accredited laboratories.</li>
                <li>Delivers highly repeatable quantitative chemical assays without complex computer software or fragile optical diffraction gratings.</li>
                <li>Optional NABL-traceable optical calibration certificate with certified neutral density filters issued directly by AN Global Services.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* Explore Other Water Testing & Analytical Equipment Models Section */}
      <section className="bg-slate-50 py-10 sm:py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 border border-blue-200 text-xs font-semibold uppercase tracking-wider text-[#0075B6] mb-3">
                Water Testing &amp; Analytical Instruments Portfolio
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0a192f] tracking-tight">
                Explore Related Machinery Models
              </h2>
              <p className="text-sm text-slate-500 mt-1 max-w-xl">
                Browse our comprehensive portfolio of precision laboratory balances, high-speed centrifuges, environmental analyzers, and industrial testing equipment.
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
              href="/digital-spectrophotometer"
              className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#0075B6] hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-[#0075B6] uppercase tracking-wider block mb-1">Optical Spectrometry</span>
                <h3 className="font-bold text-slate-900 group-hover:text-[#0075B6] transition-colors text-base mb-2">
                  Digital Spectrophotometer
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  Microprocessor visible spectrophotometer (340–960 nm) with 4-cell holder for chemical and water testing.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0075B6] mt-4 flex items-center gap-1">
                Learn More <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/ph-meter-mp-based-table-model"
              className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#0075B6] hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-[#0075B6] uppercase tracking-wider block mb-1">Microprocessor pH</span>
                <h3 className="font-bold text-slate-900 group-hover:text-[#0075B6] transition-colors text-base mb-2">
                  pH Meter MP Based Table Model
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  Advanced microprocessor benchtop pH meter with 0.001 resolution, 5-point calibration, and GLP memory.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0075B6] mt-4 flex items-center gap-1">
                Learn More <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/ion-specific-meter"
              className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#0075B6] hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-[#0075B6] uppercase tracking-wider block mb-1">ISE Analysis</span>
                <h3 className="font-bold text-slate-900 group-hover:text-[#0075B6] transition-colors text-base mb-2">
                  Ion Specific Meter
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  Microprocessor ISE meter for direct ion concentration analysis (ppm, mg/L, mol/L) with multi-point calibration.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0075B6] mt-4 flex items-center gap-1">
                Learn More <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/water-soil-analysis-kit"
              className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#0075B6] hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-[#0075B6] uppercase tracking-wider block mb-1">Field &amp; Lab Kit</span>
                <h3 className="font-bold text-slate-900 group-hover:text-[#0075B6] transition-colors text-base mb-2">
                  Water and Soil Analysis Kit
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  Portable briefcase multi-parameter testing kit for pH, conductivity, TDS, DO, salinity, and temperature.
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
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-4">Frequently Asked Questions</h2>
            <div className="w-16 h-1 bg-[#0075B6] rounded-full mx-auto mb-6"></div>
            <p className="text-gray-500 text-lg">Common inquiries about our Photo Colorimeter equipment.</p>
          </div>

          <div className="space-y-4">
            <details className="group bg-gray-50/50 rounded-xl border border-gray-200 overflow-hidden cursor-pointer open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-5 font-semibold text-gray-900 group-open:text-[#0075B6]">
                What is a Photo Colorimeter and how does it determine liquid solution concentration?
                <span className="transition duration-300 group-open:rotate-90 text-gray-400 group-open:text-[#0075B6]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-600 pt-2 border-t border-gray-100 leading-relaxed">
                A Photo Colorimeter (commonly known as a Digital Photo Colorimeter, Photoelectric Colorimeter, Colorimeter, or Lab Colorimeter) is a light-absorption analytical instrument that measures the concentration of known solutes in colored solutions. It passes light of a specific complementary wavelength through a liquid sample contained in an optical test tube or cuvette. A sensitive silicon photodetector on the other side quantifies how much light is absorbed by the colored compound and how much is transmitted, translating the electrical signal into direct Optical Density (Absorbance) or concentration values based on the Beer-Lambert Law.
              </div>
            </details>
            
            <details className="group bg-gray-50/50 rounded-xl border border-gray-200 overflow-hidden cursor-pointer open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-5 font-semibold text-gray-900 group-open:text-[#0075B6]">
                How does the Beer-Lambert Law govern colorimetric quantitative analysis?
                <span className="transition duration-300 group-open:rotate-90 text-gray-400 group-open:text-[#0075B6]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-600 pt-2 border-t border-gray-100 leading-relaxed">
                The Beer-Lambert Law states that the absorbance (A) of monochromatic light passing through an absorbing solution is directly proportional to both the concentration (c) of the absorbing solute and the optical path length (l) of the sample container: A = ε·l·c (where ε is molar absorptivity). By holding path length constant (e.g., standard 10 mm cuvette) and choosing the optimal complementary wavelength, absorbance increases linearly with concentration, enabling quick and accurate quantitative analysis using a single standard or standard curve.
              </div>
            </details>

            <details className="group bg-gray-50/50 rounded-xl border border-gray-200 overflow-hidden cursor-pointer open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-5 font-semibold text-gray-900 group-open:text-[#0075B6]">
                What is the role of the 8 optical glass filters (400 to 700 nm) on the filter wheel?
                <span className="transition duration-300 group-open:rotate-90 text-gray-400 group-open:text-[#0075B6]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-600 pt-2 border-t border-gray-100 leading-relaxed">
                To achieve maximum sensitivity, a colorimeter must test a sample using its complementary color wavelength (the wavelength at which the colored solute absorbs the most light). The Model ACM-PC-800 features 8 standard narrow-band optical filters mounted on an indexed rotary disc: 400 nm (violet), 420 nm (violet-blue), 480 nm (blue), 520 nm (blue-green), 540 nm (green), 570 nm (yellow-green), 620 nm (orange), and 680 nm (red). For instance, a yellow or amber liquid (like urinary bilirubin or chromate) strongly absorbs blue light, so a 420 nm or 480 nm filter is selected.
              </div>
            </details>

            <details className="group bg-gray-50/50 rounded-xl border border-gray-200 overflow-hidden cursor-pointer open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-5 font-semibold text-gray-900 group-open:text-[#0075B6]">
                What are the key operational differences between a Photo Colorimeter and a Spectrophotometer?
                <span className="transition duration-300 group-open:rotate-90 text-gray-400 group-open:text-[#0075B6]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-600 pt-2 border-t border-gray-100 leading-relaxed">
                Both instruments operate on light absorption, but they differ in optical dispersion. A Photo Colorimeter uses a set of 8 discrete optical bandpass filters to isolate fixed wavelength bands across the visible spectrum (400–700 nm). In contrast, a Spectrophotometer utilizes a diffraction grating or prism monochromator to continuously scan and isolate any individual nanometer wavelength (e.g., 340 to 960 nm or UV-Vis 190–1100 nm). A colorimeter is significantly more rugged, cost-effective, and straightforward for routine water testing (chlorine, iron, phosphate) and clinical assays.
              </div>
            </details>

            <details className="group bg-gray-50/50 rounded-xl border border-gray-200 overflow-hidden cursor-pointer open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-5 font-semibold text-gray-900 group-open:text-[#0075B6]">
                How is a digital photo colorimeter zeroed and calibrated before testing?
                <span className="transition duration-300 group-open:rotate-90 text-gray-400 group-open:text-[#0075B6]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-600 pt-2 border-t border-gray-100 leading-relaxed">
                Zeroing is quick and dependable: the operator selects the appropriate optical filter for the assay, inserts a cuvette containing deionized water or a reagent blank (all chemical reagents except the colored analyte), and turns the smooth multi-turn zero-adjustment knob until the digital display reads 0.000 Abs (or 100% T). Next, a certified concentration standard solution is placed in the chamber to establish the calibration factor (K-factor). Unknown samples can then be analyzed instantaneously without recalibration.
              </div>
            </details>

            <details className="group bg-gray-50/50 rounded-xl border border-gray-200 overflow-hidden cursor-pointer open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-5 font-semibold text-gray-900 group-open:text-[#0075B6]">
                What accessories, cuvettes, warranty, and technical support are supplied by AN Global Services?
                <span className="transition duration-300 group-open:rotate-90 text-gray-400 group-open:text-[#0075B6]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </span>
              </summary>
              <div className="px-5 pb-5 text-gray-600 pt-2 border-t border-gray-100 leading-relaxed">
                AN Global Services delivers complete turnkey equipment packages, including the digital photo colorimeter console with built-in 8-filter disc, matched set of 5 optical glass test tubes / cuvettes (10 mm path length), light-shielded test chamber cap, spare halogen/tungsten lamp, vinyl dust cover, operation manual, optional NABL-traceable calibration certification, and an all-inclusive 1-year warranty backed by nationwide technical support.
              </div>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}
