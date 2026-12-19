"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import Link from "next/link";
import WhyLogoSlider from "./WhyLogoSlider";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./homeWhyChoose.css";

interface ITabs {
  tabname: string;
  title: string;
  description: string;
  link: string;
  image: string;
}

interface IWhyChoose {
  subtitle: string;
  tabsgroup: ITabs[];
}

export default function HomeWhyChoose({ data }: { data: IWhyChoose }) {
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(true);

  const tabs = data?.tabsgroup ?? [];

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

  if (tabs.length === 0) return null;

  return (
    <section className="why_choose">
      <div className="container-lg max-container-lg">
        <div className="why_inner">
          {data?.subtitle && (
            <div className="heading">
              <h4
                className="title_24"
                data-aos="fade-up"
                data-aos-duration="800"
                dangerouslySetInnerHTML={{ __html: data.subtitle }}
              />
            </div>
          )}

          <div className="tab_accordian">
            {/* Desktop tabs */}
            <ul className="nav-tabs" role="tablist" data-aos="fade-up" data-aos-duration="800">
              {tabs.map((tab, index) => (
                <li className="nav-item" role="presentation" key={tab.tabname}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active === index}
                    className={`nav-link ${active === index ? "active" : ""}`}
                    onClick={() => selectTab(index)}
                  >
                    {tab.tabname}
                  </button>
                </li>
              ))}
            </ul>

            <div className="tab-content">
              {tabs.map((tab, index) => {
                const isActive = active === index;
                const isOpen = isActive && mobileOpen;

                return (
                  <div
                    className={`tab-pane accordion-item ${isActive ? "active" : ""}`}
                    key={tab.tabname}
                  >
                    {/* Mobile accordion header */}
                    <div className="accordion-header">
                      <button
                        type="button"
                        className={`accordion-button ${isOpen ? "" : "collapsed"}`}
                        aria-expanded={isOpen}
                        onClick={() => toggleAccordion(index)}
                      >
                        {tab.tabname}
                      </button>
                    </div>

                    <div className={`accordion-collapse ${isOpen ? "show" : ""}`}>
                      <div className="accordion-body">
                        <div className="why_grid">
                          <div className="why_text">
                            {tab?.title && (
                              <h5
                                className="title_45"
                                dangerouslySetInnerHTML={{ __html: tab.title }}
                              />
                            )}
                            {tab?.description && (
                              <p dangerouslySetInnerHTML={{ __html: tab.description }} />
                            )}
                            {tab?.link && (
                              <Link href={tab.link} className="load_more">
                                <div className="line"></div>
                                <p>Learn More</p>
                              </Link>
                            )}
                            {/* Logos are not in the API, so only the first tab shows them */}
                            {index === 0 && (
                              <div className="hychose_logo">
                                <WhyLogoSlider />
                              </div>
                            )}
                          </div>

                          {tab?.image && (
                            <figure className="shine_effect">
                              <img src={tab.image} alt={tab.tabname} className="img w-100" />
                            </figure>
                          )}
                        </div>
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