"use client";

import { useId, useState } from "react";

export function Accordion({
  items
}: {
  items: Array<{ title: string; content: React.ReactNode }>;
}) {
  return (
    <div className="accordion">
      {items.map((item) => (
        <AccordionItem key={item.title} title={item.title}>
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
}

function AccordionItem({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="accordion-item">
      <h3>
        <button
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
        >
          {title}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      </h3>
      <div id={id} hidden={!open} className="accordion-content">
        {children}
      </div>
    </div>
  );
}
