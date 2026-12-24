"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const LeadPopup = dynamic(() => import("@/components/LeadPopup"), {
  ssr: false,
});

const ChatBot = dynamic(() => import("@/components/ChatBot"), {
  ssr: false,
});

/**
 * Defers LeadPopup and ChatBot JS loading until first user interaction or browser
 * idle so they never compete with initial Mobile LCP or main-thread hydration.
 */
export default function DeferredWidgets() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let activated = false;
    const activate = () => {
      if (activated) return;
      activated = true;
      setReady(true);
    };

    const events = ["scroll", "pointerdown", "keydown", "touchstart"];
    events.forEach((ev) =>
      window.addEventListener(ev, activate, { passive: true, once: true })
    );

    let idleId;
    let timerId;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(activate, { timeout: 1800 });
    } else {
      timerId = setTimeout(activate, 1800);
    }

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, activate));
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  if (!ready) return null;

  return (
    <>
      <div className="layout-item">
        <LeadPopup />
      </div>
      <ChatBot />
    </>
  );
}
