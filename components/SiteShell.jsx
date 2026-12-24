"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import DeferredWidgets from "@/components/DeferredWidgets";
import Analytics from "@/components/Analytics";

// Split below-the-fold Footer JS (keeps SSR HTML intact for SEO while cutting ~46KB+ from initial bundle)
const Footer = dynamic(() => import("@/components/Footer"));
const FloatingContact = dynamic(() => import("@/components/FloatingContact"), {
  ssr: false,
});

/**
 * Renders the public site navigation, footer, analytics, and widgets only
 * outside `/adminpanel` so admin routes do not hydrate or prefetch public assets.
 */
export default function SiteShell({ topBar, header, children }) {
  const pathname = usePathname();
  const isAdminPanel = pathname?.startsWith("/adminpanel");

  if (isAdminPanel) {
    return <main>{children}</main>;
  }

  return (
    <>
      <div className="layout-item">{topBar}</div>

      <div className="layout-item bg-white relative z-50">{header}</div>

      <div className="layout-item">
        <Navbar />
      </div>

      <main>{children}</main>

      <Suspense fallback={null}>
        <Analytics />
      </Suspense>

      <DeferredWidgets />

      <FloatingContact />

      <div className="layout-item layout-footer">
        <Footer />
      </div>
    </>
  );
}
