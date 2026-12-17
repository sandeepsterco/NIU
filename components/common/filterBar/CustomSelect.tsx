"use client";

import { useId, useState, type KeyboardEvent } from "react";
import '@/styles/nice-select.css'
import '@/styles/common.css'

export type Option = { label: string; value: string };

type CustomSelectProps = {
  placeholder: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
};

export default function CustomSelect({ placeholder, options, value, onChange }: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  const items = [{ label: placeholder, value: "" }, ...options];
  const index = Math.max(0, items.findIndex((item) => item.value === value));

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen((prev) => !prev);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      const next = Math.min(items.length - 1, Math.max(0, index + step));
      onChange(items[next].value);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div
      className={`nice-select form-select custm_select ${open ? "open" : ""}`}
      tabIndex={0}
      role="combobox"
      aria-label={placeholder}
      aria-expanded={open}
      aria-controls={listId}
      onClick={() => setOpen((prev) => !prev)}
      onBlur={() => setOpen(false)}
      onKeyDown={handleKeyDown}
    >
      <span className="current">{items[index].label}</span>
      <ul className="list" role="listbox" id={listId}>
        {items.map((item, i) => (
          <li
            key={item.value}
            role="option"
            aria-selected={i === index}
            className={`option ${i === index ? "selected focus" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              onChange(item.value);
              setOpen(false);
            }}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}