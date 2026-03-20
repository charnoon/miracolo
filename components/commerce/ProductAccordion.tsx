"use client";

import { useState } from "react";

interface AccordionItem {
  key: string;
  label: string;
  content: string | null;
}

interface ProductAccordionProps {
  items: AccordionItem[];
}

export function ProductAccordion({ items }: ProductAccordionProps) {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {items.map(({ key, label, content }) => (
        <div
          key={key}
          className="group accordion-item border-b border-gold/20 pb-4 last:border-0"
        >
          <button
            type="button"
            onClick={() => setOpenKey(openKey === key ? null : key)}
            className="accordion-summary w-full cursor-pointer text-left font-sans text-[10px] font-medium uppercase tracking-widest text-foreground transition-colors duration-200 hover:text-gold"
          >
            {label}
          </button>
          {openKey === key && content && (
            <p className="accordion-content mt-2 text-sm uppercase tracking-widest text-foreground-muted">
              {content}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
