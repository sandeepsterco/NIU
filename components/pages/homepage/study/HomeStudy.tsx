import Link from 'next/link';
import ProgramGrid from '@/components/common/programGrid/ProgramGrid';
import type { IPrograms } from '@/types';
import './homeStudy.css'

interface ILinkGroup{
  name:string;
  link:string;
}

interface IStudy{
  subtitle:string;
  title:string;
  subdescription:string;
  linksgroup?:ILinkGroup[]
}

export default async function HomeStudy({data, modularData}:{data:IStudy; modularData:{data:IPrograms[]}}) {

  const programsData = modularData?.data ?? [];
  
  return (
    <section className="hmstudy">
      <div className="container">
        <div className="heading">
          {data?.subtitle && (
            <h1 data-aos="fade-up" data-aos-duration="800" dangerouslySetInnerHTML={{__html:data.subtitle}} />
          )}

          {data?.title && (
            <blockquote data-aos="fade-up" data-aos-duration="800" dangerouslySetInnerHTML={{__html:data.title}} />
          )}

          {data?.subdescription && (
            <p data-aos="fade-up" data-aos-duration="800" dangerouslySetInnerHTML={{__html:data.subdescription}} />
          )}
          
        </div>
      </div>


      <div className="container-lg">
        <ProgramGrid data={programsData} />
      </div>


      <div className="container-md">
        <div
          className="pgminfo"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="700"
        >
          <ul className="brose_schol">
            <li>
              <a href="#">
                Browse by School{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="6.264"
                  height="11.114"
                  viewBox="0 0 6.264 11.114"
                >
                  <path
                    id="Path_826"
                    data-name="Path 826"
                    d="M696.654,1256.869l5.2,5.2-5.2,5.2"
                    transform="translate(-696.301 -1256.516)"
                    fill="none"
                    stroke=""
                    strokeWidth="1"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#">
                Browse by Department{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="6.264"
                  height="11.114"
                  viewBox="0 0 6.264 11.114"
                >
                  <path
                    id="Path_826"
                    data-name="Path 826"
                    d="M696.654,1256.869l5.2,5.2-5.2,5.2"
                    transform="translate(-696.301 -1256.516)"
                    fill="none"
                    stroke=""
                    strokeWidth="1"
                  />
                </svg>
              </a>
            </li>
          </ul>
          <ul className="mail_info">
            <li>
              <a href="mailto:admissions@niu.ac.in">
                <img src="/images/icons/hm-email-icon.svg" alt="icon" />{" "}
                admissions@niu.ac.in
              </a>
            </li>
            <li>
              <a href="tel:1800-102-1900">
                <img src="/images/icons/hm-call-icon.svg" alt="icon" />
                1800-102-1900
              </a>
            </li>
            <li>
              <a href="#0" className="btn_hovefct">
                Apply Now
              </a>
            </li>
          </ul>
        </div>
      </div>

      {data?.linksgroup && (
        <div
        className="container"
        data-aos="fade-up"
        data-aos-duration="800"
        data-aos-delay="800"
      >
        <ul className="adminfo">
          {data?.linksgroup.map((link, linkIdx)=>(
            <li key={linkIdx}>
              <Link href={link.link}>
                {link.name}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="6.264"
                  height="11.114"
                  viewBox="0 0 6.264 11.114"
                >
                  <path
                    id="Path_826"
                    data-name="Path 826"
                    d="M696.654,1256.869l5.2,5.2-5.2,5.2"
                    transform="translate(-696.301 -1256.516)"
                    fill="none"
                    stroke=""
                    strokeWidth="1"
                  />
                </svg>
              </Link>
            </li>
          ))}
          
        </ul>
      </div>
      )}
      
    </section>
  );
}
