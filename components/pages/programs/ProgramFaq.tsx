"use client";

import { useId, useState } from "react";

interface IFaq {
  question: string;
  answer: string;
}

export default function ProgramFaq({
  data,
  title = "Frequently Asked Questions",
}: {
  data: IFaq[];
  title?: string;
}) {
  const uid = useId();
  const [openItems, setOpenItems] = useState<number[]>([0]); // pehla open

  if (!data?.length) return null;

  const toggle = (idx: number) => {
    setOpenItems((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  return (
    <section className="program_faq" id="faqs">
      <div className="container">
        <div className="program_fawttl">
          <blockquote>{title}</blockquote>
        </div>

        <div className="accordion">
          {data.map((faq, idx) => {
            const isOpen = openItems.includes(idx);
            const headingId = `${uid}-heading-${idx}`;
            const panelId = `${uid}-panel-${idx}`;

            return (
              <div className="accordion-item" key={idx}>
                <h2 className="accordion-header" id={headingId}>
                  <button
                    className={`accordion-button ${isOpen ? "" : "collapsed"}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                  >
                    {faq.question}
                  </button>
                </h2>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={headingId}
                  className={`accordion-collapse ${isOpen ? "show" : ""}`}
                >
                  <div className="accordion-inner">
                    <div
                      className="accordion-body"
                      
                    >
                        <p dangerouslySetInnerHTML={{ __html: faq.answer }} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}