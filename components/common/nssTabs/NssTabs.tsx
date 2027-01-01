"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";

export type NssTab = { title: string; image: string; imagealt: string };

const QUERY = "(min-width: 992px)";

const subscribe = (callback: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};

export default function NssTabs({ content, tabs }: { content: ReactNode; tabs: NssTab[] }) {
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(true);
  const isDesktop = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => true);

  // mobile: open tab par dobara click karne se band hoga
  const toggle = (index: number) => {
    if (index === active) setMobileOpen((open) => !open);
    else {
      setActive(index);
      setMobileOpen(true);
    }
  };

  return (
    <div className="nss-sec-grid" style={isDesktop ? undefined : { display: "block" }}>
      <div className="nss-grp" style={isDesktop ? undefined : { margin: 0 }}>
        {content}

        {isDesktop && (
          <div className="nss-tabs">
            <ul className="nav nav-tabs" role="tablist" style={{ listStyle: "none", padding: 0 }}>
              {tabs.map((tab, index) => (
                <li className="nav-item" role="presentation" key={index}>
                  <button
                    type="button"
                    role="tab"
                    className={`nav-link ${active === index ? "active" : ""}`}
                    aria-selected={active === index}
                    onClick={() => setActive(index)}
                  >
                    {tab.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="tab-content accordion">
        {tabs.map((tab, index) => {
          const isActive = active === index;
          const isOpen = isDesktop ? isActive : isActive && mobileOpen;

          return (
            <div
              className={`tab-pane accordion-item ${isActive ? "show active" : ""}`}
              role="tabpanel"
              key={index}
              style={isDesktop && !isActive ? { display: "none" } : undefined}
            >
              {!isDesktop && (
                <div className="accordion-header">
                  <button
                    type="button"
                    className={`accordion-button ${isOpen ? "" : "collapsed"}`}
                    aria-expanded={isOpen}
                    onClick={() => toggle(index)}
                    style={{ background: "var(--color_46)", color: "var(--color_white)" }}
                  >
                    {tab.title}
                  </button>
                </div>
              )}

              <div className="accordion-collapse" style={isOpen ? undefined : { display: "none" }}>
                <div className="accordion-body">
                  {tab.image && (
                    <figure>
                      <img src={tab.image} alt={tab.imagealt || tab.title} className="img-fluid w-100" />
                    </figure>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}