export default function HomeSocialWall() {
  return (
    <section className="social_wall">
      <div className="container">
        <div className="heading">
          <h5
            className="title_24"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
          >
            NIU Social Wall
          </h5>
        </div>
        <div className="social_grid">
          <figure
            className="img-fluid w-100 shine_effect"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
          >
            <img
              src="/images/homepage/social/hm-social1.webp"
              className="img-fluid w-100"
              alt="NIU Social Wall"
            />
          </figure>
          <figure
            className="img-fluid w-100 shine_effect"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="300"
          >
            <img
              src="/images/homepage/social/hm-social2.webp"
              className="img-fluid w-100"
              alt="NIU Social Wall"
            />
          </figure>
          <figure
            className="img-fluid w-100 shine_effect"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="400"
          >
            <img
              src="/images/homepage/social/hm-social3.webp"
              className="img-fluid w-100"
              alt="NIU Social Wall"
            />
          </figure>
          <figure
            className="img-fluid w-100 shine_effect"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="500"
          >
            <img
              src="/images/homepage/social/hm-social4.webp"
              className="img-fluid w-100"
              alt="NIU Social Wall"
            />
          </figure>
        </div>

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
