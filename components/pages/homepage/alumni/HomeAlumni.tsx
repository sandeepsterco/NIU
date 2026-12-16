import Counter from "@/components/common/Counter";
import AlumniSlider from "./AlumniSlider";

export default function HomeAlumni() {
  return (
    <section className="alumni_wrap">
      <div className="container max-container">
        <div className="alum_grid">
          <div className="alum_text">
            <div className="alum_head" data-aos="fade-up" data-aos-duration="800">
              <h5>ALUMNI</h5>
              <blockquote className="title_45">
                Hear from <span>Our Achievers</span>
              </blockquote>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium</p>
              <a href="#0" className="load_more">
                <div className="line"></div>
                <p>Learn More</p>
              </a>
            </div>
            <div className="counter_wrap">
              <div className="counter">
                <Counter start={0} target={25} />K<sup>+</sup>
              </div>
              <p>Alumni Network</p>
            </div>
          </div>

          <div className="alumni_slidewrap">
            <AlumniSlider />
          </div>
        </div>
      </div>
    </section>
  );
}