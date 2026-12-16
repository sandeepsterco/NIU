import HeroSlider from "@/components/common/sliders/heroSlider/HeroSlider";
import './heroBanner.css'

interface ISlide{
    desktopImage:string;
    mobileImage:string;
    alt:string;
    heading:string;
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