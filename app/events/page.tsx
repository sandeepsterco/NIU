import FilterBar, { type Filter } from '@/components/common/filterBar/FilterBar'
import InnerHead from '@/components/common/innerHead/InnerHead'
import HeroSlider, { type HeroSlide } from '@/components/common/sliders/heroSlider/HeroSlider'
import UpcomingEvents, { type EventItem } from '@/components/common/upcomingEvents/UpcomingEvents'

import MoreEvents, { type MoreEvent } from '@/components/pages/events/MoreEvents'

import '@/styles/inner.css'


const side = '/images/events/news_sec2.webp'
const date = '01.Jan.2026'

const moreEvents: MoreEvent[] = [
    { id: 1, date, image: '/images/events/news_sec1.webp', title: 'Celebrating Excellence Through NIU Annual Cultural Fest' },
    { id: 2, date, image: side, title: 'NIU graduates honoured Arts Awards' },
    { id: 3, date, image: side, title: 'NIU graduates honoured Arts Awards' },
    { id: 4, date, image: side, title: 'NIU Organises Workshop on Emerging Technology Trends' },
    { id: 5, date, title: 'Students Explore Careers Through Industry Interaction Session' },
    { id: 6, date, image: side, title: 'NIU Hosts Expert Talks on Emerging Industry Trends' },
    { id: 7, date, image: side, title: 'NIU Hosts Inter-University Sports Championship and Meet' },
    { id: 8, date, image: side, title: 'Sample event to test Load More' },
]

const tabs = [
    { label: 'News', href: '/news' },
    { label: 'Events', href: '/events' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Media Coverage', href: '/media-coverage' },
]

const slides: HeroSlide[] = [
    {
        desktopimage: '/images/events/gallery_banner1.webp',
        mobileimage: '/images/events/hmslide-mobile1.webp',
        imagealt: 'NIU expert talk',
        title: 'NIU Hosts Expert Talks on Emerging Industry Trends',
        date: '01.Jan.2026',
        category: 'Event',
        link: '#',
    },
    {
        desktopimage: '/images/events/gallery_banner1.webp',
        mobileimage: '/images/events/hmslide-mobile2.webp',
        imagealt: 'NIU expert talk',
        title: 'NIU Hosts Expert Talks on Emerging Industry Trends-2',
        date: '01.Jan.2026',
        category: 'Event',
        link: '#',
    },
]

const options = [
    { label: 'One', value: '1' },
    { label: 'Two', value: '2' },
    { label: 'Three', value: '3' },
]

const filters: Filter[] = [
    { name: 'school', placeholder: 'Select School', options },
    { name: 'department', placeholder: 'Select Department', options },
    { name: 'month', placeholder: 'Select Month', options },
    { name: 'type', placeholder: 'Select Event type', options },
]

const upcomingEvents: EventItem[] = [
    {
        id: 1,
        image: '/images/placeholder/upcoming-events.webp',
        title: 'The International Championship Of Collegiate A Cappella',
        date: '01.Jan.2026',
    },
    {
        id: 2,
        image: '/images/placeholder/upcoming-events.webp',
        title: 'NIU Students Showcase Innovation at Annual Tech Fest',
        date: '01.Jan.2026',
    },
    {
        id: 3,
        image: '/images/placeholder/upcoming-events.webp',
        title: 'Celebrating Excellence Through NIU Annual Cultural Fest',
        date: '01.Jan.2026',
    },
]

export default function EventPage(){
    return(
        <>
            <InnerHead
                title="Happenings"
                description="Celebrating Achievements, Events, and everyday moments at NIU"
                tabs={tabs}
                activeTab="Events"
                className="news"
            />

            <section className="news_banner">
                <HeroSlider slides={slides} variant="news" />
            </section>

            <FilterBar filters={filters} className="events_banner" />

            <UpcomingEvents events={upcomingEvents} />


            <MoreEvents events={moreEvents} />
        </>
    )
}