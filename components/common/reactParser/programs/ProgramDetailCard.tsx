import ProgStickyBox from "@/components/pages/programs/ProgStickyBox";
import { APPLY_NOW, DEFAULT_BROCHURE } from "@/config/config";
import Image from "next/image";

export default async function ProgramDetailCard({params, searchParams, data}:{params:any; searchParams:any; data:any}){

    return(
        <ProgStickyBox>
                    <div className="prog_bx">
                        <figure>
                            {data?.image && (
                                <Image src={data.image} className="img-fluid w-100" alt="programs" width={440} height={440} loading="lazy" />
                            )}
                            <figcaption>
                                {data?.logo && (
                                    <img src={data.logo} loading="lazy" className="img-fluid nba_icons" alt="programs" />
                                )}
                                {data?.short_description && (
                                    <p dangerouslySetInnerHTML={{__html:data.short_description}} />
                                )}
                            </figcaption>
                        </figure>
                        <div className="prog_bx_contents">
                            {data?.degree && (
                                <div className="prog_bx_grp">
                                    <figure><img src="/images/icons/programs_icons3.svg" className="img-fluid w-100" alt="programs" /></figure>
                                    <div className="prog_list">
                                        <h4 dangerouslySetInnerHTML={{__html:data.degree}} />
                                        <p>Level</p>
                                    </div>
                                </div>
                            )}
                            
                            {data?.duration && (
                                <div className="prog_bx_grp">
                                    <figure><img src="/images/icons/programs_icons2.svg" className="img-fluid w-100" alt="programs" /></figure>
                                    <div className="prog_list">
                                        <h4 dangerouslySetInnerHTML={{__html:data.duration}} />
                                        <p>Duration</p>
                                    </div>
                                </div>
                            )}
                            
                            {data?.fees && (
                                <div className="prog_bx_grp">
                                    <figure><img src="/images/icons/programs_icons1.svg" className="img-fluid w-100" alt="programs" /></figure>
                                    <div className="prog_list">
                                        <h4 dangerouslySetInnerHTML={{__html:data.fees}} />
                                        <p>1st Year</p>
                                    </div>
                                </div>
                            )}
                            
                        </div>
                        <div className="sticky_btn">
                            <a href={APPLY_NOW} className="apply-btn">Apply Now</a>
                            <a href={data?.brochure || DEFAULT_BROCHURE} className="down-btn" target="_blank"><img src="/images/icons/programs_stickypdf.webp" alt="pdf" className="img-fluid" />Download Brochure</a>
                        </div>

                    </div>
                </ProgStickyBox>
    )
}