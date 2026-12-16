export default function HomeHappenings(){
    return(
        <section className="hapening">
    <div className="container-lg">
      <div className="heading">
        <h5 className="title_24" data-aos="fade-up" data-aos-duration="800">Happenings</h5>
      </div>
      <div className="alum_grid">
        <div className="hplg">
          <figure  data-aos="fade-up" data-aos-duration="800">
            <img src="/images/homepage/happenings/hmhapning-lg1.webp" alt="hapening" className="img-fluid w-100" />
            <figcaption>
              <div className="hpdetail">
                <h5>01.Jan.2026</h5>
                <p>NIU graduates honoured Arts Awards</p>
              </div>
            </figcaption>
            <a href="#" className="link_stretched"></a>
          </figure>
        </div>
        
        <div className="hpsm">
           <figure  data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
            <img src="/images/homepage/happenings/hmhapning-sm1.webp" alt="hapening" className="img-fluid w-100" />
            <figcaption>
              <div className="date_link">
                <div className="date"><h5>05</h5> <p>Mar <span> 26</span></p></div>
                <div className="left_btn btn_hovefct"><img src="/images/icons/left-errow.svg" alt="icon" /></div>
              </div>
              <div className="hpdetail">
                <div className="hpheading">WORKSHOP ON</div>
                <blockquote>CLIMATE <span>CHANGE</span></blockquote>
              </div>
            </figcaption>
            <a href="#" className="link_stretched"></a>
          </figure>
          
          <figure  data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
            <img src="/images/homepage/happenings/hmhapning-sm2.webp" alt="hapening" className="img-fluid w-100" />
            <figcaption>
              <div className="hpdetail">
                <h5>01.Jan.2026</h5>
                <p>Exploring New Frontiers with NIU</p>
              </div>
            </figcaption>
            <a href="#" className="link_stretched"></a>
          </figure>
          
          <figure  data-aos="fade-up" data-aos-duration="800" data-aos-delay="400">
            <img src="/images/homepage/happenings/hmhapning-sm3.webp" alt="hapening" className="img-fluid w-100" />
            <figcaption>
              <div className="hpdetail">
                <h5>01.Jan.2026</h5>
                <p>NIU graduates honoured Arts Awards</p>
              </div>
            </figcaption>
            <a href="#" className="link_stretched"></a>
          </figure>
          
          <figure  data-aos="fade-up" data-aos-duration="800" data-aos-delay="500">
            <img src="/images/homepage/happenings/hmhapning-sm4.webp" alt="hapening" className="img-fluid w-100" />
            <figcaption>
              <div className="hpdetail">
                <h5>01.Jan.2026</h5>
                <p>Shaping Tomorrow: The NIU Experience</p>
              </div>
            </figcaption>
            <a href="#" className="link_stretched"></a>
          </figure>
          
        </div>
        
      </div>
      
      <a href="#0" className="load_more"  data-aos="fade-up" data-aos-duration="800" data-aos-delay="600"> <div className="line"></div> <p>Learn More</p> </a>
    </div>
  </section>
    )
}