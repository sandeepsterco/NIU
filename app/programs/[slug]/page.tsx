import ComingSoon from "@/components/common/comingSoon/ComingSoon";
import InnerHead from "@/components/common/innerHead/InnerHead";
import ReactParserDynamic from "@/components/common/reactParser/ReactParserDynamic";
import apiFetch from "@/lib/api";
import { notFound } from "next/navigation";
import "@/styles/inner.css";
import ProgStickyBox from "@/components/pages/programs/ProgStickyBox";
import ProgramFaq from "@/components/pages/programs/ProgramFaq";
import MainWrapper from "@/components/layouts/MainWrapper";

interface SearchParams {
  search?: string;
  duration?: string;
  school?: string;
  schoolSlug?: string;
}

export default async function ProgramDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const [{ data, error }, { data: cmsData, error: cmsError }] =
    await Promise.all([apiFetch(`program/${slug}`), apiFetch(`cms/programs`)]);

  if (error || !data.status) notFound();

  const CMSDATA = cmsData.data ?? {};

  const pageData = data?.data;
  const pageDetail = pageData?.detail ?? {};

  const combinedHtml = Object.values(pageData?.cms ?? {}).join("");

  const modularFAQ = pageData?.modular?.faq ?? [];

  return (
    <MainWrapper>
      <InnerHead
        title={CMSDATA.page_title || CMSDATA.tab_title || ""}
        description={pageDetail.name || ""}
      />

      <section className="programs_menu">
        <div className="container">
          <ul>
            <li>
              <a href="#overview">Overview</a>
            </li>
            <li>
              <a href="#teaching_pedagogies">Teaching Pedagogies</a>
            </li>
            <li>
              <a href="#peo">PEO</a>
            </li>
            <li>
              <a href="#program_outcomes">Outcomes</a>
            </li>
            <li>
              <a href="#curriculam">Curriculum</a>
            </li>
            <li>
              <a href="#fee_structure">Fee Structure</a>
            </li>
            <li>
              <a href="#scholarship">Scholarship</a>
            </li>
            <li>
              <a href="#specialization">Specialization</a>
            </li>
            <li>
              <a href="#faqs">FAQs</a>
            </li>
          </ul>
        </div>
      </section>

      <section className="programs_details">
        {pageData.cms.length == 0 ? (
          <ComingSoon />
        ) : (
          <>
            <ReactParserDynamic
              html={combinedHtml}
              searchParams={resolvedSearchParams}
              params={slug}
              data={pageDetail}
            />
            {modularFAQ && modularFAQ?.length > 0 && (
              <ProgramFaq data={modularFAQ} />
            )}
          </>
        )}
      </section>

      {/* {pageData.cms.length == 0 ? <ComingSoon /> : (
                <>
                    <ReactParserDynamic html={combinedHtml} searchParams={resolvedSearchParams} />
                    {modularFAQ && modularFAQ?.length > 0 && (
                    <FAQs data={{title:'Frequently Asked Questions'}} modular={modularFAQ} />
                    )}
                </>
            )} */}
    </MainWrapper>
  );
}
