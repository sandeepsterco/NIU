import Image from "next/image";
import "./homeAchievements.css";
import Link from "next/link";

interface IAchievements {
  id: number;
  logo: string | null;
  title: string | null;
  short_desc: string | null;
  is_solid: boolean | number | string | null;
  bg_image: string | null;
  image: string | null;
  count: string | null;
  location: string | null;
  slug: string;
}

interface ICMS{
  btnlink:string;
}

const stripHtml = (value?: string | null) => (value ? value.replace(/<[^>]*>/g, "") : "");

export default function HomeAchievements({ data, cmsData }: { data: IAchievements[]; cmsData:ICMS }) {
  return (
    <section className="hmachivment">
      <div className="container">
        {data?.length > 0 && (
          <div className="achivmnt_grid">
            {data.map((item, index) => {
              const aos = {
                "data-aos": "fade-up",
                "data-aos-duration": "800",
                "data-aos-delay": 200 + index * 100,
              };
              const cardImage = item.bg_image || item.image;
              const isSolid = !!item.is_solid;
              const hasCaption = !!(item.title || item.count || item.short_desc);

              
              if (isSolid) {
                return (
                  <div className="ach_box solid" key={item.id} {...aos}>
                    {item.count && (
                      <div className="fact" dangerouslySetInnerHTML={{ __html: item.count }} />
                    )}
                    {item.location && <span className="d-block">{item.location}</span>}
                    {item.title && <blockquote dangerouslySetInnerHTML={{ __html: item.title }} />}
                    {item.short_desc && <p dangerouslySetInnerHTML={{ __html: item.short_desc }} />}
                  </div>
                );
              }

              
              if (cardImage && hasCaption) {
                return (
                  <div className="ach_box" key={item.id} {...aos}>
                    <figure>
                      <img
                        src={cardImage}
                        alt={stripHtml(item.title) || "achievement"}
                        className="img-fluid w-100"
                      />
                      <figcaption>
                        {item.short_desc && <p dangerouslySetInnerHTML={{ __html: item.short_desc }} />}
                        {item.count && <blockquote dangerouslySetInnerHTML={{ __html: item.count }} />}
                        {item.title && <p dangerouslySetInnerHTML={{ __html: item.title }} />}
                      </figcaption>
                    </figure>
                  </div>
                );
              }

              
              if (cardImage) {
                return (
                  <div className="ach_box" key={item.id} {...aos}>
                    <figure className="shine_effect">
                      <Image width={355} height={340} loading="lazy" src={cardImage} alt="achievement" className="img-fluid w-100" />
                    </figure>
                  </div>
                );
              }

              
              return (
                <div className="ach_box" key={item.id} {...aos}>
                  {item.logo && (
                    <div className="logo">
                      <Image
                        src={item.logo}
                        alt={stripHtml(item.title) || "logo"}
                        sizes="(max-width: 767px) 80px, 99px"
                        className="img-fluid"
                        width={100}
                        height={70}
                      />
                    </div>
                  )}
                  {item.title && <blockquote dangerouslySetInnerHTML={{ __html: item.title }} />}
                  {item.short_desc && <p dangerouslySetInnerHTML={{ __html: item.short_desc }} />}
                </div>
              );
            })}
          </div>
        )}

        {cmsData?.btnlink && (
          <Link
            href={cmsData.btnlink}
            className="load_more"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="1000"
          >
            <div className="line"></div>
            <p>Load More Achievements</p>
          </Link>
        )}
        
      </div>
    </section>
  );
}