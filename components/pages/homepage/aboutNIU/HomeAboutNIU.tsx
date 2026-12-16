import Counter from "../../../common/Counter";
import AboutSlider from "./AboutSlider";
import AboutLogoSlider from "./AboutLogoSlider";
import "./homeAboutNIU.css";

export default function HomeAboutNIU() {
  return (
    <section className="about_niu">
      <div className="container-md">
        <div className="heading">
          <h5 className="title_24" data-aos="fade-up" data-aos-duration="800">About NIU</h5>
          <blockquote className="title_45" data-aos="fade-up" data-aos-duration="800">
            Accreditation, Global Recognition, <span>& Commitment to Excellence</span>
          </blockquote>
        </div>

        <AboutSlider
          slides={[
            { image: "/images/homepage/about-niu/about-hmslide1.webp", count: 80 },
            { image: "/images/homepage/about-niu/about-hmslide2.webp", count: 70 },
            { image: "/images/homepage/about-niu/about-hmslide3.webp", count: 60 },
          ].map((slide) => ({
            ...slide,
            counter: <Counter start={10} target={slide.count} />,
          }))}
        />
      </div>

      <div className="container">
        <div className="abt_logo" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
          <div className="abtlogo_grid">
            <div className="abt_title">
              <h5>Industry Collaboration</h5>
              <p>Real-world learning through partnerships</p>
            </div>
            <div className="about_logo">
              <AboutLogoSlider />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}