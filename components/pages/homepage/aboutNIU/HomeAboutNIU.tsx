import Counter from "../../../common/Counter";
import AboutSlider from "./AboutSlider";
import AboutLogoSlider from "./AboutLogoSlider";
import "./homeAboutNIU.css";

interface ISlide {
  thumbnail: string;
  videourl: string;
  videoiframe: string;
  videoupload: string;
  count: string;
  addtext: string;
  hasplus: boolean;
  title: string;
}

interface ILogo {
  alt: string;
  image: string;
}

interface IAboutNIU {
  subtitle: string;
  title: string;
  slidesgroup: ISlide[];
  logosheading: string;
  logodesc: string;
  logosgroup: ILogo[];
}

export default function HomeAboutNIU({ data }: { data: IAboutNIU }) {
  return (
    <section className="about_niu">
      <div className="container-md">
        <div className="heading">
          {data?.subtitle && (
            <h5
              className="title_24"
              data-aos="fade-up"
              data-aos-duration="800"
              dangerouslySetInnerHTML={{ __html: data.subtitle }}
            />
          )}
          {data?.title && (
            <blockquote
              className="title_45"
              data-aos="fade-up"
              data-aos-duration="800"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
          )}
        </div>

        {data?.slidesgroup?.length > 0 && (
          <AboutSlider
            slides={data.slidesgroup.map((slide) => ({
              image: slide.thumbnail,
              videoupload: slide.videoupload,
              videourl: slide.videourl,
              videoiframe: slide.videoiframe,
              title: slide.title,
              counter: (
                <>
                  <Counter start={10} target={slide.count} />
                  {slide.addtext}
                  {slide.hasplus && <sup>+</sup>}
                </>
              ),
            }))}
          />
        )}
      </div>

      <div className="container">
        <div className="abt_logo" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
          <div className="abtlogo_grid">
            <div className="abt_title">
              {data?.logosheading && (
                <h5 dangerouslySetInnerHTML={{ __html: data.logosheading }} />
              )}
              {data?.logodesc && (
                <p dangerouslySetInnerHTML={{ __html: data.logodesc }} />
              )}
            </div>
            {data?.logosgroup?.length > 0 && (
              <div className="about_logo">
                <AboutLogoSlider logos={data.logosgroup} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}