import type { IResearch } from "@/types";
import Image from "next/image";
import Link from "next/link";

export default async function SchoolResearch({research}:{research:IResearch[]}) {
  if(!research?.length) return null;

  return (
    <>
      {research.map((item, idx)=>(
        <div key={idx} className="rech_box" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
            <figure className="shine_effect">
              <Image src={item.research_image || '/images/placeholder/447_400.webp'} alt={item.image_alt_text} className="img w-100" loading="lazy" width={447} height={400} />
            </figure>
            <div className="rech_detl">
              {item?.research_title && (
                <p dangerouslySetInnerHTML={{__html:item.research_title}} />
              )}
                <div className="round_btn btn_hovefct"><img src="/images/icons/left-errow.svg" alt="icon"></img></div>
            </div>
            {item?.research_link && (
              <Link href={item.research_link} className="link_stretched" />
            )}
        </div>
      ))}
      
    </>
  );
}
