import { getAllInfo } from "@/lib/getValue";

export default async function ContactList(){
    const info = await getAllInfo();

    return(
        <div className="contact_list">
                    <div className="contact_grp">
                        <h4>Main Campus</h4>
                        <div className="contact_cont">
                            <figure><img src="/images/icons/contact-location.svg" className="img-fluid" alt="location" /></figure>
                            <p>Campus: {info.campus?.value}</p>
                        </div>
                    </div>
                    <div className="contact_grp">
                        <h4>Toll Free No</h4>
                        <div className="contact_cont contact_img">
                            <figure><img src="/images/icons/contact-phone.svg" className="img-fluid" alt="location" /></figure>
                            <a href="tel:(+91)0120-4862200" className="contact_links">{info.phone2?.value}</a>
                        </div>
                    </div>
                    <div className="contact_grp">
                        <h4>Mail Us on</h4>
                        <div className="contact_cont contact_img">
                            <figure><img src="/images/icons/contact-mail.svg" className="img-fluid" alt="location" /></figure>
                            <a href="mailto:admissions@niu.edu.in" className="contact_links">{info.email2?.value}</a>
                        </div>
                    </div>
                </div>
    )
}