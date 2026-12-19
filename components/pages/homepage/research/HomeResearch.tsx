import "./homeResearch.css";
import Link from "next/link";
import Counter from "../../../common/Counter";

interface IInfo {
  count: string;
  hasplus: boolean;
  title: string;
}

interface IResearchItem {
  image: string;
  alt: string;
  title: string;
  url: string;
}

interface IResearch {
  subtitle: string;
  title: string;
  subdescription: string;
  btnlink: string;
  totalvalue: string;
  addtext: string;
  hasplus: boolean;
  valuetext: string;
  infogroup: IInfo[];
  researchgroup: IResearchItem[];
}

export default function HomeResearch({ data }: { data: IResearch }) {
  return (
    <section className="research">
      <div className="container">
        <div className="research_top">
          <div className="heading">
            {data?.subtitle && (
              <h3
                data-aos="fade-up"
                data-aos-duration="800"
                dangerouslySetInnerHTML={{ __html: data.subtitle }}
              />
            )}
            {data?.title && (
              <blockquote
                data-aos="fade-up"
                data-aos-duration="800"
                dangerouslySetInnerHTML={{ __html: data.title }}
              />
            )}
          </div>

          <div className="btn_para">
            {data?.subdescription && (
              <p
                data-aos="fade-up"
                data-aos-duration="800"
                dangerouslySetInnerHTML={{ __html: data.subdescription }}
              />
            )}
            {data?.btnlink && (
              <Link
                href={data.btnlink}
                className="load_more"
                data-aos="fade-up"
                data-aos-duration="800"
              >
                <div className="line"></div>
                <p>Learn More</p>
              </Link>
            )}
          </div>
        </div>

        {data?.researchgroup?.length > 0 && (
          <div className="rech_grid">
            {data.researchgroup.map((item, index) => (
              <div
                className="rech_box"
                key={index}
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay={200 + index * 100}
              >
                <figure className="shine_effect">
                  <img src={item.image} alt={item.alt || "research"} className="img w-100" />
                </figure>
                <div className="rech_detl">
                  {item.title && <p dangerouslySetInnerHTML={{ __html: item.title }} />}
                  <div className="round_btn btn_hovefct">
                    <img src="/images/icons/left-errow.svg" alt="icon" />
                  </div>
                </div>
                {item.url && (
                  <Link
                    href={item.url}
                    className="link_stretched"
                    aria-label={item.alt || "research"}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        <ul
          className="rech_fact"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="700"
        >
          {data?.totalvalue && (
            <li>
              <div className="counter">
                <span>₹</span>
                <Counter start={0} target={data.totalvalue} />
                {data?.addtext}
                {data?.hasplus && <sup>+</sup>}
              </div>
              {data?.valuetext && (
                <p dangerouslySetInnerHTML={{ __html: data.valuetext }} />
              )}
            </li>
          )}

          {data?.infogroup?.map((info) => (
            <li key={info.title}>
              <div className="counter">
                <Counter start={0} target={info.count} />
                {info?.hasplus && <sup>+</sup>}
              </div>
              {info?.title && (
                <p dangerouslySetInnerHTML={{ __html: info.title }} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}