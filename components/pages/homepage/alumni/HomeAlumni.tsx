import Link from "next/link";
import Counter from "@/components/common/Counter";
import AlumniSlider from "./AlumniSlider";
import type { IAlumniStudent } from "@/types";

interface IAlumni {
  subtitle: string;
  title: string;
  subdescription: string;
  btnlink: string;
  count: string;
  addtext: string;
  infotitle: string;
  hasplus: boolean;
}

export default function HomeAlumni({ data, modularData }: { data: IAlumni; modularData:IAlumniStudent[] }) {
  return (
    <section className="alumni_wrap">
      <div className="container max-container">
        <div className="alum_grid">
          <div className="alum_text">
            <div className="alum_head" data-aos="fade-up" data-aos-duration="800">
              {data?.subtitle && (
                <h5 dangerouslySetInnerHTML={{ __html: data.subtitle }} />
              )}
              {data?.title && (
                <blockquote
                  className="title_45"
                  dangerouslySetInnerHTML={{ __html: data.title }}
                />
              )}
              {data?.subdescription && (
                <p dangerouslySetInnerHTML={{ __html: data.subdescription }} />
              )}
              {data?.btnlink && (
                <Link href={data.btnlink} className="load_more">
                  <div className="line"></div>
                  <p>Learn More</p>
                </Link>
              )}
            </div>

            {data?.count && (
              <div className="counter_wrap">
                <div className="counter">
                  <Counter start={0} target={data.count} />
                  {data.addtext}
                  {data?.hasplus && <sup>+</sup>}
                </div>
                {data?.infotitle && (
                  <p dangerouslySetInnerHTML={{ __html: data.infotitle }} />
                )}
              </div>
            )}
          </div>

          {/* Static for now, will be dynamic later */}
          {modularData?.length > 0 && (
            <div className="alumni_slidewrap">
              <AlumniSlider alumni={modularData} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}