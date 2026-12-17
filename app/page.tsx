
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
  return await apiFetch(`home-page`);
})

export default async function Home() {
  const { data, error } = await getHomeData();

  if (error || !data.status) {
    return <SiteDown />
  }

  const {banner, rank_section, program, why_choose_us, collaboration, placements, research, experience_the_university, alumni, happenings, social_wall, f_a_q} = data?.data;
  const {placements:modularPlacements, research:modularResearch, ['news-events']:modularNewsEvents, ['social-wall']:modularSocialWall, faqs:modularFAQ, degree:modularPrograms, alumni:modularAlumni} = data?.modular;

  return (
    <>
      <HeroBanner data={data?.data?.banners?.bannergroup ?? []}  />
      <ProgramsStrip data={data?.data?.program_info?.infogroup ?? []} />
      <HomeAchievements />
      <HomeStudy />
      <HomePlacements />
      <HomeResearch />
      <HomeWhyChoose />
      <HomeAboutNIU />
      <HomeCampusLife />
      <HomeAlumni />
      <HomeHappenings />
      <HomeSocialWall />
    </>
  );
}
