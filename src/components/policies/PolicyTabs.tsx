"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { policyGroups } from "@/data/policies";
import { Icon } from "@/components/ui/Icon";

/** WAI-ARIA tabs: arrow keys / Home / End move between tabs, only the active tab is in the tab order. */
export function PolicyTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const last = policyGroups.length - 1;
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const g = policyGroups[active];

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-12">
      <div
        role="tablist"
        aria-label="Hotel policies"
        aria-orientation="vertical"
        onKeyDown={onKey}
        className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
      >
        {policyGroups.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`tab-${p.id}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`panel-${p.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="shrink-0 rounded-full border border-plum-900/15 px-5 py-3 text-left text-sm font-medium text-plum-900 transition-all duration-500 ease-luxe hover:border-plum-900/40 aria-selected:border-plum-900 aria-selected:bg-plum-900 aria-selected:text-beige-50 lg:rounded-2xl lg:px-6 lg:py-4"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div
        key={g.id}
        id={`panel-${g.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${g.id}`}
        tabIndex={0}
        className="animate-[fadein_0.5s_ease-out] rounded-[1.6rem] border border-beige-200 bg-beige-50 p-8 shadow-soft sm:p-10"
      >
        <h3 className="display text-3xl text-plum-900 sm:text-4xl">{g.title}</h3>
        <p className="mt-3 text-muted">{g.intro}</p>
        <ul className="mt-8 space-y-4">
          {g.items.map((item) => (
            <li key={item} className="flex gap-4">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold-400/60 text-gold-700">
                <Icon name="check" size={14} />
              </span>
              <span className="text-plum-900">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
