export type EventItem = {
    id: number
    image: string
    title: string
    date: string
    alt?: string
}

type UpcomingEventsProps = {
    title?: string
    events: EventItem[]
}

export default function UpcomingEvents({ title = 'Upcoming Events', events }: UpcomingEventsProps){
    if (events.length === 0) return null

    return(
        <section className="top_sec">
            <div className="container">
                <div className="top_ttl">
                    <h3>{title}</h3>
                </div>
                <div className="top_grid">
                    {events.map((event) => (
                        <div className="top_list" key={event.id}>
                            <figure>
                                <img
                                    src={event.image}
                                    alt={event.alt ?? event.title}
                                    className="img-fluid w-100"
                                    loading="lazy"
                                />
                            </figure>
                            <figcaption>
                                <h4>{event.title}</h4>
                                <time>{event.date}</time>
                            </figcaption>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}