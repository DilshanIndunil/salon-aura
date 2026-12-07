"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { ServiceItem, formatLKR } from "@/data/services";
import { useAppModal } from "./AppContext";

interface PriceDirectoryProps {
  items: ServiceItem[];
  mode: "all" | "category";
  initialFilter?: string;
  initialQuery?: string;
  externalQuery?: string;
  onQueryChange?: (q: string) => void;
  defaultLimit?: number;
}

const ALL_CATEGORY_TABS = [
  { key: "ALL", label: "ALL" },
  { key: "hair", label: "HAIR" },
  { key: "skin", label: "SKIN" },
  { key: "nails", label: "NAILS" },
  { key: "body", label: "BODY" },
  { key: "waxing", label: "WAXING" },
  { key: "mens-grooming", label: "MEN'S" },
  { key: "bridal", label: "BRIDAL" },
  { key: "kids", label: "KIDS" },
];

export function PriceDirectory({
  items,
  mode,
  initialFilter = "ALL",
  externalQuery,
  onQueryChange,
  defaultLimit = 24,
}: PriceDirectoryProps) {
  const { openBooking } = useAppModal();
  const [internalQuery, setInternalQuery] = useState("");
  const [activeTab, setActiveTab] = useState(initialFilter);
  const [expanded, setExpanded] = useState(false);

  const query = externalQuery !== undefined ? externalQuery : internalQuery;
  const setQuery = (val: string) => {
    if (onQueryChange) onQueryChange(val);
    else setInternalQuery(val);
    setExpanded(false);
  };

  const tabs = useMemo(() => {
    if (mode === "all") return ALL_CATEGORY_TABS;
    const uniqueSubs = Array.from(new Set(items.map((i) => i.subcategory)));
    return [
      { key: "ALL", label: "ALL" },
      ...uniqueSubs.map((sub) => ({ key: sub, label: sub.toUpperCase() })),
    ];
  }, [items, mode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const tabMatch =
        activeTab === "ALL"
          ? true
          : mode === "all"
            ? item.category === activeTab
            : item.subcategory === activeTab;
      if (!tabMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subcategory.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [items, activeTab, query, mode]);

  const visibleItems = expanded ? filtered : filtered.slice(0, defaultLimit);
  const hasMore = filtered.length > defaultLimit;

  return (
    <div className="space-y-6">
      {/* Search + Live Count Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-xl">
          <Search className="w-4 h-4 text-[var(--muted)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search treatments & prices..."
            aria-label="Search published prices"
            className="w-full bg-white border border-[var(--line)] pl-11 pr-10 py-3.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--aub)] transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <p
          aria-live="polite"
          className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--muted)]"
        >
          {filtered.length} published {filtered.length === 1 ? "price" : "prices"} found
        </p>
      </div>

      {/* Category / Subcategory Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key);
                setExpanded(false);
              }}
              className={`px-4 py-2.5 text-[10px] font-semibold tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                isActive
                  ? "bg-[var(--aub)] text-white border-[var(--aub)]"
                  : "bg-white text-[var(--ink)] border-[var(--line)] hover:border-[var(--aub)] hover:text-[var(--aub)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 3-Column Hairline Price Grid */}
      {visibleItems.length > 0 ? (
        <div className="hairline-grid">
          {visibleItems.map((item) => (
            <div key={item.id} className="hairline-cell group">
              <div>
                <div className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--muted)] mb-2">
                  {mode === "all"
                    ? `${item.categoryLabel} · ${item.subcategory}`
                    : item.subcategory}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "21px",
                    lineHeight: 1.24,
                    fontWeight: 400,
                  }}
                  className="text-[var(--ink)]"
                >
                  {item.name}
                </h3>
              </div>

              <div className="flex items-end justify-between gap-3 pt-2">
                <div>
                  <span className="block text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[var(--muted)]">
                    FROM
                  </span>
                  <span className="text-base font-semibold text-[var(--aub)]">
                    {formatLKR(item.price)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      service: item.categoryLabel,
                      note: `Interested in: ${item.name} (from ${formatLKR(item.price)})`,
                    })
                  }
                  className="min-h-[40px] px-2.5 -mr-2 text-[10px] font-semibold tracking-[0.15em] uppercase text-[var(--muted)] group-hover:text-[var(--aub)] inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  Book <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-[var(--line)] p-12 text-center space-y-3">
          <p
            style={{ fontFamily: "var(--serif)", fontSize: "26px" }}
            className="text-[var(--ink)]"
          >
            No matching treatments found.
          </p>
          <p className="text-sm text-[var(--muted)]">
            Try clearing your filter or ask our specialists directly for bespoke requests.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveTab("ALL");
            }}
            className="btn btn-outline mt-2"
          >
            RESET FILTERS
          </button>
        </div>
      )}

      {/* Show All / Show Fewer Toggle */}
      {hasMore && (
        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="btn btn-outline"
          >
            {expanded ? "SHOW FEWER" : `SHOW ALL ${filtered.length} SERVICES`}
          </button>
        </div>
      )}

      <p className="text-xs text-[var(--muted)] pt-1">
        * All published rates are starting prices in Sri Lankan Rupees (LKR) and include
        salon consultation. Final pricing may adjust for extra hair length or custom treatments.
      </p>
    </div>
  );
}
