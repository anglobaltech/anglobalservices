import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Settings, CheckCircle2 } from "lucide-react";
import EquipmentList from "./EquipmentList";

export const metadata = {
  title: "Premium Industrial Equipments & Machinery",
  description: "Explore our world-class industrial equipments, autoclaves, centrifuges, and lab machinery. High-precision, durable, and globally certified equipment for your manufacturing and testing needs.",
  keywords: "industrial equipments, laboratory machinery, autoclaves, centrifuges, industrial balances, AN Global Services equipments",
  alternates: {
    canonical: "https://www.anglobalservices.com/equipments-and-machinery",
  },
  openGraph: {
    title: "Premium Industrial Equipments & Machinery | AN Global Services",
    description: "Explore our world-class industrial equipments, autoclaves, centrifuges, and lab machinery. High-precision, durable, and globally certified equipment for your manufacturing and testing needs.",
    url: "https://www.anglobalservices.com/equipments-and-machinery",
    siteName: "AN Global Services",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Industrial Equipments & Machinery",
    description: "Explore our world-class industrial equipments, autoclaves, centrifuges, and lab machinery. High-precision, durable, and globally certified equipment for your manufacturing and testing needs.",
  },
};

const equipments = [
  // --- REFRIGERATED CENTRIFUGES ---
  {
    title: "Bench Top High Speed Refrigerated Centrifuge",
    slug: "bench-top-high-speed-refrigerated-centrifuge",
    category: "Refrigerated",
    image: "/equipment/centrifuge/bench-top-high-speed-refrigerated-centrifuge.webp",
    excerpt: "Precision high-speed refrigerated benchtop centrifuge with CFC-free cooling for molecular biology and clinical research."
  },
  {
    title: "Bench Top High Speed Micro Refrigerated Centrifuge",
    slug: "bench-top-high-speed-micro-refrigerated-centrifuge",
    category: "Refrigerated",
    image: "/equipment/centrifuge/bench-top-high-speed-micro-refrigerated-centrifuge.webp",
    excerpt: "High-speed refrigerated microcentrifuge designed for nucleic acid extraction, protein isolation, and PCR temperature stability."
  },
  {
    title: "Bench Top Low Speed Refrigerated Centrifuge",
    slug: "bench-top-low-speed-refrigerated-centrifuge",
    category: "Refrigerated",
    image: "/equipment/centrifuge/bench-top-low-speed-refrigerated-centrifuge.webp",
    excerpt: "Low-speed refrigerated centrifuge engineered for gentle blood component separation, cell cultures, and clinical diagnostics."
  },
  {
    title: "Bench Top Large Capacity Refrigerated Centrifuge",
    slug: "bench-top-large-capacity-refrigerated-centrifuge",
    category: "Refrigerated",
    image: "/equipment/centrifuge/bench-top-large-capacity-refrigerated-centrifuge.webp",
    excerpt: "High-throughput refrigerated centrifuge accommodating large-volume sample processing with rapid pre-cooling protocols."
  },
  {
    title: "Bench Top Low Capacity Refrigerated Centrifuge",
    slug: "bench-top-low-capacity-refrigerated-centrifuge",
    category: "Refrigerated",
    image: "/equipment/centrifuge/bench-top-low-capacity-refrigerated-centrifuge.webp",
    excerpt: "Compact refrigerated benchtop centrifuge offering energy-efficient thermal stability for routine clinical and academic separation."
  },

  // --- PROGRAMMABLE CENTRIFUGES ---
  {
    title: "Programmable High Speed Refrigerated Centrifuge",
    slug: "programmable-high-speed-refrigerated-centrifuge",
    category: "Full Programmable",
    image: "/equipment/centrifuge/programmable-high-speed-refrigerated-centrifuge.webp",
    excerpt: "Advanced programmable features with precise temperature control for sensitive biological samples."
  },
  {
    title: "Programmable Large Capacity Refrigerated Centrifuge",
    slug: "programmable-large-capacity-refrigerated-centrifuge",
    category: "Full Programmable",
    image: "/equipment/centrifuge/programmable-large-capacity-refrigerated-centrifuge.webp",
    excerpt: "Large capacity refrigerated centrifuge ideal for high-throughput blood and biological processing."
  },

  // --- INDUSTRIAL CENTRIFUGES ---
  {
    title: "Table Top Oil Test Centrifuge",
    slug: "table-top-oil-test-centrifuge",
    category: "Industrial Centrifuge",
    image: "/equipment/centrifuge/table-top-oil-test-centrifuge.webp",
    excerpt: "Specialized for petroleum and oil testing applications, meeting stringent ASTM industry standards."
  },
  {
    title: "Table Top Dairy Test Centrifuge",
    slug: "table-top-dairy-test-centrifuge",
    category: "Industrial Centrifuge",
    image: "/equipment/centrifuge/table-top-dairy-test-centrifuge.webp",
    excerpt: "Specialized centrifuge for accurate dairy product testing and fat analysis."
  },

  // --- NON-REFRIGERATED CENTRIFUGES ---
  {
    title: "Bench Top High Speed Centrifuge",
    slug: "bench-top-high-speed-centrifuge",
    category: "Non Refrigerated",
    image: "/equipment/centrifuge/bench-top-high-speed-centrifuge.webp",
    excerpt: "High-performance benchtop centrifuge for precise separation in laboratory and industrial applications."
  },
  {
    title: "Bench Top High Speed Micro Centrifuge",
    slug: "bench-top-high-speed-micro-centrifuge",
    category: "Non Refrigerated",
    image: "/equipment/centrifuge/bench-top-high-speed-micro-centrifuge.webp",
    excerpt: "Compact and powerful micro centrifuge designed for quick spin-downs and micro-volume protocols."
  },
  {
    title: "Bench Top Low Capacity Centrifuge",
    slug: "bench-top-low-capacity-centrifuge",
    category: "Non Refrigerated",
    image: "/equipment/centrifuge/bench-top-low-capacity-centrifuge.webp",
    excerpt: "Ideal for routine low-volume separation tasks with precise control and compact design."
  },
  {
    title: "Bench Top Large Capacity Centrifuge",
    slug: "bench-top-large-capacity-centrifuge",
    category: "Non Refrigerated",
    image: "/equipment/centrifuge/bench-top-large-capacity-centrifuge.webp",
    excerpt: "Handle high-volume samples efficiently with our large capacity benchtop centrifuge."
  },
  {
    title: "Bench Top Low Speed Centrifuge",
    slug: "bench-top-low-speed-centrifuge",
    category: "Non Refrigerated",
    image: "/equipment/centrifuge/bench-top-low-speed-centrifuge.webp",
    excerpt: "Reliable low-speed centrifuge designed for clinical diagnostics and basic cellular separation."
  },

  // --- PATHOLOGICAL CENTRIFUGES ---
  {
    title: "Bench Top Filtration Centrifuge",
    slug: "bench-top-filtration-centrifuge",
    category: "Pathological",
    image: "/equipment/centrifuge/bench-top-filtration-centrifuge.webp",
    excerpt: "Specialized filtration centrifuge engineered for rapid particulate recovery and precise analytical filtering protocols."
  },
  {
    title: "Bench Top Urine Sedimentation Centrifuge",
    slug: "bench-top-urine-sedimentation-centrifuge",
    category: "Pathological",
    image: "/equipment/centrifuge/bench-top-urine-sedimentation-centrifuge.webp",
    excerpt: "Calibrated low-speed sedimentation centrifuge designed for clinical urinalysis and sediment preparation without cell distortion."
  },
  {
    title: "Cell Smear Centrifuge",
    slug: "cell-smear-centrifuge",
    category: "Pathological",
    image: "/equipment/centrifuge/cell-smear-centrifuge.webp",
    excerpt: "Advanced cyto-centrifuge producing uniform monolayer cellular smears for cytology, oncology, and histological evaluation."
  },
  {
    title: "Immunity Blood Centrifuge",
    slug: "immunity-blood-centrifuge",
    category: "Pathological",
    image: "/equipment/centrifuge/immunity-blood-centrifuge.webp",
    excerpt: "Specialized for blood bank immunohematology, antibody screening, blood grouping, and cross-matching tests."
  },
  {
    title: "Micro-Haematocrit Centrifuge",
    slug: "micro-haemocrit-centrifuge",
    category: "Pathological",
    image: "/equipment/centrifuge/micro-haemocrit-centrifuge.webp",
    excerpt: "High-speed capillary tube centrifuge for rapid, accurate determination of blood haematocrit (PCV) values."
  },

  // --- AUTOCLAVES & STERILIZERS ---
  {
    title: "Biomedical Waste Pulsation Vacuum Sterilizer",
    slug: "biomedical-waste-pulsation-vacuum-sterilizer",
    category: "Autoclave",
    image: "/equipment/autoclave/biomedical-waste-pulsation-vacuum-sterilizer.webp",
    excerpt: "State-of-the-art sterilization technology for safe and efficient biomedical waste management."
  },
  {
    title: "Cement Autoclave",
    slug: "cement-autoclave",
    category: "Autoclave",
    image: "/equipment/autoclave/cement-autoclave.webp",
    excerpt: "Specifically engineered for testing the soundness of cement in construction material labs."
  },
  {
    title: "Horizontal Autoclave Cylindrical",
    slug: "horizontal-autoclave-cylindrical",
    category: "Autoclave",
    image: "/equipment/autoclave/horizontal-autoclave-cylindrical.webp",
    excerpt: "Durable cylindrical horizontal autoclave designed for consistent, high-pressure sterilization."
  },
  {
    title: "Horizontal Rectangular Autoclave",
    slug: "horizontal-rectangular-autoclave",
    category: "Autoclave",
    image: "/equipment/autoclave/horizontal-rectangular-autoclave.webp",
    excerpt: "Heavy-duty rectangular autoclave designed for bulk sterilization in hospitals and labs."
  },
  {
    title: "Portable Autoclave",
    slug: "portable-autoclave",
    category: "Autoclave",
    image: "/equipment/autoclave/portable-autoclave.webp",
    excerpt: "Compact and easy-to-use portable sterilization unit for small clinics and mobile testing."
  },
  {
    title: "Vertical Autoclave Triple Walled",
    slug: "vertical-autoclave-triple-walled",
    category: "Autoclave",
    image: "/equipment/autoclave/vertical-autoclave-triple-walled.webp",
    excerpt: "Triple-walled construction for superior heat retention and maximum sterilization efficiency."
  },
  {
    title: "Vertical Autoclave Deluxe",
    slug: "vertical-autoclave-deluxe",
    category: "Autoclave",
    image: "/equipment/autoclave/vertical-autoclave-deluxe.webp",
    excerpt: "Premium vertical autoclave featuring advanced digital controls and enhanced safety mechanisms."
  },
  {
    title: "Vertical Autoclave Economy",
    slug: "vertical-autoclave-economy",
    category: "Autoclave",
    image: "/equipment/autoclave/vertical-autoclave-economy.webp",
    excerpt: "Cost-effective vertical sterilization solution without compromising on safety or performance."
  },

  // --- LAB BALANCES ---
  {
    title: "Chemical Balance",
    slug: "chemical-balance",
    category: "Lab Balances",
    image: "/equipment/lab-balances/chemical-balance.webp",
    excerpt: "Precision chemical balance engineered for exact formulations in pharmaceutical and chemical labs."
  },
  {
    title: "Electronic Platform Balance",
    slug: "electronic-platform-balance",
    category: "Lab Balances",
    image: "/equipment/lab-balances/electronic-platform-balance.webp",
    excerpt: "High-capacity electronic weighing platform for robust industrial material measurement."
  },
  {
    title: "Electronic Top Loading Balance",
    slug: "electronic-top-loading-balance",
    category: "Lab Balances",
    image: "/equipment/lab-balances/electronic-top-loading-balance.webp",
    excerpt: "Accurate and reliable top-loading balance for everyday laboratory and industrial weighing."
  },
  {
    title: "Infrared Moisture Balance",
    slug: "infrared-moisture-balance",
    category: "Lab Balances",
    image: "/equipment/lab-balances/infrared-moisture-balance.webp",
    excerpt: "Rapid and precise moisture determination using advanced infrared heating technology."
  },
  {
    title: "Physical Balance",
    slug: "physical-balance",
    category: "Lab Balances",
    image: "/equipment/lab-balances/physical-balance.webp",
    excerpt: "Traditional, highly sensitive physical balance for precise analytical and academic weighing."
  },

  // --- LABORATORY SHAKING MACHINES ---
  {
    title: "Rotary Flask Shaker",
    slug: "rotary-flask-shaker",
    category: "Laboratory Shaking Machine",
    image: "/equipment/laboratory-shaking-machine-manufacturer-products/rotary-flask-shaker.webp",
    excerpt: "Heavy-duty orbital rotary flask shaker (flask agitator) with universal clamps for microbiology, cell culture, and chemical dissolution."
  },
  {
    title: "Gyratory Sieve Shaker",
    slug: "gyratory-sieve-shaker",
    category: "Laboratory Shaking Machine",
    image: "/equipment/laboratory-shaking-machine-manufacturer-products/gyratory-sieve-shaker.webp",
    excerpt: "Planetary orbital gyratory motion (280–320 RPM) for 200mm & 300mm sieves complying with ASTM C136 & IS 2720."
  },
  {
    title: "Rotap Sieve Shaker",
    slug: "rotap-sieve-shaker",
    category: "Laboratory Shaking Machine",
    image: "/equipment/laboratory-shaking-machine-manufacturer-products/rotap-sieve-shaker.webp",
    excerpt: "Circular horizontal motion and mechanical hammer tapping conforming to ASTM E11 & ISO 3310 particle size analysis."
  },
  {
    title: "Kahn Reciprocating Shaking Machine",
    slug: "kahn-reciprocating-shaking-machine",
    category: "Laboratory Shaking Machine",
    image: "/equipment/laboratory-shaking-machine-manufacturer-products/kahn-reciprocating-shaking-machine.webp",
    excerpt: "Linear reciprocating back-and-forth serological agitation for Kahn test tube racks, bottles, and chemical extraction."
  },
  {
    title: "Magnetic Shaker",
    slug: "magnetic-shaker",
    category: "Laboratory Shaking Machine",
    image: "/equipment/laboratory-shaking-machine-manufacturer-products/magnetic-shaker.webp",
    excerpt: "Precision magnetic stirrer and shaker with stepless RPM speed control and chemical-resistant top plate."
  },
  {
    title: "Table Top Sieve Shaker",
    slug: "table-top-sieve-shaker",
    category: "Laboratory Shaking Machine",
    image: "/equipment/laboratory-shaking-machine-manufacturer-products/table-top-sieve-shaker.webp",
    excerpt: "Compact electromagnetic 3D vibratory particle sizing machine with digital amplitude control for benchtop labs."
  },
  {
    title: "Universal Shaking Machine",
    slug: "universal-shaking-machine",
    category: "Laboratory Shaking Machine",
    image: "/equipment/laboratory-shaking-machine-manufacturer-products/universal-shaking-machine.webp",
    excerpt: "Heavy-duty dual-action orbital and linear reciprocal shaker with adjustable universal platform clamps."
  },
  {
    title: "Vortex Shaker",
    slug: "vortex-shaker",
    category: "Laboratory Shaking Machine",
    image: "/equipment/laboratory-shaking-machine-manufacturer-products/vortex-shaker.webp",
    excerpt: "High-speed 3000 RPM touch and continuous orbital vortex mixer for tubes, vials, and microplates."
  },
  {
    title: "Wagner Shaking Machine",
    slug: "wagner-shaking-machine",
    category: "Laboratory Shaking Machine",
    image: "/equipment/laboratory-shaking-machine-manufacturer-products/wagner-shaking-machine.webp",
    excerpt: "360° vertical end-over-end rotary bottle agitator for soil leaching, sediment extraction, and mineral assaying."
  },
  {
    title: "Wet Sieve Shaker",
    slug: "wet-sieve-shaker",
    category: "Laboratory Shaking Machine",
    image: "/equipment/laboratory-shaking-machine-manufacturer-products/wet-sieve-shaker.webp",
    excerpt: "Specialized wet sieving apparatus with continuous water spray nozzles and drainage for clay and fine aggregates."
  },
  {
    title: "Wrist Action Shaking Machine",
    slug: "wrist-action-shaking-machine",
    category: "Laboratory Shaking Machine",
    image: "/equipment/laboratory-shaking-machine-manufacturer-products/wrist-action-shaking-machine.webp",
    excerpt: "Simulates human wrist-swirling action for up to 8 separatory funnels and Erlenmeyer flasks in solvent extractions."
  },

  // --- MICROSCOPES ---
  {
    title: "Trinocular Microscope",
    slug: "trinocular-microscope",
    category: "Microscopes",
    image: "/microscopes/trinocular-microscope.webp",
    excerpt: "Dual ocular viewing with dedicated vertical digital camera phototube and infinity plan achromatic optics."
  },
  {
    title: "Binocular Microscope",
    slug: "binocular-microscope",
    category: "Microscopes",
    image: "/equipment/microscopes/binocular-microscope.webp",
    excerpt: "High-resolution ergonomic Siedentopf dual-eyepiece compound laboratory microscope for clinical diagnostics."
  },
  {
    title: "Monocular Microscope",
    slug: "monocular-microscope",
    category: "Microscopes",
    image: "/microscopes/monocular-microscope.webp",
    excerpt: "Durable 45° inclined educational laboratory microscope with 40x–1000x magnification and cordless rechargeable LED."
  },
  {
    title: "Tissue Culture Microscope",
    slug: "tissue-culture-microscope",
    category: "Microscopes",
    image: "/equipment/microscopes/tissue-culture-microscope.webp",
    excerpt: "Inverted tissue culture microscope with long working distance optics for petri dishes and cell culture flasks."
  },
  {
    title: "Stereoscopic Zoom Binocular Microscope",
    slug: "stereoscopic-zoom-binocular-microscope",
    category: "Microscopes",
    image: "/microscopes/stereoscopic-zoom-binocular-microscope.webp",
    excerpt: "Continuous 7X–45X stereo zoom 3D inspection microscope with incident and transmitted dual illumination."
  },
  {
    title: "Projection Microscope",
    slug: "projection-microscope",
    category: "Microscopes",
    image: "/microscopes/projection-microscope.webp",
    excerpt: "Large 150mm/200mm circular projection screen microscope for group demonstration and institutional teaching."
  },

  // --- TESTING & MANUFACTURING EQUIPMENT ---
  {
    title: "Toys Testing & Inspection Equipment",
    slug: "equipmentfortoy",
    category: "Testing Equipment",
    image: "/equipment/toys-testing/toys-testing-lab.jpg",
    excerpt: "Comprehensive testing equipment to ensure toy safety and compliance with IS 9873 standards."
  },
  {
    title: "Gold Testing Equipment for BIS Hallmarking",
    slug: "equipmentforgold",
    category: "Testing Equipment",
    image: "/equipment/gold-testing/xrf-testing-machine.jpg",
    excerpt: "High-precision gold testing and assaying equipment for authentic BIS hallmarking centers."
  },
  {
    title: "Footwear Testing Equipment",
    slug: "equipmentforfootwear",
    category: "Testing Equipment",
    image: "/equipment/footwear-testing/footwear-testing.jpg",
    excerpt: "Advanced testing machinery for verifying footwear durability, heat resistance, and BIS compliance."
  },
  {
    title: "Laser Soldering Machine",
    slug: "eqipmentsforleaser",
    category: "Manufacturing Equipment",
    image: "/equipment/soldering-machine/jewellery-laser-soldering-machine.jpg",
    excerpt: "High-precision laser soldering solutions for jewellery, electronics, and medical device manufacturing."
  },
  {
    title: "Solar Panel Testing & Inspection Equipment",
    slug: "eqipmentforsolar",
    category: "Testing Equipment",
    image: "/equipment/solar-testing/solar-panel-testing.png",
    excerpt: "Essential testing machinery for solar panels to guarantee performance and regulatory compliance."
  },

  // --- MOISTURE METERS ---
  {
    title: "Flour Moisture Meter",
    slug: "flour-moisture-meter",
    category: "Moisture Meter",
    image: "/equipment/moisture-meter/flour-moisture-meter.webp",
    excerpt: "Digital microprocessor-based flour moisture meter with automatic temperature compensation for wheat flour, atta, maida, and food powders."
  },
  {
    title: "Grain Moisture Meter",
    slug: "grain-moisture-meter",
    category: "Moisture Meter",
    image: "/equipment/moisture-meter/grain-moisture-meter.webp",
    excerpt: "Rapid multi-grain moisture tester for paddy, wheat, corn, pulses, and oilseeds with digital LCD readout."
  },
  {
    title: "Hay Moisture Meter",
    slug: "hay-moisture-meter",
    category: "Moisture Meter",
    image: "/equipment/moisture-meter/hay-moisture-meter.webp",
    excerpt: "Rugged probe-style moisture analyzer for baled hay, straw, forage, and animal silage quality control."
  },
  {
    title: "Red Pepper Moisture Meter",
    slug: "red-pepper-moisture-meter",
    category: "Moisture Meter",
    image: "/equipment/moisture-meter/red-pepper-moisture-meter.webp",
    excerpt: "Specialized moisture content tester for whole, crushed, and powdered dried red chilies and spices."
  },
  {
    title: "Seed Moisture Meter",
    slug: "seed-moisture-meter",
    category: "Moisture Meter",
    image: "/equipment/moisture-meter/seed-moisture-meter.webp",
    excerpt: "Non-destructive digital seed moisture analyzer for seed testing laboratories and certified seed growers."
  },
  {
    title: "Soil Moisture Meter",
    slug: "soil-moisture-meter",
    category: "Moisture Meter",
    image: "/equipment/moisture-meter/soil-moisture-meter.webp",
    excerpt: "Direct soil moisture and temperature measurement probe for agricultural research and field agronomy."
  },
  {
    title: "Tobacco Moisture Meter",
    slug: "tobacco-moisture-meter",
    category: "Moisture Meter",
    image: "/equipment/moisture-meter/tobacco-moisture-meter.webp",
    excerpt: "Rapid electronic moisture analyzer for green, cured, and processed tobacco leaf bundles."
  },
  {
    title: "Wood Moisture Meter",
    slug: "wood-moisture-meter",
    category: "Moisture Meter",
    image: "/equipment/moisture-meter/wood-moisture-meter.webp",
    excerpt: "Dual-pin digital moisture detector for timber, lumber, plywood, and woodworking moisture verification."
  },
  {
    title: "Conductivity Meter Table Model",
    slug: "conductivity-meter-table-model",
    category: "Water Testing",
    image: "/equipment/water-testing-equipments/conductivity-meter-table-model.webp",
    excerpt: "Digital benchtop conductivity, TDS, and salinity meter with automatic temperature compensation for laboratory and industrial water analysis."
  },
  {
    title: "Digital Nephelometer",
    slug: "digital-nephelometer",
    category: "Water Testing",
    image: "/equipment/water-testing-equipments/digital-nephelometer.webp",
    excerpt: "Digital nephelometric turbidity meter (0–1000 NTU) using 90° scattered light detection for water clarity and suspended solids determination."
  },
  {
    title: "Digital Spectrophotometer",
    slug: "digital-spectrophotometer",
    category: "Water Testing",
    image: "/equipment/water-testing-equipments/digital-spectrophotometer.webp",
    excerpt: "Microprocessor-based digital visible spectrophotometer (340–960 nm) with 4-cell holder for chemical, environmental, and water testing."
  },
  {
    title: "Dissolved Oxygen Meter",
    slug: "dissolved-oxygen-meter",
    category: "Water Testing",
    image: "/equipment/water-testing-equipments/dissolved-oxygen-meter.webp",
    excerpt: "High-accuracy digital dissolved oxygen analyzer with automatic temperature, salinity, and barometric compensation for water and wastewater testing."
  },
  {
    title: "Ion Specific Meter",
    slug: "ion-specific-meter",
    category: "Water Testing",
    image: "/equipment/water-testing-equipments/ion-specific-meter.webp",
    excerpt: "Microprocessor-based digital Ion Selective Electrode (ISE) meter with direct concentration readout (ppm, mg/L, mol/L), 2 to 5-point calibration, and ATC."
  },
  {
    title: "pH Meter Digital Table Model",
    slug: "ph-meter-digital-table-model",
    category: "Water Testing",
    image: "/equipment/water-testing-equipments/ph-meter-digital-table-model.webp",
    excerpt: "Precision benchtop digital pH & mV analyzer (0.00–14.00 pH, ±1999.9 mV) with automatic temperature compensation (ATC) and articulated stand."
  },
  {
    title: "pH Meter MP Based Table Model",
    slug: "ph-meter-mp-based-table-model",
    category: "Water Testing",
    image: "/equipment/water-testing-equipments/ph-meter-mp-based-table-model.webp",
    excerpt: "Advanced microprocessor-controlled benchtop pH & mV meter with 0.001 pH resolution, 5-point calibration, GLP data logging, and ATC."
  },
  {
    title: "Photo Colorimeter",
    slug: "photo-colorimeter",
    category: "Water Testing",
    image: "/equipment/water-testing-equipments/photo-colorimeter.webp",
    excerpt: "High-stability digital photoelectric colorimeter with 8 optical filters (400–700 nm) for solution absorbance, transmittance, and concentration."
  },
  {
    title: "Water and Soil Analysis Kit",
    slug: "water-soil-analysis-kit",
    category: "Water Testing",
    image: "/equipment/water-testing-equipments/water-soil-analysis-kit.webp",
    excerpt: "Portable multi-parameter field analysis kit testing pH, conductivity, TDS, DO, salinity, ORP, and temperature with battery-cum-mains operation."
  }
];

export default function EquipmentsAndMachinery() {
  return (
    <main className="w-full bg-gray-50 min-h-screen">
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full bg-[#051c35] overflow-hidden">
        <div className="flex w-full">
          <div className="w-full shrink-0 relative">
            <div className="grid grid-cols-1 grid-rows-1 w-full max-w-[2000px] mx-auto">

              {/* IMAGE LAYER */}
              <div className="col-start-1 row-start-1 w-full relative flex items-start">
                <img
                  src="/equipments-and-machinery-dash-image.webp"
                  alt="Premium Industrial Equipments & Machinery"
                  className="w-full h-full object-cover object-left sm:h-auto sm:object-contain block min-h-[450px] sm:min-h-0"
                />
                <div className="absolute inset-0 bg-black/5"></div>
              </div>

              {/* TEXT CONTENT LAYER */}
              <div className="col-start-1 row-start-1 relative z-10 w-full flex items-center">
                <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 py-8 sm:py-1 md:px-4 md:py-1 xl:py-6 lg:px-8 2xl:px-12">
                  <div className="w-full sm:w-[50%] md:w-[36%] lg:w-[38.5%] lg:-ml-4 lg:-mt-8 xl:-mt-8 2xl:mt-0 xl:w-[38%] xl:-ml-8 2xl:w-[34%] 2xl:-ml-0 xl:max-w-[515px] 2xl:max-w-[610px]">
                    <h1 className="text-[26px] leading-tight sm:text-[14px] md:text-[18px] lg:text-[24px] xl:text-[36px] 2xl:text-[42px] font-black text-[#0a192f] md:leading-tight mb-3 sm:mb-1 md:mb-2 lg:mb-2 xl:mb-4 2xl:mb-6 tracking-tight">
                      <span className="whitespace-normal sm:whitespace-nowrap drop-shadow-xs">Premium Industrial</span> <br className="hidden sm:block" />
                      <span className="relative inline-flex items-center bg-gradient-to-r from-white/95 via-white/90 to-sky-50/90 backdrop-blur-md px-2.5 sm:px-1.5 md:px-2 xl:px-3.5 2xl:px-4 py-1 sm:py-0.5 md:py-0.5 lg:py-1 xl:py-1.5 2xl:py-2 rounded-lg sm:rounded-md md:rounded-lg xl:rounded-xl mt-2 sm:mt-0.5 md:mt-1 lg:mt-1 xl:mt-2 2xl:mt-3 text-[14px] sm:text-[9px] md:text-[11px] lg:text-[16px] xl:text-[24px] 2xl:text-[30px] whitespace-normal sm:whitespace-nowrap border border-[#0075B6]/25 shadow-[0_4px_20px_-3px_rgba(0,117,182,0.22)]">
                        <span className="bg-gradient-to-r from-[#0075B6] via-[#0085cc] to-[#005a8f] bg-clip-text text-transparent font-black drop-shadow-[0_1px_1px_rgba(0,117,182,0.15)]">
                          Equipments & Machinery
                        </span>
                      </span>
                    </h1>

                    <div className="relative mb-5 sm:mb-1.5 md:mb-3 lg:mb-3 xl:mb-6 2xl:mb-10 w-full group">
                      <div className="relative bg-transparent sm:bg-white/[0.04] hover:bg-white/[0.08] border border-white/60 sm:border-white/40 shadow-xs p-3 sm:p-1.5 md:p-2 lg:p-2.5 xl:px-4.5 xl:py-3.5 2xl:px-6 2xl:py-5 rounded-xl md:rounded-2xl transition-all duration-300 overflow-hidden border-l-3 sm:border-l-2 md:border-l-3 border-l-[#0075B6]">
                        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#0075B6]/30 to-transparent pointer-events-none"></div>
                        <p className="text-slate-800 font-semibold sm:font-medium text-[13px] sm:text-[7.5px] md:text-[10px] lg:text-[13px] xl:text-[15px] 2xl:text-[17.5px] leading-relaxed sm:leading-tight md:leading-snug lg:leading-relaxed">
                          Empower your production facility with our comprehensive range of state-of-the-art industrial machinery. We supply top-tier, globally certified testing and manufacturing equipment engineered for rigorous compliance, exceptional accuracy, uncompromised safety, and maximum operational efficiency across all major industrial sectors.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-row flex-nowrap items-center gap-2 sm:gap-1 md:gap-2 lg:gap-3 xl:gap-4 2xl:gap-5 mb-4 sm:mb-1.5 md:mb-3 lg:mb-3 xl:mb-6 2xl:mb-10 overflow-visible">
                      <Link
                        href="/contact-us"
                        className="group bg-gradient-to-r from-[#0a192f] via-[#0f2d52] to-[#0075B6] hover:from-[#0075B6] hover:to-[#005a8f] text-white flex items-center justify-center gap-1 sm:gap-0.5 md:gap-1 lg:gap-1.5 flex-1 sm:flex-none px-4 py-2 sm:px-2 sm:py-0.5 md:px-3 md:py-1.5 lg:px-4.5 lg:py-2 xl:px-6 xl:py-3 2xl:px-8 2xl:py-3.5 rounded-lg md:rounded-xl font-bold transition-all duration-200 shadow-md shadow-blue-950/25 hover:shadow-cyan-600/30 hover:scale-[1.02] active:scale-[0.98] text-[13px] sm:text-[8px] md:text-[10px] lg:text-[13px] xl:text-[15px] 2xl:text-[17px] whitespace-nowrap border border-white/15"
                      >
                        <span>Contact Us</span>
                        <ArrowRight className="w-3.5 h-3.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 lg:w-3.5 lg:h-3.5 xl:w-4 xl:h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
                      </Link>
                      <Link
                        href="#equipment-list"
                        className="group bg-white/90 hover:bg-white text-[#0075B6] hover:text-[#005a8f] border border-[#0075B6]/30 hover:border-[#0075B6] backdrop-blur-md flex items-center justify-center gap-1 sm:gap-0.5 md:gap-1 lg:gap-1.5 flex-1 sm:flex-none px-4 py-2 sm:px-2 sm:py-0.5 md:px-3 md:py-1.5 lg:px-4.5 lg:py-2 xl:px-6 xl:py-3 2xl:px-8 2xl:py-3.5 rounded-lg md:rounded-xl font-bold transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] text-[13px] sm:text-[8px] md:text-[10px] lg:text-[13px] xl:text-[15px] 2xl:text-[17px] cursor-pointer whitespace-nowrap"
                      >
                        <span>Explore Equipment</span>
                      </Link>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-1 md:gap-1.5 lg:gap-2 xl:gap-2.5">
                      <div className="inline-flex items-center gap-1 sm:gap-0.5 md:gap-1 lg:gap-1.5 px-2.5 py-1 sm:px-1.5 sm:py-0.5 md:px-2 md:py-0.5 lg:px-2.5 lg:py-1 xl:px-3 xl:py-1.5 rounded-lg bg-white/85 hover:bg-white backdrop-blur-md border border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-800 transition-all">
                        <CheckCircle2 className="text-emerald-500 shrink-0 w-3.5 h-3.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 lg:w-3.5 lg:h-3.5 xl:w-4 xl:h-4" />
                        <span className="text-[11px] sm:text-[7px] md:text-[8.5px] lg:text-[11.5px] xl:text-[13.5px] 2xl:text-[15px] font-bold text-slate-800 whitespace-nowrap">High Precision</span>
                      </div>
                      <div className="inline-flex items-center gap-1 sm:gap-0.5 md:gap-1 lg:gap-1.5 px-2.5 py-1 sm:px-1.5 sm:py-0.5 md:px-2 md:py-0.5 lg:px-2.5 lg:py-1 xl:px-3 xl:py-1.5 rounded-lg bg-white/85 hover:bg-white backdrop-blur-md border border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-800 transition-all">
                        <CheckCircle2 className="text-emerald-500 shrink-0 w-3.5 h-3.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 lg:w-3.5 lg:h-3.5 xl:w-4 xl:h-4" />
                        <span className="text-[11px] sm:text-[7px] md:text-[8.5px] lg:text-[11.5px] xl:text-[13.5px] 2xl:text-[15px] font-bold text-slate-800 whitespace-nowrap">Globally Certified</span>
                      </div>
                      <div className="inline-flex items-center gap-1 sm:gap-0.5 md:gap-1 lg:gap-1.5 px-2.5 py-1 sm:px-1.5 sm:py-0.5 md:px-2 md:py-0.5 lg:px-2.5 lg:py-1 xl:px-3 xl:py-1.5 rounded-lg bg-white/85 hover:bg-white backdrop-blur-md border border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-800 transition-all">
                        <CheckCircle2 className="text-emerald-500 shrink-0 w-3.5 h-3.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 lg:w-3.5 lg:h-3.5 xl:w-4 xl:h-4" />
                        <span className="text-[11px] sm:text-[7px] md:text-[8.5px] lg:text-[11.5px] xl:text-[13.5px] 2xl:text-[15px] font-bold text-slate-800 whitespace-nowrap">Uncompromised Safety</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Listings Section (All Products 4-Column Grid) */}
      <section id="equipment-list" className="py-16 md:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 md:mb-7">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-3">Explore Our Machinery Catalog</h2>
            <div className="w-24 h-1 bg-[#0075B6] mx-auto rounded-full mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">Browse our comprehensive range of high-performance industrial, clinical, and laboratory equipment engineered for excellence.</p>
          </div>

          <EquipmentList equipments={equipments} />
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 border border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0a192f] mb-6">Why Choose Our Industrial Equipment & Machinery?</h2>
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-4 text-gray-700 leading-relaxed text-sm md:text-base">
                <p>
                  At <strong>AN Global Services</strong>, we pride ourselves on being the leading supplier of high-precision industrial machinery and laboratory equipment in India. Whether you are setting up a state-of-the-art testing facility or upgrading your manufacturing plant, our premium range of <Link href="/bench-top-high-speed-centrifuge" className="text-[#0075B6] hover:underline font-semibold">high-speed centrifuges</Link>, industrial-grade <Link href="/cement-autoclave" className="text-[#0075B6] hover:underline font-semibold">autoclaves</Link>, and digital balances guarantee uncompromised accuracy and longevity.
                </p>
                <p>
                  Our equipment strictly complies with international regulatory standards, ensuring seamless integration into ISO and BIS-certified environments. We don’t just supply machinery; we deliver complete operational confidence.
                </p>
              </div>
              <ul className="space-y-4">
                {[
                  "100% Certified & Compliant Machinery",
                  "Heavy-Duty Construction for Industrial Use",
                  "Advanced Programmable Testing Features",
                  "Comprehensive After-Sales Support & Calibration",
                  "End-to-End Installation & Setup Services"
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-800 font-medium text-sm md:text-base">
                    <CheckCircle2 className="text-green-500 shrink-0 mt-0.5" size={20} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
