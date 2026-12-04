"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import LeadPopup from "@/components/LeadPopup";
import ChatBot from "@/components/ChatBot";
import Analytics from "@/components/Analytics";

/**
 * Renders the public site navigation, footer, analytics, and widgets only
 * outside `/adminpanel` so admin routes do not hydrate or prefetch public assets.
 */
export default function SiteShell({ children }) {
  const pathname = usePathname();
  const isAdminPanel = pathname?.startsWith("/adminpanel");

  if (isAdminPanel) {
    return <main>{children}</main>;
  }

  return (
    <>
      <div className="layout-item">
        <TopBar />
      </div>

      <div className="layout-item bg-white relative z-50">
        <Header />
      </div>

      <div className="layout-item">
        <Navbar />
      </div>

      <main>{children}</main>

      <Suspense fallback={null}>
        <Analytics />
      </Suspense>

      <div className="layout-item">
        <LeadPopup />
      </div>

      <FloatingContact />
      <ChatBot />

      <div className="layout-item">
        <Footer />
      </div>
    </>
  );
}
