import './homeAchievements.css'

export default function HomeAchievements(){
    return(
        <section className="hmachivment">
    <div className="container">
      <div className="achivmnt_grid">
        <div className="ach_box" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
          <div className="logo">
            <img src="/images/homepage/achievements/nba-logo.webp" srcSet="/images/homepage/achievements/nba-logo1366.webp 1366w,/images/homepage/achievements/nba-logo.webp 2545w"sizes="100vw"alt="NBA logo"className="img-fluid" />
          </div>
          <blockquote>NBA <span>Accredited</span></blockquote>
          <p>Reflecting excellence in <span>technical education</span></p>
        </div>
        
        <div className="ach_box" data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
          <div className="logo">
            <img src="/images/homepage/achievements/inc-logo.webp" srcSet="/images/homepage/achievements/inc-logo1366.webp 1750w,/images/homepage/achievements/inc-logo.webp 2545w"sizes="100vw"alt="NBA logo"className="img-fluid" />
        </div>
          <blockquote>Indian Nursing <span>Council</span></blockquote>
          <p>Ensuring excellence in nursing <span>education & professional standards.</span></p>
        </div>
        
        <div className="ach_box" data-aos="fade-up" data-aos-duration="800" data-aos-delay="400">
          <figure className="shine_effect"><img src="/images/homepage/achievements/hmach-image1.webp" alt="ach image" className="img-fluid w-100" />
          </figure>
        </div>
        
        <div className="ach_box" data-aos="fade-up" data-aos-duration="800" data-aos-delay="500">
          <figure>
            <img src="/images/homepage/achievements/ach-nacbg.webp" alt="ach image" className="img-fluid w-100" />
            <figcaption>
              <p>Sed ut perspiciatis unde</p>
              <blockquote>3.44 <sub>/4</sub></blockquote>
              <p>NAAC A+ First <span>Accreditation Cycle</span></p>
            </figcaption>
          </figure>
        </div>
        
        <div className="ach_box solid" data-aos="fade-up" data-aos-duration="800" data-aos-delay="600">
          <div className="fact">06</div>
          <span className="d-block">in India</span>
          <blockquote>Education World <span>Rankings 2024</span></blockquote>
          <p>School of Business <span>Management</span></p>
        </div>
        
        <div className="ach_box" data-aos="fade-up" data-aos-duration="800" data-aos-delay="700">
          <figure className="shine_effect"><img src="/images/homepage/achievements/hmach-image2.webp" alt="ach image" className="img-fluid w-100" />
          </figure>
        </div>
        
        <div className="ach_box" data-aos="fade-up" data-aos-duration="800" data-aos-delay="800">
          <div className="logo">
            <img src="/images/homepage/achievements/dsir-logo.webp" srcSet="/images/homepage/achievements/dsir-logo1366.webp 1750w,/images/homepage/achievements/dsir-logo.webp 2545w"sizes="100vw"alt="NBA logo"className="img-fluid" />
        </div>
          <blockquote>SIRO <span>Recognised</span></blockquote>
          <p>Department of Scientific & <span>Industrial Research (DSIR)</span></p>
        </div>
        
        <div className="ach_box" data-aos="fade-up" data-aos-duration="800" data-aos-delay="900">
          <div className="logo">
             <img src="/images/homepage/achievements/comp-logo.webp" srcSet="/images/homepage/achievements/comp-logo1366.webp 1750w,/images/homepage/achievements/comp-logo.webp 2545w"sizes="100vw"alt="NBA logo"className="img-fluid" />
        </div>
          <blockquote>Top University <span>of India</span></blockquote>
          <p>CSR Recognition 2025 </p>
        </div>
        
      </div>
      <a href="#0" className="load_more" data-aos="fade-up" data-aos-duration="800" data-aos-delay="1000">
        <div className="line"></div>
        <p>Load More Achievements</p>
      </a>
    </div>
  </section>
    )
}