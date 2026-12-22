import ComingSoon from "@/components/common/comingSoon/ComingSoon";
import InnerHead from "@/components/common/innerHead/InnerHead";
import ReactParserDynamic from "@/components/common/reactParser/ReactParserDynamic";
import apiFetch from "@/lib/api";
import { notFound } from "next/navigation";
import ProgramsSlider from "@/components/pages/programs/ProgramSlider";
import Link from "next/link";
import { APPLY_NOW } from "@/config/config";
import ProgramsToolbar from "@/components/pages/programs/ProgramsToolbar";
import "@/styles/inner.css";

interface SearchParams {
  search?: string;
  duration?: string;
  school?: string;
  schoolSlug?: string;
  degree?: string;
  view: string;
}

export default async function ProgramDetailPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const resolvedSearchParams = await searchParams;
  const { search, school, view } = resolvedSearchParams;

  const query = new URLSearchParams();
  if (search) query.set("search", search);
  const qs = query.toString();

  const [{ data, error }, { data: cmsData, error: cmsError }] =
    await Promise.all([
      apiFetch(`programs${qs ? `?${qs}` : ""}`),
      apiFetch(`cms/programs`),
    ]);

  const CMSDATA = cmsData.data ?? {};

  if (error || !data.status) notFound();

  const schools = data?.data ?? [];
  const degrees = data?.filters?.degrees ?? [];
  const schoolOptions = data?.filters?.schools ?? [];

  const selectedDegree = degrees.find(
    (d: { slug: string }) => d.slug === resolvedSearchParams.degree,
  );

  const filteredSchools = schools
    .filter((s: any) => !school || s.slug === school)
    .map((s: any) => ({
      ...s,
      programs: (s.programs ?? []).filter(
        (p: any) =>
          !selectedDegree || String(p.degree) === String(selectedDegree.id),
      ),
    }))
    .filter((s: any) => s.programs.length > 0);

  return (
    <>
      <InnerHead
        title={CMSDATA.page_title || CMSDATA.tab_title || ""}
        description="Explore Industry-Relevant Programmes Built Around Your Aspirations"
      />

      <section className={`programs-sec ${filteredSchools.length === 0 ? 'no-data' :''}`}>
        <div className="container">
          <div className="programs_views">
            <ProgramsToolbar schools={schoolOptions} />

            <div
              className={`activity_wrapper ${view === "list" ? "list_view" : "grid_view"}`}
              id="activityWrapper"
            >
              <ProgramsSlider data={degrees} />

              {filteredSchools.length === 0 && (
                <div className="programs_schools">
                  <p className="no_results">No programs found.</p>
                </div>
              )}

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
                          <Link
                            href={APPLY_NOW ?? "/"}
                            className="apply_now_btn"
                          >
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
