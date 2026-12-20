"use client";

import { useId, useRef, useState } from "react";

type Panel = { label: string; content: React.ReactNode };

export default function ProductTabs({ panels }: { panels: Panel[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <section className="product-tabs home-section">
      <div role="tablist" aria-label="Product information" className="tab-list">
        {panels.map((panel, index) => (
          <button
            key={panel.label}
            ref={(element) => {
              buttons.current[index] = element;
            }}
            role="tab"
            id={id + "-tab-" + index}
            aria-controls={id + "-panel-" + index}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              const next =
                event.key === "ArrowRight"
                  ? (index + 1) % panels.length
                  : event.key === "ArrowLeft"
                    ? (index + panels.length - 1) % panels.length
                    : event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? panels.length - 1
                        : -1;
              if (next < 0) return;
              event.preventDefault();
              setActive(next);
              buttons.current[next]?.focus();
            }}
          >
            {panel.label}
          </button>
        ))}
      </div>
      {panels.map((panel, index) => (
        <div
          key={panel.label}
          role="tabpanel"
          id={id + "-panel-" + index}
          aria-labelledby={id + "-tab-" + index}
          hidden={active !== index}
          className="tab-panel"
        >
          {panel.content}
        </div>
      ))}
    </section>
  );
}
