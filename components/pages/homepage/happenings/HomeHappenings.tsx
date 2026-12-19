import Link from "next/link";
import type { IMHappening, IHappening } from "@/types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parseDate(date: string) {
  const [year = "", month = "1", day = ""] = (date ?? "").slice(0, 10).split("-");
  return { day, month: MONTHS[Number(month) - 1] ?? "", year };
}

const hasHtml = (value: string) => /<[a-z][\s\S]*>/i.test(value ?? "");
const stripHtml = (value: string) => (value ?? "").replace(/<[^>]*>/g, "");

export default function HomeHappenings({data, modularData }: {data:IHappening; modularData: IMHappening[] }) {
  if (!modularData?.length) return null;

  const [large, ...rest] = modularData;
  const small = rest.slice(0, 4);

  return (
    <section className="hapening">
      <div className="container-lg">
        {data?.subtitle && (
          <div className="heading">
            <h5 className="title_24" data-aos="fade-up" data-aos-duration="800" dangerouslySetInnerHTML={{__html:data.subtitle}} />
          </div>
        )}
        

        <div className="alum_grid">
          {/* Large card */}
          <div className="hplg">
            <figure data-aos="fade-up" data-aos-duration="800">
              <img src={large.image} alt={stripHtml(large.title)} className="img-fluid w-100" />
              <figcaption>
                <div className="hpdetail">
                  <h5>
                    {(() => {
                      const d = parseDate(large.date);
                      return `${d.day}.${d.month}.${d.year}`;
                    })()}
                  </h5>
                  <p dangerouslySetInnerHTML={{ __html: large.title }} />
                </div>
              </figcaption>
              <Link href={`/happenings/${large.slug}`} className="link_stretched" aria-label={stripHtml(large.title)} />
            </figure>
          </div>

          {/* Small cards */}
          <div className="hpsm">
            {small.map((item, index) => {
              const d = parseDate(item.date);

              return (
                <figure
                  key={item.id}
                  data-aos="fade-up"
                  data-aos-duration="800"
                  data-aos-delay={200 + index * 100}
                >
                  <img src={item.image} alt={stripHtml(item.title)} className="img-fluid w-100" />
                  <figcaption>
                    {hasHtml(item.title) ? (
                      <>
                        <div className="date_link">
                          <div className="date">
                            <h5>{d.day}</h5>
                            <p>{d.month} <span>{d.year.slice(2)}</span></p>
                          </div>
                          <div className="left_btn btn_hovefct">
                            <img src="/images/icons/left-errow.svg" alt="icon" />
                          </div>
                        </div>
                        <div className="hpdetail" dangerouslySetInnerHTML={{ __html: item.title }} />
                      </>
                    ) : (
                      <div className="hpdetail">
                        <h5>{`${d.day}.${d.month}.${d.year}`}</h5>
                        <p>{item.title}</p>
                      </div>
                    )}
                  </figcaption>
                  <Link href={`/happenings/${item.slug}`} className="link_stretched" aria-label={stripHtml(item.title)} />
                </figure>
              );
            })}
          </div>
        </div>

        {data?.btnlink && (
          <Link href={data.btnlink} className="load_more" data-aos="fade-up" data-aos-duration="800" data-aos-delay="600">
            <div className="line"></div>
            <p>Learn More</p>
          </Link>
        )}

        
      </div>
    </section>
  );
}