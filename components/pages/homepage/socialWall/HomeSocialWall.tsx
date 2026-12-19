import Image from "next/image";

interface ISocial {
  image: string;
  alt: string;
}

interface ISocialWall {
  subtitle: string;
  socialgroup: ISocial[];
}

export default function HomeSocialWall({ data }: { data: ISocialWall }) {
  return (
    <section className="social_wall">
      <div className="container">
        {data?.subtitle && (
          <div className="heading">
            <h5
              className="title_24"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="200"
              dangerouslySetInnerHTML={{ __html: data.subtitle }}
            />
          </div>
        )}

        {data?.socialgroup?.length > 0 && (
          <div className="social_grid">
            {data.socialgroup.map((item, index) => (
              <figure
                key={index}
                className="img-fluid w-100 shine_effect"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay={200 + index * 100}
              >
                <Image
                  src={item.image || '/images/placeholder/347_433.webp'}
                  className="img-fluid w-100"
                  alt={item.alt || "NIU Social Wall"}
                  width={347}
                  height={433}
                />
              </figure>
            ))}
          </div>
        )}

        {/* Static for now, not part of the API */}
        <div
          className="social_link"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="600"
        >
          <a href="#0">
            <img src="/images/icons/f.svg" alt="social media" />
          </a>
          <a href="#0">
            <img src="/images/icons/x.svg" alt="social media" />
          </a>
          <a href="#0">
            <img src="/images/icons/u.svg" alt="social media" />
          </a>
          <a href="#0">
            <img src="/images/icons/i.svg" alt="social media" />
          </a>
          <a href="#0">
            <img src="/images/icons/in.svg" alt="social media" />
          </a>
        </div>
      </div>
    </section>
  );
}