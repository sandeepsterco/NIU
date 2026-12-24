
import SiteDown from "@/components/common/siteDown/SiteDown";
import HeroSlider from "@/components/common/sliders/heroSlider/HeroSlider";
import MainWrapper from "@/components/layouts/MainWrapper";
import HomeAboutNIU from "@/components/pages/homepage/aboutNIU/HomeAboutNIU";
import HomeAchievements from "@/components/pages/homepage/achievements/Achievements";
import HomeAlumni from "@/components/pages/homepage/alumni/HomeAlumni";
import HomeCampusLife from "@/components/pages/homepage/campusLife/HomeCampusLife";
import HomeHappenings from "@/components/pages/homepage/happenings/HomeHappenings";
import HeroBanner from "@/components/pages/homepage/heroBanner/HeroBanner";
import HomePlacements from "@/components/pages/homepage/placement/HomePlacements";
import ProgramsStrip from "@/components/pages/homepage/programsStrip/ProgramsStrip";
import HomeResearch from "@/components/pages/homepage/research/HomeResearch";
import HomeSocialWall from "@/components/pages/homepage/socialWall/HomeSocialWall";
import HomeStudy from "@/components/pages/homepage/study/HomeStudy";
import HomeWhyChoose from "@/components/pages/homepage/whyChoose/HomeWhyChoose";
import apiFetch from "@/lib/api";
import { cache } from "react";

const getHomeData = cache(async () => {
  return await Promise.all([
    apiFetch(`home-page`),
    apiFetch('module/degree')
  ]);
})

export default async function Home() {
  const [{ data, error }, {data:modularData}] = await getHomeData();

  if (error || !data.status) {
    return <SiteDown />
  }

  const {banners, program_info, study, placements:CMSPlacements, research, why_choose_us, about_n_i_u, campus_life, alumni:CMSAlumni, social_wall, achievements:CMSAchievementsData, happenings:CMSHappenings} = data?.data;

  const {achievements, placements, alumni, happenings} = data?.modular ?? {}

  return (
    <MainWrapper>
      {banners && (
        <HeroBanner data={banners?.bannergroup ?? []}  />
      )}

      {program_info && (
        <ProgramsStrip data={program_info?.infogroup ?? []} />
      )}

      {CMSAchievementsData && (
        <HomeAchievements data={achievements} cmsData={CMSAchievementsData} />
      )}


      {study && (
        <HomeStudy data={study ?? {}} modularData={modularData} />
      )}

      {CMSPlacements && (
        <HomePlacements data={CMSPlacements ?? {}} modularData={placements} />
      )}

      {research && (
        <HomeResearch data={data?.data?.research ?? {}} />
      )}

      {why_choose_us && (
        <HomeWhyChoose data={why_choose_us ?? {}} />
      )}

      {about_n_i_u && (
        <HomeAboutNIU data={about_n_i_u ?? {}} />
      )}

      {campus_life && (
        <HomeCampusLife data={campus_life ?? {}} />
      )}

      {CMSAlumni && (
        <HomeAlumni data={CMSAlumni} modularData={alumni} />
      )}

      {happenings && (
        <HomeHappenings data={CMSHappenings} modularData={happenings} />
      )}
      {social_wall && (
        <HomeSocialWall data={social_wall} />
      )}
    </MainWrapper>
  );
}
