import nodemailer from "nodemailer";
import crypto from "crypto";
import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/utils/rateLimit";

let transporter;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }
  return transporter;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req) {
  try {
    const ip = getClientIp(req);
    const ipLimit = checkRateLimit(`otp:ip:${ip}`, {
      windowMs: 10 * 60 * 1000,
      maxRequests: 5,
    });
    if (!ipLimit.allowed) {
      return NextResponse.json(
        { error: "Too many OTP requests. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const rawEmail = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!rawEmail || rawEmail.length > 150 || !EMAIL_REGEX.test(rawEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const emailLimit = checkRateLimit(`otp:email:${rawEmail}`, {
      windowMs: 10 * 60 * 1000,
      maxRequests: 3,
    });
    if (!emailLimit.allowed) {
      return NextResponse.json(
        { error: "OTP limit reached for this email. Please wait 10 minutes." },
        { status: 429 }
      );
    }

    if (!process.env.SECRET_KEY || !process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("Email OTP misconfiguration: missing SECRET_KEY or EMAIL credentials.");
      return NextResponse.json(
        { error: "OTP service is temporarily unavailable." },
        { status: 500 }
      );
    }

    const otp = crypto.randomInt(100000, 1000000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000;
    const dataString = `${rawEmail}.${otp}.${expiresAt}`;
    const hash = crypto
      .createHmac("sha256", process.env.SECRET_KEY)
      .update(dataString)
      .digest("hex");

    await getTransporter().sendMail({
      from: `"AN Global Services" <${process.env.EMAIL_USER}>`,
      to: rawEmail,
      subject: "Your Enrollment OTP Verification",
      html: `<h2>Welcome to AN Global Services</h2>
             <p>Your OTP for verification is: <strong>${otp}</strong></p>
             <p>This code will expire in 10 minutes.</p>`,
    });

    return NextResponse.json({ hash, expiresAt });
  } catch (error) {
    console.error("Email OTP Error:", error);
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
