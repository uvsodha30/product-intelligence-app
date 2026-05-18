import { ProductForm } from "@/components/home/ProductForm";

export default function HomePage() {
  return (
    <div className="min-h-full px-8 py-10 max-w-2xl">
      {/* Page header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-xs font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full"
            style={{
              background: "#1e2044",
              color: "#818cf8",
              border: "1px solid #312e81",
            }}
          >
            New Research
          </span>
        </div>
        <h1
          className="text-2xl font-semibold tracking-tight mb-2"
          style={{ color: "#eef0f8" }}
        >
          What are you building?
        </h1>
        <p className="text-sm leading-relaxed" style={{ color: "#5a6487" }}>
          Describe your product idea and AutoScout will analyze the market,
          surface competitors, and surface key consumer insights across the US
          and Canada.
        </p>
      </div>

      {/* Info strip */}
      <div
        className="flex items-center gap-6 px-4 py-3 rounded-xl mb-6"
        style={{
          background: "#0b0d14",
          border: "1px solid #1a1d2e",
        }}
      >
        {[
          { value: "2M+", label: "Products indexed" },
          { value: "340+", label: "Categories" },
          { value: "Real-time", label: "Market data" },
        ].map((stat) => (
          <div key={stat.label} className="flex items-center gap-2">
            <span
              className="text-sm font-semibold"
              style={{ color: "#818cf8" }}
            >
              {stat.value}
            </span>
            <span className="text-xs" style={{ color: "#3d4461" }}>
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Main form */}
      <ProductForm />
    </div>
  );
}
