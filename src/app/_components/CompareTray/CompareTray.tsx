"use client";
import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { money, priceOf } from "@/lib/catalog";
import { useShopping } from "@/lib/redux/useShopping";
export function CompareTray() {
  const { compare, toggleCompare, add } = useShopping();
  const [open, setOpen] = useState(false);
  if (!compare.length) return null;
  return (
    <>
      <div className="compare-tray">
        <b>{compare.length} selected</b>
        <button className="primary" onClick={() => setOpen(true)}>
          Compare
        </button>
        <button
          className="outline"
          onClick={() => compare.forEach(toggleCompare)}
        >
          Clear
        </button>
      </div>
      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <div
            className="modal compare-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Compare products"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              <X size={18} />
            </button>
            <h2>Compare Products</h2>
            <div className="compare-grid">
              {compare.map((p) => (
                <div key={p._id}>
                  <Image
                    src={p.imageCover}
                    alt={p.title}
                    width={130}
                    height={130}
                    style={{ objectFit: "contain" }}
                  />
                  <b>{p.title}</b>
                  <p>{money(priceOf(p))}</p>
                  <small>{p.ratingsAverage} / 5</small>
                  <button className="primary" onClick={() => add(p._id)}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
