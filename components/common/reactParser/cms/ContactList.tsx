export default function ContactList(){
    return(
        <div className="contact_list">
                    <div className="contact_grp">
                        <h4>Main Campus</h4>
                        <div className="contact_cont">
                            <figure><img src="images/contact-location.svg" className="img-fluid" alt="location" /></figure>
                            <p>Campus: Noida International University, Plot 1, Sector-17 A, Yamuna Expressway, Sector
                                17A, Gautam Budh Nagar, Uttar Pradesh 203201</p>
                        </div>
                    </div>
                    <div className="contact_grp">
                        <h4>Toll Free No</h4>
                        <div className="contact_cont contact_img">
                            <figure><img src="images/contact-phone.svg" className="img-fluid" alt="location" /></figure>
                            <a href="tel:(+91)0120-4862200" className="contact_links">(+91)0120-4862200</a>
                        </div>
                    </div>
                    <div className="contact_grp">
                        <h4>Mail Us on</h4>
                        <div className="contact_cont contact_img">
                            <figure><img src="images/contact-mail.svg" className="img-fluid" alt="location" /></figure>
                            <a href="mailto:admissions@niu.edu.in" className="contact_links">admissions@niu.edu.in</a>
                        </div>
                    </div>
                </div>
    )
}