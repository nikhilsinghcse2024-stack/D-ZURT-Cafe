import React, { useState } from "react";
import { ArrowLeft, Download, Lock, RotateCcw, Save } from "lucide-react";
import { useApp } from "../context/AppContext";
import { siteConfig } from "../data/siteConfig";
import { formatRs } from "../utils/helpers";

interface AdminPageProps {
  onHome: () => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onHome }) => {
  const {
    menuCategories,
    updateMenuCategories,
    resetMenuCategories,
    offers,
    updateOffers,
    orders,
    reservations,
    enquiries,
    showToast,
  } = useApp();

  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [authErr, setAuthErr] = useState("");
  const [tab, setTab] = useState<"menu" | "offers" | "reservations" | "orders" | "enquiries">("menu");
  const [selectedCatId, setSelectedCatId] = useState(menuCategories[0]?.id || "burger");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === siteConfig.adminPassword) {
      setAuthed(true);
      setAuthErr("");
    } else {
      setAuthErr("Incorrect password. Check siteConfig.adminPassword.");
    }
  };

  const exportJson = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      menuCategories,
      offers,
      orders,
      reservations,
      enquiries,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dzurt-cafe-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported data as JSON");
  };

  const updateItemPrice = (catId: string, itemId: string, newPrice: number, variantIdx?: number) => {
    const next = menuCategories.map((cat) => {
      if (cat.id !== catId) return cat;
      return {
        ...cat,
        items: cat.items.map((item) => {
          if (item.id !== itemId) return item;
          if (variantIdx !== undefined && item.variants) {
            return {
              ...item,
              variants: item.variants.map((v, i) =>
                i === variantIdx ? { ...v, price: newPrice } : v
              ),
            };
          }
          return { ...item, price: newPrice };
        }),
      };
    });
    updateMenuCategories(next);
  };

  if (!authed) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-16">
        <div className="w-full rounded-3xl border border-[#C58B4E]/35 bg-[#FBF7F1] p-8 shadow-xl dark:bg-[#2A1A14]">
          <button
            type="button"
            onClick={onHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A66E36] hover:underline dark:text-[#C58B4E] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to website
          </button>
          <Lock className="mt-6 h-8 w-8 text-[#C58B4E]" />
          <h1 className="mt-3 font-display text-2xl font-bold">Admin Console</h1>
          <p className="mt-1 text-xs text-[#4A2F25]/75 dark:text-[#E7D8C6]/70">
            Local browser storage CMS for menu prices, offers, orders, reservations, and
            enquiries.
          </p>
          <form onSubmit={handleLogin} className="mt-6 space-y-3">
            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-4 py-3 text-sm outline-none focus:border-[#C58B4E] dark:border-[#4A2F25] dark:bg-[#1E120E]"
            />
            {authErr && <p className="text-xs text-[#A6402B]">{authErr}</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#2A1A14] py-3 text-sm font-semibold text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    );
  }

  const currentCat = menuCategories.find((c) => c.id === selectedCatId) || menuCategories[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7D8C6] pb-5 dark:border-[#4A2F25]">
        <div>
          <button
            type="button"
            onClick={onHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A66E36] hover:underline dark:text-[#C58B4E] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to website
          </button>
          <h1 className="mt-1 font-display text-3xl font-bold">
            D&apos;ZURT Cafe Admin
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportJson}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#2A1A14] px-4 py-2 text-xs font-semibold text-[#F6EFE6] dark:bg-[#C58B4E] dark:text-[#1F1612] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> Export JSON
          </button>
          <button
            type="button"
            onClick={resetMenuCategories}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#C58B4E]/45 px-4 py-2 text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Menu
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            { id: "menu", label: "Menu & Prices" },
            { id: "offers", label: "Offers" },
            { id: "reservations", label: `Reservations (${reservations.length})` },
            { id: "orders", label: `Orders (${orders.length})` },
            { id: "enquiries", label: `Enquiries (${enquiries.length})` },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              tab === t.id
                ? "bg-[#C58B4E] text-[#1F1612]"
                : "bg-[#FBF7F1] text-[#4A2F25] hover:bg-[#E7D8C6] dark:bg-[#2A1A14] dark:text-[#E7D8C6]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-[#E7D8C6] bg-[#FBF7F1] p-6 dark:border-[#4A2F25] dark:bg-[#2A1A14]">
        {tab === "menu" && (
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <select
                value={selectedCatId}
                onChange={(e) => setSelectedCatId(e.target.value)}
                className="rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-4 py-2 text-sm font-medium dark:border-[#4A2F25] dark:bg-[#1E120E]"
              >
                {menuCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.items.length})
                  </option>
                ))}
              </select>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#7A8A6A]">
                <Save className="h-3.5 w-3.5" /> Changes save instantly to localStorage
              </span>
            </div>
            <div className="space-y-3">
              {currentCat.items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-4 py-3 dark:border-[#4A2F25] dark:bg-[#1E120E]"
                >
                  <p className="text-sm font-semibold">{item.name}</p>
                  {item.variants ? (
                    <div className="flex flex-wrap gap-3">
                      {item.variants.map((v, vi) => (
                        <label key={v.label} className="flex items-center gap-1.5 text-xs">
                          <span>{v.label}:</span>
                          <input
                            type="number"
                            value={v.price}
                            onChange={(e) =>
                              updateItemPrice(currentCat.id, item.id, Number(e.target.value) || 0, vi)
                            }
                            className="w-20 rounded-lg border border-[#C58B4E]/40 bg-[#FBF7F1] px-2 py-1 text-right tabular-nums dark:bg-[#2A1A14]"
                          />
                        </label>
                      ))}
                    </div>
                  ) : (
                    <label className="flex items-center gap-1.5 text-xs">
                      <span>Rs</span>
                      <input
                        type="number"
                        value={item.price ?? 0}
                        onChange={(e) =>
                          updateItemPrice(currentCat.id, item.id, Number(e.target.value) || 0)
                        }
                        className="w-24 rounded-lg border border-[#C58B4E]/40 bg-[#FBF7F1] px-2 py-1 text-right tabular-nums dark:bg-[#2A1A14]"
                      />
                    </label>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "offers" && (
          <div className="space-y-4">
            <h2 className="font-display text-xl font-semibold">Offer of the Day</h2>
            <input
              type="text"
              value={offers.offerOfTheDay.title}
              onChange={(e) =>
                updateOffers({
                  ...offers,
                  offerOfTheDay: { ...offers.offerOfTheDay, title: e.target.value },
                })
              }
              className="w-full rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-4 py-2.5 text-sm dark:border-[#4A2F25] dark:bg-[#1E120E]"
            />
            <textarea
              rows={2}
              value={offers.offerOfTheDay.description}
              onChange={(e) =>
                updateOffers({
                  ...offers,
                  offerOfTheDay: { ...offers.offerOfTheDay, description: e.target.value },
                })
              }
              className="w-full rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-4 py-2.5 text-sm dark:border-[#4A2F25] dark:bg-[#1E120E]"
            />
            <input
              type="text"
              value={offers.offerOfTheDay.priceNote}
              onChange={(e) =>
                updateOffers({
                  ...offers,
                  offerOfTheDay: { ...offers.offerOfTheDay, priceNote: e.target.value },
                })
              }
              className="w-full rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] px-4 py-2.5 text-sm dark:border-[#4A2F25] dark:bg-[#1E120E]"
            />
          </div>
        )}

        {tab === "reservations" && (
          <div className="space-y-3">
            {reservations.length === 0 ? (
              <p className="text-sm opacity-75">No reservations saved yet.</p>
            ) : (
              reservations.map((r) => (
                <div key={r.id} className="rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] p-4 text-xs dark:border-[#4A2F25] dark:bg-[#1E120E]">
                  <p className="font-semibold">
                    {r.id} · {r.name} ({r.phone})
                  </p>
                  <p className="mt-1 opacity-80">
                    {r.date} at {r.timeSlot} · {r.guests} guests · {r.seating} · {r.occasion}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "orders" && (
          <div className="space-y-3">
            {orders.length === 0 ? (
              <p className="text-sm opacity-75">No orders saved yet.</p>
            ) : (
              orders.map((o) => (
                <div key={o.id} className="rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] p-4 text-xs dark:border-[#4A2F25] dark:bg-[#1E120E]">
                  <p className="font-semibold">
                    {o.id} · {o.orderType.toUpperCase()} · {formatRs(o.total)} · {o.customerName} ({o.phone})
                  </p>
                  <p className="mt-1 opacity-80">
                    {o.items.map((i) => `${i.quantity}x ${i.name}`).join(", ")}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "enquiries" && (
          <div className="space-y-3">
            {enquiries.length === 0 ? (
              <p className="text-sm opacity-75">No enquiries saved yet.</p>
            ) : (
              enquiries.map((e) => (
                <div key={e.id} className="rounded-xl border border-[#E7D8C6] bg-[#F6EFE6] p-4 text-xs dark:border-[#4A2F25] dark:bg-[#1E120E]">
                  <p className="font-semibold uppercase">
                    {e.type} · {e.name} {e.phone ? `(${e.phone})` : ""} {e.email || ""}
                  </p>
                  <p className="mt-1 opacity-80">{e.details}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
