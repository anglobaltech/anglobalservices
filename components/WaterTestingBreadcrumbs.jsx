"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Check,
  ArrowRight,
  Droplets,
  Activity,
  Gauge,
  FlaskConical,
  Atom,
  TestTube,
  Cpu,
  Palette,
  Briefcase,
  Waves,
} from "lucide-react";

export const WATER_TESTING_PORTFOLIO = [
  {
    name: "Conductivity Meter Table Model",
    slug: "conductivity-meter-table-model",
    subtitle: "Digital benchtop EC, TDS, salinity & temperature laboratory analyzer",
    category: "Water Quality Testing",
    icon: Droplets,
    isAvailable: true,
  },
  {
    name: "Digital Nephelometer",
    slug: "digital-nephelometer",
    subtitle: "High-accuracy digital nephelometric turbidity meter (0–1000 NTU) for water quality & clarity testing",
    category: "Turbidity & Nephelometric Analysis",
    icon: Waves,
    isAvailable: true,
  },
  {
    name: "Digital Spectrophotometer",
    slug: "digital-spectrophotometer",
    subtitle: "Microprocessor visible spectrophotometer (340–960 nm) for optical water & chemical analysis",
    category: "Spectrophotometry & Colorimetry",
    icon: FlaskConical,
    isAvailable: true,
  },
  {
    name: "Dissolved Oxygen Meter",
    slug: "dissolved-oxygen-meter",
    subtitle: "Digital DO, % saturation & temperature analyzer for water quality & BOD testing",
    category: "Dissolved Oxygen & BOD Analysis",
    icon: Activity,
    isAvailable: true,
  },
  {
    name: "Ion Specific Meter",
    slug: "ion-specific-meter",
    subtitle: "Digital multi-ion ISE analyzer with direct concentration readout (ppm, mg/L, mol/L) & ATC",
    category: "Ion Selective Electrode (ISE) Analysis",
    icon: Atom,
    isAvailable: true,
  },
  {
    name: "pH Meter Digital Table Model",
    slug: "ph-meter-digital-table-model",
    subtitle: "High-precision benchtop pH & mV laboratory analyzer with ATC & auto-buffer calibration",
    category: "pH & Electrochemical Analysis",
    icon: TestTube,
    isAvailable: true,
  },
  {
    name: "pH Meter MP Based Table Model",
    slug: "ph-meter-mp-based-table-model",
    subtitle: "Microprocessor-based benchtop pH & mV meter with GLP data logging, 5-point calibration & ATC",
    category: "Microprocessor pH Analysis",
    icon: Cpu,
    isAvailable: true,
  },
  {
    name: "Photo Colorimeter",
    slug: "photo-colorimeter",
    subtitle: "Digital photoelectric colorimeter (400–700 nm, 8 filters) for solution absorbance & concentration",
    category: "Photoelectric Colorimetry",
    icon: Palette,
    isAvailable: true,
  },
  {
    name: "Water and Soil Analysis Kit",
    slug: "water-soil-analysis-kit",
    subtitle: "Portable briefcase multi-parameter analyzer (pH, EC, TDS, DO, Salinity, mV, Temp) for field & lab testing",
    category: "Multi-Parameter Field Analysis",
    icon: Briefcase,
    isAvailable: true,
  },
];

export default function WaterTestingBreadcrumbs({
  currentTitle = "Conductivity Meter Table Model",
  currentSlug = "conductivity-meter-table-model",
}) {
  const [openDropdown, setOpenDropdown] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpenDropdown(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpenDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-4 relative z-40"
      ref={containerRef}
    >
      <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs md:text-sm text-blue-200 font-medium">
        <li>
          <Link
            href="/"
            className="hover:text-white transition-colors py-1 px-1 rounded"
          >
            Home
          </Link>
        </li>
        <li className="text-blue-300/60 select-none">/</li>

        <li>
          <Link
            href="/equipments-and-machinery"
            className="hover:text-white transition-colors py-1 px-1 rounded"
          >
            Equipments &amp; Machinery
          </Link>
        </li>
        <li className="text-blue-300/60 select-none">/</li>

        {/* WATER TESTING EQUIPMENTS DROPDOWN */}
        <li className="relative">
          <button
            type="button"
            onClick={() => setOpenDropdown((prev) => !prev)}
            aria-expanded={openDropdown}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-blue-100 hover:text-white transition-all cursor-pointer border ${
              openDropdown
                ? "bg-white/20 text-white border-white/40 shadow-sm"
                : "bg-white/10 hover:bg-white/15 border-white/15 text-blue-200"
            }`}
          >
            <Droplets size={13} className="text-cyan-300 shrink-0" />
            <span>Water Testing Equipments</span>
            <ChevronDown
              size={13}
              className={`transition-transform duration-200 ${
                openDropdown ? "rotate-180 text-white" : "text-blue-300"
              }`}
            />
          </button>

          {/* Water Testing Menu Popover */}
          {openDropdown && (
            <div className="absolute left-0 sm:left-auto top-full mt-2 w-[310px] sm:w-[380px] max-h-[420px] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200 p-2.5 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0075B6]">
                  Water Testing Equipments
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  {WATER_TESTING_PORTFOLIO.length} Model{WATER_TESTING_PORTFOLIO.length === 1 ? "" : "s"}
                </span>
              </div>

              <div className="space-y-1 py-1.5">
                {WATER_TESTING_PORTFOLIO.map((item) => {
                  const isCurrent = item.slug === currentSlug;
                  const Icon = item.icon;
                  const isLinkable = item.isAvailable;

                  const content = (
                    <div className="flex items-start justify-between w-full">
                      <div className="flex items-start gap-2.5">
                        <div
                          className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                            isCurrent
                              ? "bg-blue-100 text-[#0075B6]"
                              : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-[#0075B6]"
                          }`}
                        >
                          <Icon size={14} />
                        </div>
                        <div>
                          <div
                            className={`font-semibold text-xs ${
                              isCurrent ? "font-bold text-[#0075B6]" : "text-slate-800"
                            }`}
                          >
                            {item.name}
                          </div>
                          <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      {isCurrent ? (
                        <Check size={14} className="text-[#0075B6] shrink-0 ml-2 mt-1" />
                      ) : isLinkable ? (
                        <ArrowRight
                          size={13}
                          className="text-slate-300 shrink-0 ml-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      ) : (
                        <span className="text-[10px] bg-slate-100 text-slate-400 font-semibold px-1.5 py-0.5 rounded shrink-0 ml-2 mt-0.5">
                          Catalog
                        </span>
                      )}
                    </div>
                  );

                  if (isLinkable) {
                    return (
                      <Link
                        key={item.slug}
                        href={`/${item.slug}`}
                        onClick={() => setOpenDropdown(false)}
                        className={`flex items-start p-2.5 rounded-xl text-xs transition-colors group ${
                          isCurrent
                            ? "bg-blue-50 text-[#0075B6]"
                            : "text-slate-700 hover:bg-slate-50 hover:text-[#0075B6]"
                        }`}
                      >
                        {content}
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={item.slug}
                      className="flex items-start p-2.5 rounded-xl text-xs opacity-75 cursor-default hover:bg-slate-50/60"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </li>
        <li className="text-blue-300/60 select-none">/</li>

        {/* CURRENT TITLE */}
        <li
          className="text-white font-semibold truncate max-w-[200px] sm:max-w-none"
          aria-current="page"
        >
          {currentTitle}
        </li>
      </ol>
    </nav>
  );
}

