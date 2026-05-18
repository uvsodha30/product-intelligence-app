"use client";

import { useState } from "react";

type FilterState = {
  region: string;
  priceRange: string;
  ageGroups: string[];
  buildQuality: string;
};

type FilterSectionProps = {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
};

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 200ms ease",
      }}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

type ChipProps = {
  label: string;
  selected: boolean;
  onClick: () => void;
};

function Chip({ label, selected, onClick }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer"
      style={{
        background: selected ? "#1e2044" : "#0f1117",
        color: selected ? "#a5b4fc" : "#5a6487",
        border: selected ? "1px solid #3730a3" : "1px solid #1a1d2e",
      }}
      onMouseEnter={(e) => {
        if (!selected) {
          e.currentTarget.style.background = "#13162a";
          e.currentTarget.style.color = "#7c85a2";
          e.currentTarget.style.border = "1px solid #252847";
        }
      }}
      onMouseLeave={(e) => {
        if (!selected) {
          e.currentTarget.style.background = "#0f1117";
          e.currentTarget.style.color = "#5a6487";
          e.currentTarget.style.border = "1px solid #1a1d2e";
        }
      }}
    >
      {label}
    </button>
  );
}

const REGIONS = ["United States", "Canada", "Both"];
const PRICE_RANGES = ["Under $25", "$25 – $100", "$100 – $500", "$500+"];
const AGE_GROUPS = ["13–17", "18–24", "25–34", "35–50", "50+"];
const BUILD_QUALITIES = ["Budget", "Mid-range", "Premium", "Enterprise"];

export function FilterSection({ filters, onChange }: FilterSectionProps) {
  const [open, setOpen] = useState(false);

  const toggleAge = (age: string) => {
    const current = filters.ageGroups;
    onChange({
      ...filters,
      ageGroups: current.includes(age)
        ? current.filter((a) => a !== age)
        : [...current, age],
    });
  };

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ border: "1px solid #1a1d2e" }}
    >
      {/* Toggle header */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 transition-colors duration-150 cursor-pointer"
        style={{
          background: open ? "#0f1117" : "#0b0d14",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "#0f1117")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = open ? "#0f1117" : "#0b0d14")
        }
      >
        <div className="flex items-center gap-2">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: "#6366f1" }}
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="8" y1="12" x2="16" y2="12" />
            <line x1="11" y1="18" x2="13" y2="18" />
          </svg>
          <span className="text-sm font-medium" style={{ color: "#7c85a2" }}>
            Filters
          </span>
          {(filters.region ||
            filters.priceRange ||
            filters.ageGroups.length > 0 ||
            filters.buildQuality) && (
            <span
              className="flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-bold text-white"
              style={{ background: "#4f46e5" }}
            >
              {
                [
                  filters.region,
                  filters.priceRange,
                  ...filters.ageGroups,
                  filters.buildQuality,
                ].filter(Boolean).length
              }
            </span>
          )}
        </div>
        <span style={{ color: "#3d4461" }}>
          <ChevronIcon open={open} />
        </span>
      </button>

      {/* Filter body */}
      {open && (
        <div
          className="px-4 pt-1 pb-5 space-y-5"
          style={{
            background: "#0f1117",
            borderTop: "1px solid #1a1d2e",
          }}
        >
          {/* Region */}
          <div className="space-y-2.5 pt-4">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#3d4461" }}>
              Region
            </p>
            <div className="flex flex-wrap gap-2">
              {REGIONS.map((r) => (
                <Chip
                  key={r}
                  label={r}
                  selected={filters.region === r}
                  onClick={() =>
                    onChange({
                      ...filters,
                      region: filters.region === r ? "" : r,
                    })
                  }
                />
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#3d4461" }}>
              Price Range
            </p>
            <div className="flex flex-wrap gap-2">
              {PRICE_RANGES.map((p) => (
                <Chip
                  key={p}
                  label={p}
                  selected={filters.priceRange === p}
                  onClick={() =>
                    onChange({
                      ...filters,
                      priceRange: filters.priceRange === p ? "" : p,
                    })
                  }
                />
              ))}
            </div>
          </div>

          {/* Age Group */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#3d4461" }}>
              Age Group
              <span
                className="ml-2 normal-case tracking-normal font-normal"
                style={{ color: "#3d4461" }}
              >
                (multi-select)
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              {AGE_GROUPS.map((a) => (
                <Chip
                  key={a}
                  label={a}
                  selected={filters.ageGroups.includes(a)}
                  onClick={() => toggleAge(a)}
                />
              ))}
            </div>
          </div>

          {/* Build Quality */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#3d4461" }}>
              Build Quality
            </p>
            <div className="flex flex-wrap gap-2">
              {BUILD_QUALITIES.map((b) => (
                <Chip
                  key={b}
                  label={b}
                  selected={filters.buildQuality === b}
                  onClick={() =>
                    onChange({
                      ...filters,
                      buildQuality: filters.buildQuality === b ? "" : b,
                    })
                  }
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
