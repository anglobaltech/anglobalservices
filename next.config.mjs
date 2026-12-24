/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
   images: {
    unoptimized: true
  },
  async redirects() {
    return [
      {
        source: "/:path(.*).html",
        destination: "/:path",
        permanent: true,
      },

      {
        source: "/msme_services",
        destination: "/msme-nsic-registration",
        permanent: true,
      },
      {
        source: "/crs_electronic_it",
        destination: "/bis-crs-registration-electronic-products",
        permanent: true,
      },
       {
        source: "/FMCS_services",
        destination: "/foreign-manufacturers-certification-scheme-fmcs",
        permanent: true,
      },
       {
        source: "/isi",
        destination: "/bis-isi-mark-certification",
        permanent: true,
      },
      {
        source: "/solar_services",
        destination: "/bis-registration-for-solar-panels",
        permanent: true,
      },
      {
        source: "/wpc_services",
        destination: "/wpc-certification-services",
        permanent: true, 
      },
      {
        source: "/trademark_services",
        destination: "/trademark-registration-services",
        permanent: true, 
      },
       {
        source: "/epr_services",
        destination: "/epr-registration-services",
        permanent: true, 
      },
      {
        source: "/traning_services",
        destination: "/training-services-national-international",
        permanent: true, 
      },
       {
        source: "/nabl_services",
        destination: "/nabl-accreditation-services",
        permanent: true, 
      },
       {
        source: "/bolgs",
        destination: "/blogs",
        permanent: true, 
      },
      {
        source: "/blogs/bis-isi-mark-product-certification-guide",
        destination: "/blogs/bis-isi-mark-product-certificate-guide",
        permanent: true, 
      },
      {
        source: "/blogs/nabl-accreditation-consultant-india-iso-17025-iso-15189-laboratory-services",
        destination: "/blogs/nabl-accreditation-consultant-india",
        permanent: true,
      },
      {
        source: "/nabl-accreditation-consultant-india-iso-17025-iso-15189-laboratory-services",
        destination: "/blogs/nabl-accreditation-consultant-india",
        permanent: true,
      },
       {
        source: "/steel-products",
        destination: "/bis-isi-certification-metal-products",
        permanent: true, 
      },
       {
        source: "/latest_updates",
        destination: "/latest-notifications",
        permanent: true, 
      },
      {
        source: "/isi-products/isi-certification-office-work-chair-17635",
        destination: "/isi-products/isi-certification-office-work-chair-17631",
        permanent: true, 
      },
      {
        source: "/isi-products/isi-mark-certification-for-disposable-baby-diaper-17509",
        destination: "/isi-products/bis-isi-certification-disposable-baby-diaper-is-17509",
        permanent: true,
      },
      {
        source: "/isi-products/isi-certificate-aluminium-and-aluminium-alloy-bare-foil-for-food-packaging",
        destination: "/isi-products/bis-isi-certification-aluminium-alloy-bare-foil-food-packaging-is-15392",
        permanent: true,
      },
      {
        source: "/isi-products/isi-certificate-steel-wire-ropes-for-general-engineering-purposes",
        destination: "/isi-products/bis-isi-certification-steel-wire-ropes-general-engineering-purposes-is-2266",
        permanent: true,
      },
      {
        source: "/isi-products/isi-certification-for-steel-pipes-for-water-sewage-3589",
        destination: "/isi-products/bis-isi-certification-steel-pipes-water-sewage-168-3-to-2540-mm-outside-diameter-is-3589",
        permanent: true,
      },
       {
        source: "/bis-isi-mark-certification-electronics-products",
        destination: "/bis-isi-mark-certification-electrical-electronics-products",
        permanent: true, 
      },
       {
        source: "/bis-isi-certification-steel-products",
        destination: "/bis-isi-certification-metal-products",
        permanent: true, 
      },
      {
        source: "/testing_gold",
        destination: "/gold-testing-services",
        permanent: true, 
      },
      { source: "/testing-toys", destination: "/toys-testing-services", permanent: true },
      { source: "/gold-testing", destination: "/gold-testing-services", permanent: true },
      { source: "/testing_footwear", destination: "/footwear-testing-services", permanent: true },
      { source: "/testing_solar_panel", destination: "/solar-panel-testing-services", permanent: true },
      { source: "/food-ingredients/makhana-india", destination: "/food-ingredients/makhana", permanent: true },
      { source: "/food-ingredients/whey-protein-concentrate-80-instant-entc-entc-dairy-solutions-poland", destination: "/food-ingredients/whey-protein-concentrate-80-instant-entc", permanent: true },
      { source: "/food-ingredients/whey-protein-concentrate-80-instant-valley-queen-valley-queen-usa", destination: "/food-ingredients/whey-protein-concentrate-80-instant-valley-queen", permanent: true },
      { source: "/food-ingredients/lactose-k-lac-ba-emek-advanced-technologies-ltd-israel", destination: "/food-ingredients/lactose-k-lac", permanent: true },
      { source: "/food-ingredients/micellar-casein-85-inleit", destination: "/food-ingredients/micellar-casein-85", permanent: true },
      { source: "/food-ingredients/sunpro-instant-protein-concentrate-instant-wpc-80-saputo-dairy-australia-pty-ltd-australia", destination: "/food-ingredients/sunpro-instant-protein-concentrate-instant-wpc-80", permanent: true },
      { source: "/food-ingredients/mullins-whey-lactose-200-mesh-mullins-whey-inc-usa", destination: "/food-ingredients/mullins-whey-lactose-200-mesh", permanent: true },
      { source: "/food-ingredients/l-carnitine-base-hubei-grand-life-science-technology-co-ltd-china", destination: "/food-ingredients/l-carnitine-base", permanent: true },
      { source: "/food-ingredients/l-glutamine-xinjiang-fufeng-biotechnologies-co-ltd-china", destination: "/food-ingredients/l-glutamine", permanent: true },
      { source: "/lab_servces", destination: "/laboratory-equipment-and-setup-services", permanent: true },
      { source: "/bee_services", destination: "/bee-registration-services", permanent: true },
      { source: "/gem_services", destination: "/gem-registration-services", permanent: true }
    ];
  },
  async headers() {
    return [
      {
        source: "/adminpanel",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
        ],
      },
      {
        source: "/adminpanel/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
        ],
      },
      {
        source: "/:all*(png|jpg|jpeg|webp|gif|svg|ico|woff|woff2|pdf)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
