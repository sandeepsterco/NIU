"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import WhyLogoSlider from "./WhyLogoSlider";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./homeWhyChoose.css";

const tabs = [
  { title: "Collaborations", hasContent: true, hasLogos: true },
  { title: "Clubs & Societies", hasContent: true, hasLogos: false },
  { title: "Centers of Excellence", hasContent: false, hasLogos: false },
  { title: "Virtual Tour", hasContent: false, hasLogos: false },
];

export default function HomeWhyChoose() {
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(true);

  // Recalculate AOS positions when the visible content changes
  useEffect(() => {
    AOS.refresh();
    ScrollTrigger.refresh();
  }, [active, mobileOpen]);

  const selectTab = (index: number) => {
    setActive(index);
    setMobileOpen(true);
  };

  const toggleAccordion = (index: number) => {
    if (index === active) setMobileOpen((open) => !open);
    else selectTab(index);
  };

  return (
    <section className="why_choose">
      <div className="container-lg max-container-lg">
        <div className="why_inner">
          <div className="heading">
            <h4 className="title_24" data-aos="fade-up" data-aos-duration="800">Why Choose Us</h4>
          </div>

          <div className="tab_accordian">
            {/* Desktop tabs */}
            <ul className="nav-tabs" role="tablist" data-aos="fade-up" data-aos-duration="800">
              {tabs.map((tab, index) => (
                <li className="nav-item" role="presentation" key={tab.title}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active === index}
                    className={`nav-link ${active === index ? "active" : ""}`}
                    onClick={() => selectTab(index)}
                  >
                    {tab.title}
                  </button>
                </li>
              ))}
            </ul>

            <div className="tab-content">
              {tabs.map((tab, index) => {
                const isActive = active === index;
                const isOpen = isActive && mobileOpen;

                return (
                  <div className={`tab-pane accordion-item ${isActive ? "active" : ""}`} key={tab.title}>
                    {/* Mobile accordion header */}
                    <div className="accordion-header">
                      <button
                        type="button"
                        className={`accordion-button ${isOpen ? "" : "collapsed"}`}
                        aria-expanded={isOpen}
                        onClick={() => toggleAccordion(index)}
                      >
                        {tab.title}
                      </button>
                    </div>

                    <div className={`accordion-collapse ${isOpen ? "show" : ""}`}>
                      <div className="accordion-body">
                        {tab.hasContent ? (
                          <div className="why_grid">
                            <div className="why_text">
                              <h5 className="title_45">
                                Real-world learning <span>through Global partnerships</span>
                              </h5>
                              <p>
                                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
                                doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
                                veritatis et quasi architecto beatae vitae dicta sunt explicabo
                              </p>
                              <a href="#0" className="load_more">
                                <div className="line"></div>
                                <p>Learn More</p>
                              </a>
                              {tab.hasLogos && (
                                <div className="hychose_logo">
                                  <WhyLogoSlider />
                                </div>
                              )}
                            </div>
                            <figure className="shine_effect">
                              <img src="/images/homepage/why-choose/why-shose-colobration.webp" alt={tab.title} className="img w-100" />
                            </figure>
                          </div>
                        ) : (
                          <strong>{tab.title}</strong>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}