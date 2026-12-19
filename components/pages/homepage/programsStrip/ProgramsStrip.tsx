import Link from 'next/link';
import './programsStrip.css'
import { APPLY_NOW, BASE_URL } from '@/config/config';
import apiFetch from '@/lib/api';

import type { IPrograms } from '@/types';

interface IInfo{
  count:string;
  title:string;
  plussign:boolean;
}

export default async function ProgramsStrip({data}:{data:IInfo[]}) {

  const {data:modularData, error} = await apiFetch('module/degree');

  const programsData = (modularData?.data as IPrograms[]) ?? [];

  return (
    <section className="exp_program">
      <div className="container-md" data-aos="fade-up" data-aos-duration="800">
        <ul className="program_serarch">
          <li>Explore Our 100+ Programs</li>
          {programsData?.length > 0 && programsData.map((program)=>(
            <li key={program.id}>
              <Link href={`${BASE_URL}${program?.slug || ''}`}>{program.name}</Link>
            </li>
          ))}
          
          <li>
            <div className="input_group">
              <input type="text" placeholder="Search Programs" />
              <button type="submit">
                {" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  id="Group_22"
                  data-name="Group 22"
                  width="20.109"
                  height="20.245"
                  viewBox="0 0 20.109 20.245"
                >
                  <g
                    id="Ellipse_6"
                    data-name="Ellipse 6"
                    fill="none"
                    stroke=""
                    strokeWidth="1.5"
                  >
                    <ellipse
                      cx="8.403"
                      cy="8.726"
                      rx="8.403"
                      ry="8.726"
                      stroke="none"
                    />
                    <ellipse
                      cx="8.403"
                      cy="8.726"
                      rx="7.653"
                      ry="7.976"
                      fill="none"
                    />
                  </g>
                  <line
                    id="Line_20"
                    data-name="Line 20"
                    x2="4.995"
                    y2="4.995"
                    transform="translate(14.584 14.719)"
                    fill="none"
                    stroke=""
                    strokeWidth="1.5"
                  />
                </svg>
              </button>
            </div>
          </li>
          <li>
            <Link href={APPLY_NOW || '/'} className="btn_hovefct">
              Apply For 2027
            </Link>
          </li>
        </ul>

        {data?.length > 0 && (
          <ul className="pgfact">
            {data.map((item, idx)=>(
               <li key={idx}>
                  <div className="counter" data-count="10" data-target="15" >
                    <span className="num" dangerouslySetInnerHTML={{__html:item?.count || ''}} />
                    {item?.plussign && (
                      <sup>+</sup>
                    )}
                  </div>
                  {item?.title && (
                    <p dangerouslySetInnerHTML={{__html:item.title}} />
                  )}
                  
              </li>
            ))}
           
          </ul>
        )}
        
      </div>
    </section>
  );
}
