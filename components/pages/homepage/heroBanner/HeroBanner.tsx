import HeroSlider from "@/components/common/sliders/heroSlider/HeroSlider";
import './heroBanner.css'

interface ISlide{
    desktopimage:string;
    mobileimage:string;
    imagealt:string;
    title:string;
    description:string;
}

export default function HeroBanner({data}:{data:ISlide[]}){
    return(
        <section className="home_banner">
            <div className="container-fluid">
                <HeroSlider slides={data} />
            </div>
        </section>
    )
}