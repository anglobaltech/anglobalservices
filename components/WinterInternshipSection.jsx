"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Layers,
  Sparkles,
} from "lucide-react";

export const WINTER_INTERNSHIP_TRACKS = [
  {
    title: "Sales Intern",
    roleValue: "Winter Internship - Sales Intern",
    image: "/careers/sales-intern.webp",
    tag: "B2B Outreach & Growth",
  },
  {
    title: "Marketing Intern",
    roleValue: "Winter Internship - Marketing Intern",
    image: "/careers/marketing-intern.webp",
    tag: "Digital Marketing & SEO",
  },
  {
    title: "IT Intern",
    roleValue: "Winter Internship - IT Intern",
    image: "/careers/it-intern.webp",
    tag: "Web & Software Projects",
  },
  {
    title: "Documentation Intern",
    roleValue: "Winter Internship - Documentation Intern",
    image: "/careers/documentation-intern.webp",
    tag: "BIS & Regulatory Filing",
  },
  {
    title: "Audit Intern",
    roleValue: "Winter Internship - Audit Intern",
    image: "/careers/audit-intern.webp",
    tag: "Compliance & Factory Audit",
  },
  {
    title: "HR Intern",
    roleValue: "Winter Internship - HR Intern",
    image: "/careers/hr-intern.webp",
    tag: "Talent & People Operations",
  },
  {
    title: "Accounts Intern",
    roleValue: "Winter Internship - Accounts Intern",
    image: "/careers/accounts-intern.webp",
    tag: "Finance, Billing & GST",
  },
];

const PROGRAM_HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: "Mentorship from Experts",
    desc: "Direct guidance from domain leads across BIS, IT, Audit, and Business.",
  },
  {
    icon: Briefcase,
    title: "Live Industry Projects",
    desc: "Work on real compliance, client consulting, tech, and operational workflows.",
  },
  {
    icon: Layers,
    title: "7 Career Tracks",
    desc: "Sales, Marketing, IT, Documentation, Audit, HR & Accounts roles open.",
  },
  {
    icon: Award,
    title: "Official Certificate",
    desc: "Verified Internship Certificate with pre-placement growth potential.",
  },
];

/**
 * Temporary Winter Internship Program slideshow section styled after the homepage
 * continuous product/client/testimonial marquees.
 */
export default function WinterInternshipSection({ onApply }) {
  const trackRef = useRef(null);
  const itemRef = useRef(null);
  const offsetXRef = useRef(0);
  const isPausedRef = useRef(false);
  const [isTabActive, setIsTabActive] = useState(true);

  const loopedTracks = [...WINTER_INTERNSHIP_TRACKS, ...WINTER_INTERNSHIP_TRACKS];

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabActive(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (!isTabActive) return;
    const track = trackRef.current;
    if (!track) return;

    let rafId;
    const speed = 0.75;

    const animate = () => {
      if (!isPausedRef.current && itemRef.current) {
        const cardWidth = itemRef.current.offsetWidth;
        const halfWidth = cardWidth * WINTER_INTERNSHIP_TRACKS.length;

        offsetXRef.current -= speed;
        if (Math.abs(offsetXRef.current) >= halfWidth) {
          offsetXRef.current = 0;
        }
        track.style.transform = `translate3d(${offsetXRef.current}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isTabActive]);

  const nudgeSlide = (direction) => {
    const track = trackRef.current;
    const item = itemRef.current;
    if (!track || !item) return;

    const step = item.offsetWidth;
    const halfWidth = step * WINTER_INTERNSHIP_TRACKS.length;
    offsetXRef.current += direction === "left" ? step : -step;

    if (offsetXRef.current > 0) {
      offsetXRef.current = -halfWidth + step;
    } else if (Math.abs(offsetXRef.current) >= halfWidth) {
      offsetXRef.current = 0;
    }
    track.style.transform = `translate3d(${offsetXRef.current}px, 0, 0)`;
  };

  return (
    <section
      id="winter-internship"
      className="w-full bg-[#f8fbff] py-12 sm:py-16 border-b border-slate-200/80 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Matching Homepage Showcase Style */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#eaf3ff] border border-[#0072b1]/20 text-[#004e98] text-xs font-extrabold uppercase tracking-widest mb-3 shadow-xs">
            <Sparkles size={13} className="text-[#0072b1]" />
            Limited Cohort &bull; Applications Open
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#004e98] uppercase tracking-wide">
            Winter Internship Program
          </h2>

          <div className="flex items-center justify-center max-w-lg mx-auto my-3">
            <div className="h-px bg-gray-300 flex-grow" />
            <div className="w-24 h-1.5 bg-[#0072b1] rounded-full mx-2 shadow-sm" />
            <div className="h-px bg-gray-300 flex-grow" />
          </div>

          <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed font-medium">
            Kickstart your career with hands-on mentorship across{" "}
            <strong className="text-slate-900">
              Sales, Marketing, IT, Documentation, Audit, HR &amp; Accounts
            </strong>
            . Explore the tracks below and apply now to gain practical industry
            experience, expert mentorship, and career-ready skills.
          </p>
        </div>

        {/* Continuous Slideshow Wrapper */}
        <div
          className="relative group mb-8 sm:mb-10"
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
          }}
          onTouchStart={() => {
            isPausedRef.current = true;
          }}
          onTouchEnd={() => {
            isPausedRef.current = false;
          }}
        >
          {/* Manual Controls for Quick Inspection */}
          <button
            type="button"
            onClick={() => nudgeSlide("left")}
            aria-label="Previous internship track"
            className="cursor-pointer hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#0072b1] text-slate-800 hover:text-white border border-slate-200 shadow-lg items-center justify-center transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={() => nudgeSlide("right")}
            aria-label="Next internship track"
            className="cursor-pointer hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#0072b1] text-slate-800 hover:text-white border border-slate-200 shadow-lg items-center justify-center transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <ChevronRight size={20} />
          </button>

          <div className="overflow-hidden py-3">
            <div ref={trackRef} className="flex flex-nowrap w-max will-change-transform">
              {loopedTracks.map((track, index) => (
                <div
                  key={`${track.title}-${index}`}
                  ref={index === 0 ? itemRef : null}
                  className="pr-5 sm:pr-7 shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => onApply(track.roleValue)}
                    className="cursor-pointer group/card w-[245px] sm:w-[290px] md:w-[320px] bg-white rounded-2xl border border-slate-200/90 shadow-md hover:shadow-xl hover:border-[#0072b1] transition-all duration-300 hover:-translate-y-1.5 overflow-hidden text-left block"
                  >
                    <div className="relative w-full aspect-square bg-white overflow-hidden">
                      <Image
                        src={track.image}
                        alt={`${track.title} - AN Global Services Winter Internship Program`}
                        width={450}
                        height={450}
                        className="w-full h-full object-cover group-hover/card:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="px-4 py-3 bg-white border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-slate-900 truncate group-hover/card:text-[#0072b1] transition-colors">
                          {track.title}
                        </p>
                        <p className="text-[11px] font-medium text-slate-500 truncate">
                          {track.tag}
                        </p>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-[#0072b1] bg-[#eaf3ff] px-2.5 py-1 rounded-lg group-hover/card:bg-[#0072b1] group-hover/card:text-white transition-colors">
                        Apply <ArrowRight size={12} />
                      </span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Side Gradient Masks matching Homepage Search/Clients */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-6 sm:w-16 bg-gradient-to-r from-[#f8fbff] to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-6 sm:w-16 bg-gradient-to-l from-[#f8fbff] to-transparent z-10" />
        </div>

        {/* Program Highlights + Primary Apply CTA */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {PROGRAM_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#eaf3ff] text-[#0072b1] flex items-center justify-center shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="text-sm font-bold text-slate-900">
                Ready to start your Winter Internship at AN Global Services?
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Location: Urbtech NPX, Sector 153, Noida &bull; Hands-on Mentorship &amp; Internship Certificate
              </p>
            </div>

            <button
              type="button"
              onClick={() => onApply("Winter Internship Program (General)")}
              className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0a3d62] to-[#0072b1] hover:from-[#08304d] hover:to-[#005f96] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all whitespace-nowrap"
            >
              Apply for Winter Internship <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
