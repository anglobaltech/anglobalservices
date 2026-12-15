"use client";

import dynamic from "next/dynamic";

const LeadPopup = dynamic(() => import("@/components/LeadPopup"), {
  ssr: false,
});

const ChatBot = dynamic(() => import("@/components/ChatBot"), {
  ssr: false,
});

export default function DeferredWidgets() {
  return (
    <>
      <div className="layout-item">
        <LeadPopup />
      </div>
      <ChatBot />
    </>
  );
}

