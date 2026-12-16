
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

const heroSlides = [
  {
    desktopImage: "/images/homepage/hero/hmslide-desk1.webp",
    mobileImage: "/images/homepage/hero/hmslide-mobile1.webp",
    alt: "hero banner",
    heading: "Your Future Begins Here",
    description: "Discover new opportunities, build your skills",
  },
  {
    desktopImage: "/images/homepage/hero/hmslide-desk2.webp",
    mobileImage: "/images/homepage/hero/hmslide-mobile2.webp",
    alt: "hero banner",
    heading: "Your Future Begins Here-2",
    description: "Discover new opportunities, build your skills",
  },
];

const getHomeData = cache(async () => {
  return await apiFetch(`home-page`);
})

export default async function Home() {
  const { data, error } = await getHomeData();

  if (!data) {
    return <div className="min-h-[100vh] flex items-center justify-center">
      <h1 className="md:!text-[5rem] !text-[2rem] md:!font-bold !font-normal">Something wrong...</h1>
    </div>
  }

  return (
    <MainWrapper>
      <HeroBanner data={heroSlides}  />
      <ProgramsStrip />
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
    </MainWrapper>
  );
}
