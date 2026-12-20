"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import type { Category, Brand } from "@/lib/catalog";
export function Filters({
  categories,
  brands,
  children,
}: {
  categories: Category[];
  brands: Brand[];
  children: React.ReactNode;
}) {
  const router = useRouter(),
    params = useSearchParams(),
    [pending, start] = useTransition();
  function update(key: string, value: string, append = false) {
    const p = new URLSearchParams(params.toString());
    if (append) {
      const all = p.getAll(key);
      p.delete(key);
      (all.includes(value)
        ? all.filter((v) => v !== value)
        : [...all, value]
      ).forEach((v) => p.append(key, v));
    } else if (value) p.set(key, value);
    else p.delete(key);
    p.delete("page");
    start(() => router.replace("/search?" + p.toString(), { scroll: false }));
  }
  const clear = () => {
    start(() =>
      router.replace("/search?q=" + encodeURIComponent(params.get("q") || ""), {
        scroll: false,
      }),
    );
  };
  return (
    <>
      <aside className="panel filter">
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Filters</h2>
        <h3>Categories</h3>
        <div className="filter-list">
          {categories.map((c) => (
            <label key={c._id}>
              <input
                type="checkbox"
                checked={params.getAll("category").includes(c._id)}
                onChange={() => update("category", c._id, true)}
              />{" "}
              {c.name}
            </label>
          ))}
        </div>
        <h3>Price Range</h3>
        <form
          key={(params.get("min") || "") + ":" + (params.get("max") || "")}
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const p = new URLSearchParams(params.toString());
            for (const key of ["min", "max"]) {
              const value = String(data.get(key) || "");
              if (value) p.set(key, value);
              else p.delete(key);
            }
            start(() =>
              router.replace("/search?" + p.toString(), { scroll: false }),
            );
          }}
        >
          <input
            name="min"
            type="number"
            min="0"
            placeholder="Min"
            aria-label="Minimum price"
            defaultValue={params.get("min") || ""}
          />{" "}
          <input
            name="max"
            type="number"
            min="0"
            placeholder="Max"
            aria-label="Maximum price"
            defaultValue={params.get("max") || ""}
          />
          <button className="primary" style={{ marginTop: 8 }}>
            Apply
          </button>
        </form>
        <div className="chips">
          {[500, 1000, 5000, 10000].map((n) => (
            <button
              key={n}
              onClick={() => {
                update("max", String(n));
              }}
            >
              Under {n >= 1000 ? n / 1000 + "K" : n}
            </button>
          ))}
        </div>
        <h3>Brands</h3>
        <div className="filter-list">
          {brands.map((b) => (
            <label key={b._id}>
              <input
                type="checkbox"
                checked={params.getAll("brand").includes(b._id)}
                onChange={() => update("brand", b._id, true)}
              />{" "}
              {b.name}
            </label>
          ))}
        </div>
        <button className="outline" onClick={clear}>
          Clear All Filters
        </button>
      </aside>
      <div className="search-tools">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            update("q", String(f.get("q") || ""));
          }}
        >
          <input
            key={params.get("q") || ""}
            name="q"
            defaultValue={params.get("q") || ""}
            placeholder="Search products..."
            aria-label="Search products"
          />
          <button className="primary">Search</button>
        </form>
        <div className="toolbar">
          <div className="button-row">
            <button className="outline" onClick={() => update("view", "grid")}>
              Grid
            </button>
            <button className="outline" onClick={() => update("view", "list")}>
              List
            </button>
          </div>
          <label>
            Sort by{" "}
            <select
              value={params.get("sort") || "relevance"}
              onChange={(e) => update("sort", e.target.value)}
            >
              {[
                ["relevance", "Relevance"],
                ["low", "Price low to high"],
                ["high", "Price high to low"],
                ["rating", "Rating"],
                ["new", "Newest"],
              ].map(([v, n]) => (
                <option key={v} value={v}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="chips">
          {["category", "brand", "min", "max"].flatMap((k) =>
            params.getAll(k).map((v) => (
              <button
                key={k + v}
                onClick={() => {
                  const p = new URLSearchParams(params.toString());
                  p.delete(k, v);
                  start(() => router.replace("/search?" + p.toString()));
                }}
              >
                {categories.find((c) => c._id === v)?.name ||
                  brands.find((b) => b._id === v)?.name ||
                  v}{" "}
                ×
              </button>
            )),
          )}
          <button onClick={clear}>Clear all</button>
        </div>
        {pending && <p>Searching products...</p>}
        {children}
      </div>
    </>
  );
}
