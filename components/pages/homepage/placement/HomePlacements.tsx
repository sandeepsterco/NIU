import "./homePlacements.css";
import Counter from "../../../common/Counter";
import PlacementSlider from "./PlacementSlider";
import LogoSlider from "./LogoSlider";

const facts = [
  { start: 1, target: 6.5, unit: " K", sup: "+", label: "Students Hired" },
  { start: 1, target: 14, unit: "K", sup: "+", label: "LPA Max" },
  { start: 20, target: 85, unit: "", sup: "%", label: "Recruiters" },
];

export default function HomePlacements() {
  return (
    <section className="placment">
      <div className="container">
        <div className="plcmnt_top">
          <div className="heading_wrap">
            <div className="heading">
              <h2 data-aos="fade-up" data-aos-duration="800">Placements</h2>
              <blockquote data-aos="fade-up" data-aos-duration="800">
                Trusted by Leading <span>Global Employers</span>
              </blockquote>
              <p data-aos="fade-up" data-aos-duration="800">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
              </p>
            </div>
            <a href="#0" className="load_more" data-aos="fade-up" data-aos-duration="800">
              <div className="line"></div>
              <p>Learn More</p>
            </a>
          </div>

          <ul className="plcmnt_fact" data-aos="fade-up" data-aos-duration="800">
            {facts.map((fact) => (
              <li key={fact.label}>
                <div className="counter">
                  <Counter start={fact.start} target={fact.target} />
                  {fact.unit}
                  <sup>{fact.sup}</sup>
                </div>
                <p>{fact.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container max-container" data-aos="fade-up" data-aos-duration="800">
        <PlacementSlider />
      </div>

      <div className="container">
        <div className="placment_logo">
          <LogoSlider />
        </div>
      </div>
    </section>
  );
}