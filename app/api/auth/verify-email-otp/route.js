import crypto from "crypto";
import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/utils/rateLimit";

export async function POST(req) {
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit(`otp-verify:ip:${ip}`, {
      windowMs: 10 * 60 * 1000,
      maxRequests: 15,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many verification attempts. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const otp = typeof body?.otp === "string" ? body.otp.trim() : "";
    const hash = typeof body?.hash === "string" ? body.hash.trim() : "";
    const expiresAt = Number(body?.expiresAt);

    if (!email || !otp || !hash || !Number.isFinite(expiresAt)) {
      return NextResponse.json({ error: "Invalid verification payload" }, { status: 400 });
    }

    if (!process.env.SECRET_KEY) {
      return NextResponse.json({ error: "Verification service unavailable" }, { status: 500 });
    }

    if (Date.now() > expiresAt) {
      return NextResponse.json({ error: "OTP expired" }, { status: 400 });
    }

    const dataString = `${email}.${otp}.${expiresAt}`;
    const calculatedHash = crypto
      .createHmac("sha256", process.env.SECRET_KEY)
      .update(dataString)
      .digest("hex");

    const a = Buffer.from(calculatedHash, "utf8");
    const b = Buffer.from(hash, "utf8");
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
