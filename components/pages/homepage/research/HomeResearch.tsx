import './homeResearch.css'

export default function HomeResearch(){
    return (
        <section className="research">
    <div className="container">
      <div className="research_top">
        <div className="heading">
          <h3 data-aos="fade-up" data-aos-duration="800">Research</h3>
          <blockquote data-aos="fade-up" data-aos-duration="800">A SIRO-recognised <span>research institution</span>
          </blockquote>
        </div>
        <div className="btn_para">
          <p data-aos="fade-up" data-aos-duration="800">Our researchers are tackling the world’s greatest problems, from
            creating a more sustainable world to developing new treatments for chronic diseases.</p>
          <a href="#0" className="load_more" data-aos="fade-up" data-aos-duration="800">
            <div className="line"></div>
            <p>Learn More</p>
          </a>
        </div>
      </div>
      <div className="rech_grid">
        <div className="rech_box" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
          <figure className="shine_effect"><img src="/images/homepage/research/research-hm1.webp" alt="researh" className="img w-100" /></figure>
          <div className="rech_detl">
            <p>A Comprehensive Study on Natural Radiation Level in Shivalik Region...</p>
            <div className="round_btn btn_hovefct"><img src="/images/icons/left-errow.svg" alt="icon"/></div>
          </div>
          <a href="#0" className="link_stretched"></a>
        </div>
        
        <div className="rech_box" data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
          <figure className="shine_effect"><img src="/images/homepage/research/research-hm2.webp" alt="researh" className="img w-100" /></figure>
          <div className="rech_detl">
            <p>Intelligent System for Tourism Industry</p>
            <div className="round_btn btn_hovefct"><img src="/images/icons/left-errow.svg" alt="icon"/></div>
          </div>
          <a href="#0" className="link_stretched"></a>
        </div>
        
        <div className="rech_box" data-aos="fade-up" data-aos-duration="800" data-aos-delay="500">
          <figure className="shine_effect"><img src="/images/homepage/research/research-hm3.webp" alt="researh" className="img w-100" /></figure>
          <div className="rech_detl">
            <p>The distribution pattern of Avian species along the elevation zone...</p>
            <div className="round_btn btn_hovefct"><img src="/images/icons/left-errow.svg" alt="icon"/></div>
          </div>
          <a href="#0" className="link_stretched"></a>
        </div>
        
      </div>
      <ul className="rech_fact" data-aos="fade-up" data-aos-duration="800" data-aos-delay="700">
        <li>
          <div className="counter" data-count="10" data-target="40">
            <span>₹</span><span className="num">40</span> Lakhs<sup>+</sup>
          </div>
          <p>Research <span>Grant Value</span></p>
        </li>
        <li>
          <div className="counter" data-count="10" data-target="20">
            <span className="num">20</span><sup>+</sup>
          </div>
          <p>Intramural <span>Research Grants</span></p>
        </li>
        <li>
          <div className="counter" data-count="10" data-target="35">
            <span className="num">35</span><sup>+</sup>
          </div>
          <p>Interdisciplinary <span>Research Clusters</span></p>
        </li>
        <li>
          <div className="counter" data-count="10" data-target="100">
            <span className="num">100</span><sup>+</sup>
          </div>
          <p>NSSIP Students <span>Engaged</span></p>
        </li>
      </ul>
    </div>

  </section>
    )
}