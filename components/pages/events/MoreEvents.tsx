"use client";

import { useState } from "react";

export type MoreEvent = {
    id: number
    title: string
    date: string
    image?: string   // no image = yellow card
    alt?: string
}

type MoreEventsProps = {
    title?: string
    events: MoreEvent[]
    initialCount?: number
    step?: number
}

function EventImage({ event }: { event: MoreEvent }){
    if (!event.image) return null

    return(
        <figure>
            <img src={event.image} alt={event.alt ?? event.title} className="img-fluid w-100" loading="lazy" />
        </figure>
    )
}

export default function MoreEvents({
    title = "More Events",
    events,
    initialCount = 7,
    step = 4,
}: MoreEventsProps){
    const [visible, setVisible] = useState(initialCount)

    const [featured, ...rest] = events.slice(0, visible)
    if (!featured) return null

    const sideEvents = rest.slice(0, 2)
    const gridEvents = rest.slice(2)

    return(
        <section className="news_sec">
            <div className="container">
                <div className="top_ttl">
                    <h3>{title}</h3>
                </div>

                <div className="news_sec_grid1">
                    <div className="over_cont_list">
                        <EventImage event={featured} />
                        <figcaption>
                            <time>{featured.date}</time>
                            <h4>{featured.title}</h4>
                        </figcaption>
                    </div>

                    {sideEvents.map((event) => (
                        <div className="news_sec_list" key={event.id}>
                            <EventImage event={event} />
                            <figcaption>
                                <h4>{event.title}</h4>
                                <div className="listing_date">
                                    <time>{event.date}</time>
                                    <figure><img src="/images/icons/date_arrow.svg" alt="" className="img-fluid" /></figure>
                                </div>
                            </figcaption>
                        </div>
                    ))}
                </div>

                <div className="news_sec_grid2">
                    {gridEvents.map((event) => (
                        <div className={event.image ? "news_sec_list" : "yellow_bg"} key={event.id}>
                            <EventImage event={event} />
                            <figcaption>
                                <h4>{event.title}</h4>
                                <div className="listing_date">
                                    <time>{event.date}</time>
                                </div>
                            </figcaption>
                        </div>
                    ))}
                </div>

                {visible < events.length && (
                    <div className="nsload_more">
                        <button type="button" className="loadmore_links" onClick={() => setVisible((v) => v + step)}>
                            Load More
                        </button>
                    </div>
                )}
            </div>
        </section>
    )
}