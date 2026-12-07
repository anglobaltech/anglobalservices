import { auth } from "@/src/lib/firebase";

/**
 * Triggers on-demand ISR cache revalidation for dynamic blog and ISI product pages.
 * Best-effort: logs a warning instead of failing admin publish/delete operations.
 */
export async function revalidatePublishedContent({ type, slugs = [] }) {
  try {
    const user = auth.currentUser;
    if (!user) return;
    const token = await user.getIdToken();

    await fetch("/api/revalidate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ type, slugs }),
    });
  } catch (err) {
    console.warn("Revalidation request failed:", err?.message || err);
  }
}
