import Link from 'next/link'

type Tab = {
    label: string
    href: string
}

type InnerHeadProps = {
    title: string
    description: string
    tabs?: Tab[]
    activeTab?: string
    className?: string
}

export default function InnerHead({
    title,
    description,
    tabs = [],
    activeTab,
    className = '',
}: InnerHeadProps){
    return(
        <section className={`common_head ${className}`}>
            <div className="container">
                <div className="common_title">
                    <h1>{title}</h1>
                    <blockquote>{description}</blockquote>

                    {/* {tabs.length > 0 && (
                        <ul>
                            {tabs.map((tab) => (
                                <li key={tab.label} className={tab.label === activeTab ? 'active' : ''}>
                                    <Link href={tab.href}>{tab.label}</Link>
                                </li>
                            ))}
                        </ul>
                    )} */}
                </div>
            </div>
        </section>
    )
}