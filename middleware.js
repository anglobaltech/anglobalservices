import { NextResponse } from "next/server";

const ADMIN_BOT_PATTERNS = [
  "googlebot",
  "bingbot",
  "slurp",
  "duckduckbot",
  "baiduspider",
  "yandex",
  "sogou",
  "exabot",
  "ahrefsbot",
  "semrushbot",
  "mj12bot",
  "dotbot",
  "blexbot",
  "megaindex",
  "petalbot",
  "seznambot",
  "barkrowler",
  "dataforseobot",
  "gptbot",
  "oai-searchbot",
  "chatgpt-user",
  "claudebot",
  "anthropic-ai",
  "bytespider",
  "ccbot",
  "amazonbot",
  "meta-externalagent",
  "facebookbot",
  "perplexitybot",
  "applebot",
  "diffbot",
  "headlesschrome",
  "phantomjs",
  "playwright",
  "puppeteer",
  "selenium",
  "python",
  "curl",
  "wget",
  "axios",
  "node-fetch",
  "go-http-client",
  "java/",
  "scrapy",
  "bot",
  "crawler",
  "spider",
];

export function middleware(req) {
  const ua = req.headers.get("user-agent") || "";
  const lowerUa = ua.toLowerCase();
  const url = req.nextUrl.pathname;

  if (url === "/adminpanel" || url.startsWith("/adminpanel/")) {
    const isBot =
      !ua ||
      ua.length < 15 ||
      ADMIN_BOT_PATTERNS.some((pattern) => lowerUa.includes(pattern));

    if (isBot) {
      return new NextResponse("Forbidden", {
        status: 403,
        headers: {
          "X-Robots-Tag": "noindex, nofollow, noarchive",
          "Cache-Control": "private, no-store, max-age=0",
        },
      });
    }

    return NextResponse.next();
  }

  if (!url.startsWith("/api")) {
    return NextResponse.next();
  }

  if (ua.includes("Googlebot") || ua.includes("Bingbot")) {
    return NextResponse.next();
  }

  const badBots = [
    "AhrefsBot",
    "SemrushBot",
    "MJ12bot",
    "DotBot",
    "BLEXBot",
    "MegaIndex",
    "PetalBot",
    "SeznamBot",
    "Barkrowler",
    "DataForSeoBot",
    "python",
    "curl",
    "wget",
    "axios",
    "node-fetch",
  ];

  for (const bot of badBots) {
    if (lowerUa.includes(bot.toLowerCase())) {
      return new NextResponse("Blocked", { status: 403 });
    }
  }

  if (!ua || ua.length < 10) {
    return new NextResponse("Blocked", { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*", "/adminpanel", "/adminpanel/:path*"],
};
