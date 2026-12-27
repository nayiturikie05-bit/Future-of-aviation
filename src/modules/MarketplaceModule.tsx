import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { MARKETPLACE_SUPPLIERS } from "../data/aviationData";
import type { MarketplaceSupplier, QuoteRequest } from "../types";

const QUOTES_KEY = "foa_marketplace_quotes";

const CATEGORIES = [
  "All",
  "Aircraft Manufacturers",
  "Spare Parts",
  "Aviation Software",
  "Training Institutions",
  "Maintenance (MRO)",
  "Airport Technology",
  "Aerospace Research",
] as const;

export function MarketplaceModule() {
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"directory" | "quotes">("directory");
  const [rfqSupplier, setRfqSupplier] = useState<MarketplaceSupplier | null>(null);
  const [quotes, setQuotes] = useState<QuoteRequest[]>(() => {
    try {
      const raw = localStorage.getItem(QUOTES_KEY);
      return raw ? (JSON.parse(raw) as QuoteRequest[]) : [];
    } catch {
      return [];
    }
  });

  // Form fields
  const [requesterName, setRequesterName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [quantity, setQuantity] = useState("1 package / project");
  const [details, setDetails] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(QUOTES_KEY, JSON.stringify(quotes));
    } catch {
      // ignore storage errors
    }
  }, [quotes]);

  const filteredSuppliers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MARKETPLACE_SUPPLIERS.filter((s) => {
      const catOk = category === "All" || s.category === category;
      const qOk =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.offerings.some((o) => o.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [category, search]);

  const submitRfq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfqSupplier || !requesterName.trim() || !email.trim()) return;
    const newQuote: QuoteRequest = {
      id: `RFQ-${Date.now().toString().slice(-5)}`,
      supplierId: rfqSupplier.id,
      supplierName: rfqSupplier.name,
      requesterName: requesterName.trim(),
      organization: organization.trim() || "Independent",
      email: email.trim(),
      quantity: quantity.trim() || "Custom",
      details: details.trim() || "Requesting technical specifications and pricing.",
      createdAt: new Date().toISOString().slice(0, 10),
      status: "Submitted",
    };
    setQuotes((prev) => [newQuote, ...prev]);
    setRfqSupplier(null);
    setRequesterName("");
    setOrganization("");
    setEmail("");
    setDetails("");
    setTab("quotes");
  };

  return (
    <div className="space-y-7 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#0284c7]">Global B2B Aviation Ecosystem</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0b192c] mt-1">
            Global Aviation Marketplace
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Connect with verified manufacturers, spare-parts warehouses, aviation software firms, MRO providers, training academies, and aerospace research labs.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
          <button
            onClick={() => setTab("directory")}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              tab === "directory"
                ? "bg-white text-[#0b192c] shadow-sm"
                : "text-slate-600 hover:text-[#0b192c]"
            }`}
          >
            Supplier Directory ({MARKETPLACE_SUPPLIERS.length})
          </button>
          <button
            onClick={() => setTab("quotes")}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              tab === "quotes"
                ? "bg-white text-[#0b192c] shadow-sm"
                : "text-slate-600 hover:text-[#0b192c]"
            }`}
          >
            Saved RFQs ({quotes.length})
          </button>
        </div>
      </div>

      {tab === "directory" ? (
        <>
          <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    category === c
                      ? "bg-[#0b192c] text-white border-[#0b192c]"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64 shrink-0">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search supplier or city..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0284c7]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredSuppliers.map((s) => (
              <div
                key={s.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="text-[#0284c7] font-medium">{s.category}</span>
                  <span>{s.location}</span>
                </div>
                <h2 className="text-lg font-semibold text-[#0b192c] mt-1.5">{s.name}</h2>
                <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                  {s.certifications} · Est. {s.founded}
                </p>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">{s.summary}</p>
                <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600">
                  <span className="font-medium text-[#0b192c]">Offerings: </span>
                  {s.offerings.join(" · ")}
                </div>
                <div className="mt-auto pt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-500">Lead time: {s.leadTime}</span>
                  <button
                    onClick={() => setRfqSupplier(s)}
                    className="px-4 py-2 text-xs font-medium bg-[#0b192c] text-white rounded-lg hover:bg-[#132844] transition-colors whitespace-nowrap shrink-0"
                  >
                    Request Quotation
                  </button>
                </div>
              </div>
            ))}
          </div>
          {filteredSuppliers.length === 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
              No suppliers match your filter. Try clearing the search or selecting All categories.
            </div>
          )}
        </>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {quotes.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-sm font-medium text-[#0b192c]">No quotation requests yet</p>
              <p className="text-xs text-slate-500 mt-1">
                Browse the supplier directory and submit an RFQ to track it here.
              </p>
              <button
                onClick={() => setTab("directory")}
                className="mt-4 px-4 py-2 text-xs font-medium bg-[#0284c7] text-white rounded-lg hover:bg-[#0369a1]"
              >
                Browse Suppliers
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-medium text-slate-500 bg-slate-50/70">
                    <th className="py-3 px-5">RFQ ID</th>
                    <th className="py-3 px-4">Supplier</th>
                    <th className="py-3 px-4">Requester</th>
                    <th className="py-3 px-4">Quantity / Scope</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {quotes.map((q) => (
                    <tr key={q.id}>
                      <td className="py-3 px-5 font-mono font-semibold text-[#0b192c]">{q.id}</td>
                      <td className="py-3 px-4 font-medium text-[#0b192c]">{q.supplierName}</td>
                      <td className="py-3 px-4 text-slate-600">
                        {q.requesterName} · {q.organization}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{q.quantity}</td>
                      <td className="py-3 px-4 font-mono tabular-nums text-slate-500">
                        {q.createdAt}
                      </td>
                      <td className="py-3 px-5 text-right font-medium text-[#0284c7]">
                        {q.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* RFQ Modal */}
      {rfqSupplier && (
        <div
          className="fixed inset-0 z-50 bg-[#071120]/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Request quotation"
        >
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg overflow-hidden shadow-xl">
            <div className="flex items-start justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <p className="text-[11px] font-medium text-[#0284c7]">Request Quotation (RFQ)</p>
                <h3 className="text-base font-semibold text-[#0b192c]">{rfqSupplier.name}</h3>
              </div>
              <button
                onClick={() => setRfqSupplier(null)}
                className="p-1.5 text-slate-500 hover:text-[#0b192c] rounded-lg"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={submitRfq} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs text-slate-600">Full Name *</span>
                  <input
                    required
                    value={requesterName}
                    onChange={(e) => setRequesterName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0b192c]"
                  />
                </label>
                <label className="block">
                  <span className="text-xs text-slate-600">Organization</span>
                  <input
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0b192c]"
                  />
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs text-slate-600">Work Email *</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0b192c]"
                  />
                </label>
                <label className="block">
                  <span className="text-xs text-slate-600">Quantity / Scope</span>
                  <input
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0b192c]"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-xs text-slate-600">Technical Requirements</span>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share part numbers, target delivery schedule, or compliance standards..."
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0b192c]"
                />
              </label>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRfqSupplier(null)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-medium bg-[#0284c7] text-white rounded-lg hover:bg-[#0369a1]"
                >
                  Submit Quotation Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
