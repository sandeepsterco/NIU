import Link from "next/link";
import HappeningsGrid from "./HappeningsGrid";
import type { IMHappening, IHappening } from "@/types";

export default function HomeHappenings({data, modularData }: {data:IHappening; modularData: IMHappening[] }) {
  if (!modularData?.length) return null;

  return (
    <section className="hapening">
      <div className="container-lg">
        {data?.subtitle && (
          <div className="heading">
            <h5 className="title_24" data-aos="fade-up" data-aos-duration="800" dangerouslySetInnerHTML={{__html:data.subtitle}} />
          </div>
        )}

        <HappeningsGrid items={modularData} />

        {data?.btnlink && (
          <Link href={data.btnlink} className="load_more" data-aos="fade-up" data-aos-duration="800" data-aos-delay="600">
            <div className="line"></div>
            <p>Learn More</p>
          </Link>
        )}
      </div>
    </section>
  );
}