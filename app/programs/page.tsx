import ComingSoon from "@/components/common/comingSoon/ComingSoon";
import InnerHead from "@/components/common/innerHead/InnerHead";
import ReactParserDynamic from "@/components/common/reactParser/ReactParserDynamic";
import apiFetch from "@/lib/api";
import { notFound } from "next/navigation";
import '@/styles/inner.css'

interface SearchParams{
    search?:string;
    duration?:string;
    school?:string;
    schoolSlug?:string;
}

export default async function ProgramDetailPage({params, searchParams}:{params:Promise<{slug:string}>, searchParams:Promise<SearchParams>}){
    const {slug} = await params;
    const resolvedSearchParams = await searchParams;
    const [{data, error}, {data:cmsData, error:cmsError}] = await Promise.all([
        apiFetch(`programs`),
        apiFetch(`cms/programs`),
    ]);

    const CMSDATA = cmsData.data ?? {};

    if(error || !data.status) notFound();

    const pageData = data?.data;

    const combinedHtml = Object.values(pageData?.cms ?? {}).join('');

    const {faqs:modularFAQ} = pageData?.modular ?? {};
    const schoolSlug = resolvedSearchParams.schoolSlug;

    return(
        <>
            <InnerHead 
                title={CMSDATA.page_title || CMSDATA.tab_title || ''}
                description=""            
            />

            <section className="programs-sec">
        <div className="container">
            <div className="programs_views">
                <div className="view_toolbar">
                    <div className="input_group">
                        <input type="text" placeholder="Search by Program" />
                        <button type="submit"> 
                            <img src="/images/icons/programs-icons-3.svg" alt="icons" className="img-fluid" />
                    </button>
                    </div>
                    <div className="form_group contact_dropdown">
                        <select className="form-select custm_select" aria-label="Default select example">
                            <option selected>School of Computer Science</option>
                            <option value="1">One</option>
                            <option value="2">Two</option>
                            <option value="3">Three</option>
                        </select>
                    </div>
                    <button className="view_btn active" data-view="grid">
                        <img src="/images/icons/programs-icons-1.svg" alt="icons" className="img-fluid" />
                    </button>
                    <button className="view_btn" data-view="list">
                        <img src="/images/icons/programs-icons-2.svg" alt="icons" className="img-fluid" />
                    </button>
                </div>
                <div className="activity_wrapper grid_view" id="activityWrapper">
                    <div className="activity_wrapper_grp">
                        <div className="activity_card active">
                            <img src="/images/placeholder/710_657.webp" alt="Cultural Activities" className="img-fluid w-100" />
                            <div className="activity_content">
                                <h4>Under Graduate</h4>                            
                            </div>
                            <a href="#" className="program_links">text</a>
                        </div>
                        <div className="activity_card">
                            <img src="/images/placeholder/710_657.webp" alt="Cultural Activities" className="img-fluid w-100" /> 
                            <div className="activity_content">
                                <h4>Under Graduate</h4>                            
                            </div>
                            <a href="#" className="program_links">text</a>
                        </div>
                        <div className="activity_card">
                            <img src="/images/placeholder/710_657.webp" alt="Cultural Activities" className="img-fluid w-100" />
                            <div className="activity_content">
                                <h4>Under Graduate</h4>                            
                            </div>
                            <a href="#" className="program_links">text</a>
                        </div>
                    </div>
                    <div className="programs_schools">
                        <h4>School of Computer Science</h4>
                        <div className="programs_grid_view">
                            <div className="programs_grid">                            
                                <div className="programs_ttl_grp">
                                    <h5>B.Tech Computer Science & Engineering</h5>
                                    <div className="programs_ttl">
                                        <img src="images/programs-date.svg" alt="date" className="img-fluid" /> Duration<span>4 Years</span>
                                        Check Eligibility <img src="images/program_right_arrow.svg" className="img-fluid" alt="arrow" />
                                    </div>
                                </div>
                                <div className="programs_links">
                                    <a href="#" className="apply_now_btn">Apply Now</a>
                                    <a href="#" className="know_more_btn">Know More</a>
                                </div>
                            </div>
                            <div className="programs_grid">                            
                                <div className="programs_ttl_grp">
                                    <h5>B.Tech Computer Science & Engineering – AI & ML</h5>
                                    <div className="programs_ttl">
                                        <img src="images/programs-date.svg" alt="date" className="img-fluid" /> Duration<span>4 Years</span>
                                        Check Eligibility <img src="images/program_right_arrow.svg" className="img-fluid" alt="arrow" />
                                    </div>
                                </div>
                                <div className="programs_links">
                                    <a href="#" className="apply_now_btn">Apply Now</a>
                                    <a href="#" className="know_more_btn">Know More</a>
                                </div>
                            </div>
                            <div className="programs_grid">                            
                                <div className="programs_ttl_grp">
                                    <h5>B.Tech Computer Science in Cyber Security</h5>
                                    <div className="programs_ttl">
                                        <img src="images/programs-date.svg" alt="date" className="img-fluid" /> Duration<span>4 Years</span>
                                        Check Eligibility <img src="images/program_right_arrow.svg" className="img-fluid" alt="arrow" />
                                    </div>
                                </div>
                                <div className="programs_links">
                                    <a href="#" className="apply_now_btn">Apply Now</a>
                                    <a href="#" className="know_more_btn">Know More</a>
                                </div>
                            </div>
                            <div className="programs_grid">                            
                                <div className="programs_ttl_grp">
                                    <h5>B.Tech Computer Science & Engineering – Data Science WITH HCL GUVI</h5>
                                    <div className="programs_ttl">
                                        <img src="images/programs-date.svg" alt="date" className="img-fluid" /> Duration<span>4 Years</span>
                                        Check Eligibility <img src="images/program_right_arrow.svg" className="img-fluid" alt="arrow" />
                                    </div>
                                </div>
                                <div className="programs_links">
                                    <a href="#" className="apply_now_btn">Apply Now</a>
                                    <a href="#" className="know_more_btn">Know More</a>
                                </div>
                            </div>
                            <div className="programs_grid">                            
                                <div className="programs_ttl_grp">
                                    <h5>B.Tech Computer Science & Engineering – Robotics Technology</h5>
                                    <div className="programs_ttl">
                                        <img src="images/programs-date.svg" alt="date" className="img-fluid" /> Duration<span>4 Years</span>
                                        Check Eligibility <img src="images/program_right_arrow.svg" className="img-fluid" alt="arrow" />
                                    </div>
                                </div>
                                <div className="programs_links">
                                    <a href="#" className="apply_now_btn">Apply Now</a>
                                    <a href="#" className="know_more_btn">Know More</a>
                                </div>
                            </div>
                            <div className="programs_grid">                            
                                <div className="programs_ttl_grp">
                                    <h5>B.Tech Computer Science & Engineering – Robotics Technology</h5>
                                    <div className="programs_ttl">
                                        <img src="images/programs-date.svg" alt="date" className="img-fluid" /> Duration<span>4 Years</span>
                                        Check Eligibility <img src="images/program_right_arrow.svg" className="img-fluid" alt="arrow" />
                                    </div>
                                </div>
                                <div className="programs_links">
                                    <a href="#" className="apply_now_btn">Apply Now</a>
                                    <a href="#" className="know_more_btn">Know More</a>
                                </div>
                            </div>
                            <div className="programs_grid">                            
                                <div className="programs_ttl_grp">
                                    <h5>B.Tech Computer Science & Engineering – Robotics Technology</h5>
                                    <div className="programs_ttl">
                                        <img src="images/programs-date.svg" alt="date" className="img-fluid" /> Duration<span>4 Years</span>
                                        Check Eligibility <img src="images/program_right_arrow.svg" className="img-fluid" alt="arrow" />
                                    </div>
                                </div>
                                <div className="programs_links">
                                    <a href="#" className="apply_now_btn">Apply Now</a>
                                    <a href="#" className="know_more_btn">Know More</a>
                                </div>
                            </div>
                            <div className="programs_grid">                            
                                <div className="programs_ttl_grp">
                                    <h5>B.Tech Computer Science & Engineering – Robotics Technology</h5>
                                    <div className="programs_ttl">
                                        <img src="images/programs-date.svg" alt="date" className="img-fluid" /> Duration<span>4 Years</span>
                                        Check Eligibility <img src="images/program_right_arrow.svg" className="img-fluid" alt="arrow" />
                                    </div>
                                </div>
                                <div className="programs_links">
                                    <a href="#" className="apply_now_btn">Apply Now</a>
                                    <a href="#" className="know_more_btn">Know More</a>
                                </div>
                            </div>
                            <div className="programs_grid">                            
                                <div className="programs_ttl_grp">
                                    <h5>B.Tech Computer Science & Engineering – Robotics Technology</h5>
                                    <div className="programs_ttl">
                                        <img src="images/programs-date.svg" alt="date" className="img-fluid" /> Duration<span>4 Years</span>
                                        Check Eligibility <img src="images/program_right_arrow.svg" className="img-fluid" alt="arrow" />
                                    </div>
                                </div>
                                <div className="programs_links">
                                    <a href="#" className="apply_now_btn">Apply Now</a>
                                    <a href="#" className="know_more_btn">Know More</a>
                                </div>
                            </div>
                        </div>           

                        <div className="nsload_more">
                            <a href="javascript:void(0)" className="loadmore_links">Load More</a>
                        </div>
                        

                    </div>
                </div>
            </div>
        </div>
    </section>
            {/* {pageData.cms?.length == 0 ? <ComingSoon /> : (
                <>
                    <ReactParserDynamic html={combinedHtml} searchParams={resolvedSearchParams} />
                    
                </>
            )} */}
        </>
    )
}