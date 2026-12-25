import apiFetch from "@/lib/api";
import type { ILeadership } from "@/types";
import Image from "next/image";
import Link from "next/link";

export default async function LeadershipsData() {
  const {data, error} = await apiFetch("module/leadership");

  const leadershipData = (data?.data as ILeadership[]) ?? [];

  if(error || !data.status || !leadershipData.length) return null;

  return (
    <div className="leader_grid">
      {leadershipData.map((item)=>(
        <div key={item.id} className="leader_list">
          <figure>
            <Image
              src={item.image || '/images/placeholder/421_457.webp'}
              alt="leadership"
              className="img-fluid w-100"
              width={421}
              height={457}
              loading="lazy"
            />
          </figure>
          <figcaption>
            {item?.name && (
              <h4 dangerouslySetInnerHTML={{__html:item.name}} />
            )}
            {item?.designation && (
              <p dangerouslySetInnerHTML={{__html:item.designation}} />
            )}
          </figcaption>
          {item?.slug && (
            <Link href={`/leadership/${item.slug}`} className="leadership_links">
              links
            </Link>
          )}
          
        </div>
      ))}
      
    </div>
  );
}
