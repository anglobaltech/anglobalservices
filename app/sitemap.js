import { db } from "@/src/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { foodIngredients } from "@/data/foodIngredients";

export const revalidate = 3600;

export default async function sitemap() {
  const baseUrl = "https://www.anglobalservices.com";
  const now = new Date();
  const frequentPages = new Set([
    "",
    "blogs",
    "latest-notifications",
    "news-updates",
    "careers",
  ]);

  const staticRoutes = [
    "",
    "aboutus",
    "adult-diaper",
    "apply-bis-certification",
    "baby-diaper",
    "bee-registration-services",
    "bench-top-filtration-centrifuge",
    "bench-top-high-speed-centrifuge",
    "bench-top-high-speed-micro-centrifuge",
    "bench-top-high-speed-micro-refrigerated-centrifuge",
    "bench-top-high-speed-refrigerated-centrifuge",
    "bench-top-large-capacity-centrifuge",
    "bench-top-large-capacity-refrigerated-centrifuge",
    "bench-top-low-capacity-centrifuge",
    "bench-top-low-capacity-refrigerated-centrifuge",
    "bench-top-low-speed-centrifuge",
    "bench-top-low-speed-refrigerated-centrifuge",
    "bench-top-urine-sedimentation-centrifuge",
    "binocular-microscope",
    "biomedical-waste-pulsation-vacuum-sterilizer",
    "bis-certification",
    "bis-crs-registration-electronic-products",
    "bis-isi-certification-metal-products",
    "bis-isi-mark-certification",
    "bis-isi-mark-certification-concrete-products",
    "bis-isi-mark-certification-electrical-electronics-products",
    "bis-isi-mark-certification-furniture-plywood",
    "bis-isi-mark-certification-hardware-products",
    "bis-isi-mark-certification-home-appliances-kitchen-products",
    "bis-isi-mark-certification-medical-products",
    "bis-isi-mark-certification-plastic-products",
    "bis-registration-for-solar-panels",
    "blogs",
    "blogs/bis-isi-mark-product-certificate-guide",
    "blogs/how-to-get-bis-crs-certification-for-electronic-products",
    "calibration-certificate",
    "careers",
    "cctv-and-ip-camera-manufacturing-plant-setup",
    "cell-smear-centrifuge",
    "cement-autoclave",
    "chemical-balance",
    "chemicals-petrochemicals",
    "conductivity-meter-table-model",
    "contact-us",
    "digital-nephelometer",
    "digital-spectrophotometer",
    "dissolved-oxygen-meter",
    "electronic-platform-balance",
    "electronic-top-loading-balance",
    "epr-registration-services",
    "eqipmentforsolar",
    "eqipmentsforleaser",
    "equipmentforfootwear",
    "equipmentforgold",
    "equipmentfortoy",
    "equipments-and-machinery",
    "flour-moisture-meter",
    "food-ingredients",
    "footwear",
    "footwear-testing-services",
    "foreign-manufacturers-certification-scheme-fmcs",
    "fssai-registration-services",
    "gem-registration-services",
    "gold-testing-services",
    "grain-moisture-meter",
    "gyratory-sieve-shaker",
    "hallmarking",
    "hay-moisture-meter",
    "horizontal-autoclave-cylindrical",
    "horizontal-rectangular-autoclave",
    "immunity-blood-centrifuge",
    "infrared-moisture-balance",
    "ion-specific-meter",
    "isi-products/isi-certificate-adjustable-steel-shelving-cabinets",
    "isi-products/isi-certificate-aluminium-alloy-tubes-for-irrigation-purposes-welded-tubes",
    "isi-products/isi-certificate-aluminium-and-aluminium-alloy-sheet-and-strip",
    "isi-products/isi-certificate-bayonet-lamp-holders-1258",
    "isi-products/isi-certificate-bottled-water-dispensers",
    "isi-products/isi-certificate-bunk-beds-17636",
    "isi-products/isi-certificate-deep-freezers",
    "isi-products/isi-certificate-domestic-electric-food-mixers",
    "isi-products/isi-certificate-domestic-gas-stove",
    "isi-products/isi-certificate-ec-grade-aluminium-rod-produced-by-continuous-casting-and-rolling",
    "isi-products/isi-certificate-for-wall-putty-17545",
    "isi-products/isi-certificate-furniture-beds",
    "isi-products/isi-certificate-furniture-storage-units",
    "isi-products/isi-certificate-furniture-tables-and-desks",
    "isi-products/isi-certificate-line-operated-three-phase-ac-motors",
    "isi-products/isi-certificate-medical-textile-bedsheet-and-pillow-cover",
    "isi-products/isi-certificate-plastics-bib-taps-pillar-taps-angle-stop-valves",
    "isi-products/isi-certificate-protective-two-wheelers-helmets",
    "isi-products/isi-certificate-pvc-insulated-cables-694",
    "isi-products/isi-certificate-safety-of-electric-toys-15644",
    "isi-products/isi-certificate-stainless-steel-butt-hinges",
    "isi-products/isi-certificate-stationary-storage-type-electric-water-heaters",
    "isi-products/isi-certificate-wrought-aluminium-and-aluminium-alloy-bars-rods",
    "isi-products/isi-certificate-wrought-aluminium-and-aluminium-alloy-plate",
    "isi-products/isi-certificate-wrought-aluminum-and-aluminum-alloys-wire-for-general-engineering-purposes",
    "isi-products/isi-certification-for-cpvc-pipes-for-potable-hot-and-cold-water-distribution-supplies-15778",
    "isi-products/isi-certification-for-disposable-surgical-rubber-gloves-13422",
    "isi-products/isi-certification-for-domestic-pressure-cookers-2347",
    "isi-products/isi-certification-for-electric-ceiling-type-fan-374",
    "isi-products/isi-certification-for-evaporative-air-coolers-desert-coolers-3315",
    "isi-products/isi-certification-for-high-density-polyethylene-pipes-for-sewerage-14333",
    "isi-products/isi-certification-for-injection-moulded-pvc-socket-fittings-7834",
    "isi-products/isi-certification-for-marine-plywood",
    "isi-products/isi-certification-for-non-pressure-upvc-pipes-15328",
    "isi-products/isi-certification-for-respiratory-protective-devices-filtering-half-masks-9473",
    "isi-products/isi-certification-for-steel-pipes-for-water-sewage-3589",
    "isi-products/isi-certification-for-steel-tubes-tubulars-part-1-1239",
    "isi-products/isi-certification-for-surgical-face-masks-16289",
    "isi-products/isi-certification-for-upvc-pipes-for-soil-and-waste-discharge-13592",
    "isi-products/isi-certification-for-upvc-pipes-for-water-supplies-4985",
    "isi-products/isi-certification-furniture-general-purpose-chairs-and-stools-17632",
    "isi-products/isi-certification-glazed-stoneware-pipes-651",
    "isi-products/isi-certification-high-density-polyethylene-pipes-4984",
    "isi-products/isi-certification-office-work-chair-17631",
    "isi-products/isi-certification-plugs-and-socket-outlets-1293",
    "isi-products/isi-certification-plywood-for-general-purposes",
    "isi-products/isi-certification-precast-concrete-pipes-458",
    "isi-products/isi-mark-certification-for-disposable-adult-diaper-17508",
    "isi-products/isi-mark-certification-for-sanitary-napkin-5405",
    "iso-certification-services",
    "it-services-and-solutions",
    "jewellery-registration",
    "kahn-reciprocating-shaking-machine",
    "laboratory-equipment-and-setup-services",
    "latest-notifications",
    "magnetic-shaker",
    "micro-haemocrit-centrifuge",
    "monocular-microscope",
    "msme-nsic-registration",
    "nabl-accreditation-services",
    "news-updates",
    "notifi_bolts_nuts_order",
    "notifications/aluminium-and-aluminium-alloy-products-qco-2026",
    "notifications/import-exemption-qco-dpiit-feb-2026",
    "notifications/import-exemption-qco-dpiit-feb-2026-so-776e",
    "ph-meter-digital-table-model",
    "ph-meter-mp-based-table-model",
    "photo-colorimeter",
    "physical-balance",
    "portable-autoclave",
    "programmable-high-speed-refrigerated-centrifuge",
    "programmable-large-capacity-refrigerated-centrifuge",
    "projection-microscope",
    "red-pepper-moisture-meter",
    "rotap-sieve-shaker",
    "rotary-flask-shaker",
    "sanitary-napkins",
    "seed-moisture-meter",
    "soil-moisture-meter",
    "solar-equipment",
    "solar-panel-plant-setup",
    "solar-panel-testing-services",
    "stereoscopic-zoom-binocular-microscope",
    "student-panel",
    "student-panel/electrical-training-and-testing",
    "student-panel/electronics-training-and-testing",
    "student-panel/mechanical-training-and-testing",
    "table-top-dairy-test-centrifuge",
    "table-top-oil-test-centrifuge",
    "table-top-sieve-shaker",
    "term-conditions",
    "tissue-culture-microscope",
    "tobacco-moisture-meter",
    "toys-testing-services",
    "trademark-registration-services",
    "training-services-national-international",
    "trinocular-microscope",
    "universal-shaking-machine",
    "vertical-autoclave-deluxe",
    "vertical-autoclave-economy",
    "vertical-autoclave-triple-walled",
    "vortex-shaker",
    "wagner-shaking-machine",
    "water-soil-analysis-kit",
    "wet-sieve-shaker",
    "wood-moisture-meter",
    "wpc-certification-services",
    "wrist-action-shaking-machine",
  ];

  const redirectedSlugs = new Set([
    "isi-certification-office-work-chair-17635",
    "isi-mark-certification-for-disposable-baby-diaper-17509",
    "isi-certificate-aluminium-and-aluminium-alloy-bare-foil-for-food-packaging",
    "isi-certificate-steel-wire-ropes-for-general-engineering-purposes",
  ]);

  const routeSet = new Set(staticRoutes);

  if (Array.isArray(foodIngredients)) {
    for (const item of foodIngredients) {
      if (item?.slug) {
        routeSet.add(`food-ingredients/${item.slug}`);
      }
    }
  }

  try {
    const [isiSnap, blogSnap] = await Promise.all([
      getDocs(collection(db, "isi_products")),
      getDocs(collection(db, "blogs")),
    ]);

    isiSnap.forEach((doc) => {
      const slug = doc.data()?.slug?.replace(/^\//, "");
      if (slug && !redirectedSlugs.has(slug)) {
        routeSet.add(`isi-products/${slug}`);
      }
    });

    blogSnap.forEach((doc) => {
      const slug = doc.data()?.slug?.replace(/^\//, "");
      if (
        slug &&
        slug !== "bis-isi-mark-product-certification-guide" &&
        slug !== "nabl-accreditation-consultant-india-iso-17025-iso-15189-laboratory-services"
      ) {
        routeSet.add(`blogs/${slug}`);
      }
    });
  } catch (err) {
    console.error("Sitemap Firestore fetch warning:", err?.message || err);
  }

  return Array.from(routeSet).map((page) => ({
    url: page ? `${baseUrl}/${page}` : baseUrl,
    lastModified: now,
    changeFrequency:
      page === "" ? "daily" : frequentPages.has(page) ? "weekly" : "monthly",
    priority: page === "" ? 1.0 : 0.8,
  }));
}
