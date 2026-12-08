import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { db } from "@/src/lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";

async function verifyAdminToken(req) {
  const authHeader = req.headers.get("authorization") || "";
  const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

  if (!idToken || !apiKey) {
    return null;
  }

  const lookupRes = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
      cache: "no-store",
    }
  );

  if (!lookupRes.ok) {
    return null;
  }

  const data = await lookupRes.json();
  const email = data?.users?.[0]?.email?.toLowerCase();
  if (!email) {
    return null;
  }

  const adminQuery = query(collection(db, "admins"), where("email", "==", email));
  const adminSnap = await getDocs(adminQuery);
  return adminSnap.empty ? null : email;
}

function sanitizeSlug(raw) {
  if (typeof raw !== "string") return "";
  return raw.trim().replace(/^\/+/, "").replace(/\/+$/, "");
}

export async function POST(req) {
  try {
    const adminEmail = await verifyAdminToken(req);
    if (!adminEmail) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const type = body?.type;
    const rawSlugs = Array.isArray(body?.slugs) ? body.slugs : [body?.slug];
    const slugs = Array.from(new Set(rawSlugs.map(sanitizeSlug).filter(Boolean)));

    const revalidatedPaths = [];

    if (type === "blog") {
      revalidatePath("/blogs");
      revalidatePath("/sitemap.xml");
      revalidatedPaths.push("/blogs", "/sitemap.xml");

      for (const slug of slugs) {
        if (!slug.includes("/")) {
          const path = `/blogs/${slug}`;
          revalidatePath(path);
          revalidatedPaths.push(path);
        }
      }
    } else if (type === "product") {
      revalidatePath("/sitemap.xml");
      revalidatedPaths.push("/sitemap.xml");

      for (const slug of slugs) {
        if (!slug.includes("/")) {
          const path = `/isi-products/${slug}`;
          revalidatePath(path);
          revalidatedPaths.push(path);
        }
      }
    } else {
      return NextResponse.json({ error: "Invalid revalidation type" }, { status: 400 });
    }

    return NextResponse.json({ revalidated: true, paths: revalidatedPaths });
  } catch (err) {
    console.error("Revalidate API error:", err);
    return NextResponse.json({ error: "Failed to revalidate" }, { status: 500 });
  }
}
