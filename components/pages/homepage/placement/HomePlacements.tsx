import "./homePlacements.css";
import Counter from "../../../common/Counter";
import PlacementSlider from "./PlacementSlider";
import LogoSlider from "./LogoSlider";
import Link from "next/link";
import type {IMPlacement} from '@/types'

interface ICounter{
  count:string;
  hasplus:boolean;
  title:string;
  haspercent:boolean;
  unit:string;
}

interface IPlacements{
  subtitle:string;
  title:string;
  subdescription:string;
  btnlink:string;
  countersgroup:ICounter[];
  logos:[] | null;
}

export default function HomePlacements({data, modularData}:{data:IPlacements; modularData:IMPlacement[]}) {
  return (
    <section className="placment">
      <div className="container">
        <div className="plcmnt_top">
          <div className="heading_wrap">
            <div className="heading">
              {data?.subtitle && (
                <h2 data-aos="fade-up" data-aos-duration="800" dangerouslySetInnerHTML={{__html:data?.subtitle}} />
              )}
              {data?.title && (
                <blockquote data-aos="fade-up" data-aos-duration="800" dangerouslySetInnerHTML={{__html:data.title}} />
              )}

              {data?.subdescription && (
                <p data-aos="fade-up" data-aos-duration="800" dangerouslySetInnerHTML={{__html:data.subdescription}} />
              )}
              
            </div>

            {data?.btnlink && (
              <Link href={data.btnlink} className="load_more" data-aos="fade-up" data-aos-duration="800">
                <div className="line"></div>
                <p>Learn More</p>
              </Link>
            )}
            
          </div>

          {data?.countersgroup && data?.countersgroup?.length > 0 && (
            <ul className="plcmnt_fact" data-aos="fade-up" data-aos-duration="800">
              {data.countersgroup.map((fact) => (
                <li key={fact.title}>
                  <div className="counter">
                    <Counter start={0} target={fact.count} />
                    {fact.unit}
                    {fact?.hasplus && (
                      <sup>+</sup>
                    )}
                    {
                      fact?.haspercent && (
                        <sup>%</sup>
                      )
                    }
                  </div>
                  {fact?.title && (
                    <p dangerouslySetInnerHTML={{__html:fact.title}} />
                  )}
                </li>
              ))}
            </ul>
          )}

          
        </div>
      </div>

      {modularData?.length > 0 && (
        <div className="container max-container" data-aos="fade-up" data-aos-duration="800">
          <PlacementSlider placements={modularData} />
        </div>
      )}

      

      {data?.logos && data.logos?.length > 0 && (
        <div className="container">
          <div className="placment_logo">
            <LogoSlider data={data.logos} />
          </div>
        </div>
      )}

      
    </section>
  );
}