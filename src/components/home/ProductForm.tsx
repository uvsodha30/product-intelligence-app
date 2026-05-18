"use client";

import { useState } from "react";
import { FilterSection } from "./FilterSection";

type FilterState = {
  region: string;
  priceRange: string;
  ageGroups: string[];
  buildQuality: string;
};

const defaultFilters: FilterState = {
  region: "",
  priceRange: "",
  ageGroups: [],
  buildQuality: "",
};

const EXAMPLE_PROMPTS = [
  "A wireless ergonomic keyboard for remote workers who spend 8+ hours at a desk",
  "A compact air purifier designed for small apartments and studio spaces",
  "A modular backpack for digital nomads who travel with multiple devices",
];

export function ProductForm() {
  const [description, setDescription] = useState("");
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [exampleIndex, setExampleIndex] = useState(0);

  const handleStartResearch = () => {
    // Placeholder — AI integration will go here
    console.log("Starting research with:", { description, filters });
  };

  const isReady = description.trim().length > 10;

  return (
    <div className="space-y-5">
      {/* Textarea */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label
            htmlFor="product-description"
            className="text-sm font-medium"
            style={{ color: "#7c85a2" }}
          >
            Product description
          </label>
          <span className="text-xs" style={{ color: "#3d4461" }}>
            {description.length} / 1000
          </span>
        </div>
        <div className="relative">
          <textarea
            id="product-description"
            value={description}
            onChange={(e) => setDescription(e.target.value.slice(0, 1000))}
            placeholder="Describe the product you want to research. Include what it does, who it's for, and what problem it solves…"
            rows={6}
            className="w-full resize-none rounded-xl px-4 py-3.5 text-sm leading-relaxed outline-none transition-all duration-200"
            style={{
              background: "#0f1117",
              border: "1px solid #1a1d2e",
              color: "#eef0f8",
              caretColor: "#6366f1",
            }}
            onFocus={(e) => {
              e.target.style.border = "1px solid #3730a3";
              e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.08)";
            }}
            onBlur={(e) => {
              e.target.style.border = "1px solid #1a1d2e";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>

        {/* Example prompts */}
        <div className="flex items-center gap-2">
          <span className="text-xs shrink-0" style={{ color: "#3d4461" }}>
            Try an example:
          </span>
          <button
            type="button"
            onClick={() => {
              setDescription(EXAMPLE_PROMPTS[exampleIndex]);
              setExampleIndex((exampleIndex + 1) % EXAMPLE_PROMPTS.length);
            }}
            className="text-xs truncate transition-colors duration-150 hover:underline"
            style={{ color: "#5254cc" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "#818cf8")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "#5254cc")
            }
          >
            {EXAMPLE_PROMPTS[exampleIndex].slice(0, 60)}…
          </button>
        </div>
      </div>

      {/* Filters */}
      <FilterSection filters={filters} onChange={setFilters} />

      {/* CTA */}
      <div className="pt-2">
        <button
          type="button"
          onClick={handleStartResearch}
          disabled={!isReady}
          className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200"
          style={{
            background: isReady
              ? "linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)"
              : "#0f1117",
            color: isReady ? "#fff" : "#3d4461",
            border: isReady ? "1px solid #4338ca" : "1px solid #1a1d2e",
            cursor: isReady ? "pointer" : "not-allowed",
            boxShadow: isReady
              ? "0 4px 24px rgba(99,102,241,0.25)"
              : "none",
          }}
          onMouseEnter={(e) => {
            if (isReady) {
              e.currentTarget.style.boxShadow =
                "0 6px 32px rgba(99,102,241,0.4)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }
          }}
          onMouseLeave={(e) => {
            if (isReady) {
              e.currentTarget.style.boxShadow =
                "0 4px 24px rgba(99,102,241,0.25)";
              e.currentTarget.style.transform = "translateY(0)";
            }
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          Start Research
        </button>

        {!isReady && (
          <p
            className="text-center text-xs mt-2.5"
            style={{ color: "#3d4461" }}
          >
            Add a product description to get started
          </p>
        )}
      </div>
    </div>
  );
}
