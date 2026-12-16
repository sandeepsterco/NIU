import "./footer.css";

export default function Footer() {
  return (
    <footer className="desktop">
      <div className="container-md">
        <div className="ftgrid">
          <div className="left_ftr">
            <figure>
              <img
                src="/images/footer-logo.webp"
                alt="footer-logo"
                className="img-fluid w-100"
              />
            </figure>
            <div className="ftcont_info">
              <p>Phone:</p>
              <a href="tel:+918745862200">(+91) 8745862200</a>
              <a href="tel:+91120-4862200">(+91) 0120-4862200</a>
            </div>
            <div className="ftcont_info">
              <p>Email:</p>
              <a href="mailto:admissions@niu.edu.in">admissions@niu.edu.in</a>
              <a href="mailto:internationaladmissions@niu.edu.in">
                internationaladmissions@niu.edu.in
              </a>
            </div>
            <div className="social_link">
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

          <div className="right_ftr">
            <div className="links">
              <h5>Programs</h5>
              <a href="#0"></a>
              <a href="#0">Undergraduate </a>
              <a href="#0">Postgraduate </a>
              <a href="#0">Diploma </a>
              <a href="#0">Online Programs </a>
              <a href="#0">Scholarship Programs</a>
            </div>

            <div className="links">
              <h5>Admissions</h5>
              <a href="#0">Schools </a>
              <a href="#0">Departments </a>
              <a href="#0">Programs </a>
              <a href="#0">Teaching Practices </a>
              <a href="#0">Academic Calendar </a>
              <a href="#0">NIUMOOCS </a>
              <a href="#0">Examinations </a>
              <a href="#0">Results </a>
              <a href="#0">Library </a>
              <a href="#0">Notices </a>
              <a href="#0">Code of Conduct </a>
              <a href="#0">Academic regulations</a>
              <a href="#0">Academics Collaboration / MOUs </a>
              <a href="#0">NIU Journals </a>
              <a href="#0">International Conference </a>
              <a href="#0">International Seminar</a>
            </div>

            <div className="links">
              <h5>Facilities</h5>
              <a href="#0">Overview </a>
              <a href="#0">Message from HOD </a>
              <a href="#0">The Team </a>
              <a href="#0">Placement Cell </a>
              <a href="#0">Training & Placement Process </a>
              <a href="#0">Our Recruiters </a>
              <a href="#0">Industry Visit </a>
              <a href="#0">Placements Record </a>
              <a href="#0">Placement Testimonials </a>
              <a href="#0">NIU Star Alumni </a>
              <a href="#0">Placement Contact </a>
              <a href="#0">Placement Policy</a>
            </div>

            <div className="links">
              <h5>Campus Life</h5>
              <a href="#0">Clubs and Societies </a>
              <a href="#0">Workshops & Classrooms </a>
              <a href="#0">Laboratories </a>
              <a href="#0">Library </a>
              <a href="#0">Auditorium / Seminar Hall </a>
              <a href="#0">Cultural Activities </a>
              <a href="#0">Medical Facilities </a>
              <a href="#0">NSS </a>
              <a href="#0">Sports </a>
              <a href="#0">Gym Hostel </a>
              <a href="#0">Transport</a>
            </div>

            <div className="links">
              <h5>About NIU</h5>
              <a className="main_link" href="#0">
                Placements
              </a>
              <a className="main_link" href="#0">
                Research
              </a>
              <a className="main_link" href="#0">
                International Affairs
              </a>
              <a className="main_link" href="#0">
                Why Us?
              </a>
              <a className="main_link" href="#0">
                Alumni
              </a>
            </div>

            <div className="links">
              <h5>Quick Links</h5>
              <a className="main_link" href="#0">
                Student Support
              </a>
              <a className="main_link" href="#0">
                Policies
              </a>
              <a className="main_link" href="#0">
                IQAC
              </a>
              <a className="main_link" href="#0">
                Login
              </a>
              <a className="main_link" href="#0">
                Fee Pay Online
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="copyright">
        <div className="container">
          <ul>
            <li>Copyright © 2026 Noida International University</li>
            <li>
              Website Design and Development by{" "}
              <a href="https://www.stercodigitex.com/" target="_blank">
                {" "}
                Sterco Digitex
              </a>
            </li>
          </ul>
          <div className="input_group">
            <input type="text" placeholder="Enter Email to Subscribe" />
            <button type="submit">
              <img src="/images/icons/ftemail-icon.svg" alt="icon" />{" "}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
