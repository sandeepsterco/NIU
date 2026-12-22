import ComingSoon from "@/components/common/comingSoon/ComingSoon";
import InnerHead from "@/components/common/innerHead/InnerHead";
import ReactParserDynamic from "@/components/common/reactParser/ReactParserDynamic";
import apiFetch from "@/lib/api";
import { notFound } from "next/navigation";
import "@/styles/inner.css";
import ProgramsSlider from "@/components/pages/programs/ProgramSlider";
import Link from "next/link";
import { APPLY_NOW } from "@/config/config";

interface SearchParams {
  search?: string;
  duration?: string;
  school?: string;
  schoolSlug?: string;
  degree?: string;
}

export default async function ProgramDetailPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const resolvedSearchParams = await searchParams;
  const [{ data, error }, { data: cmsData, error: cmsError }] =
    await Promise.all([apiFetch(`programs`), apiFetch(`cms/programs`)]);

  const CMSDATA = cmsData.data ?? {};

  if (error || !data.status) notFound();

  const schools = data?.data ?? [];
  const degrees = data?.filters?.degrees ?? [];

  const selectedDegree = degrees.find(
    (d: { slug: string }) => d.slug === resolvedSearchParams.degree,
  );

  const filteredSchools = schools
    .map((school: any) => ({
      ...school,
      programs: (school.programs ?? []).filter(
        (p: any) =>
          !selectedDegree || String(p.degree) === String(selectedDegree.id),
      ),
    }))
    .filter((school: any) => school.programs.length > 0);

  return (
    <>
      <InnerHead
        title={CMSDATA.page_title || CMSDATA.tab_title || ""}
        description=""
      />

      <section className="programs-sec">
        <div className="container">
          <div className="programs_views">
            <div className="view_toolbar">
              <div className="input_group">
                <input type="text" placeholder="Search by Program" />
                <button type="submit">
                  <img
                    src="/images/icons/programs-icons-3.svg"
                    alt="icons"
                    className="img-fluid"
                  />
                </button>
              </div>
              <div className="form_group contact_dropdown">
                <select
                  className="form-select custm_select"
                  aria-label="Default select example"
                >
                  <option selected>School of Computer Science</option>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                </select>
              </div>
              <button className="view_btn active" data-view="grid">
                <img
                  src="/images/icons/programs-icons-1.svg"
                  alt="icons"
                  className="img-fluid"
                />
              </button>
              <button className="view_btn" data-view="list">
                <img
                  src="/images/icons/programs-icons-2.svg"
                  alt="icons"
                  className="img-fluid"
                />
              </button>
            </div>
            <div className="activity_wrapper grid_view" id="activityWrapper">
              <ProgramsSlider data={degrees} />

              {filteredSchools.map((school: any) => (
                <div className="programs_schools" key={school.id}>
                  <h4>{school.name}</h4>

                  <div className="programs_grid_view">
                    {school.programs.map((program: any) => (
                      <div className="programs_grid" key={program.id}>
                        <div className="programs_ttl_grp">
                          <h5>{program.name}</h5>
                          <div className="programs_ttl">
                            <img
                              src="/images/icons/programs-date.svg"
                              alt="date"
                              className="img-fluid"
                            />{" "}
                            Duration<span>{program.duration}</span>
                            Check Eligibility{" "}
                            <img
                              src="/images/icons/program_right_arrow.svg"
                              className="img-fluid"
                              alt="arrow"
                            />
                          </div>
                        </div>
                        <div className="programs_links">
                          <Link href={APPLY_NOW ?? '/'} className="apply_now_btn">
                            Apply Now
                          </Link>
                          <Link
                            href={`/programs/${program.slug}`}
                            className="know_more_btn"
                          >
                            Know More
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="nsload_more">
                    <a href="#" className="loadmore_links">
                      Load More
                    </a>
                  </div>
                </div>
              ))}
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
  );
}
