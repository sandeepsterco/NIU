"use client"

import { useEffect, useLayoutEffect, useState } from "react"

export default function HeaderWrapper({children}:{children:React.ReactNode}){
    const [sticky, setSticky] = useState(false);

    useLayoutEffect(()=>{
        const handleScroll = ()=>{
            const top = window.scrollY || document.body.scrollTop;
            setSticky(top > 0);
        };

        handleScroll();

        document.addEventListener('scroll', handleScroll, { passive: true })

        return()=>document.removeEventListener("scroll", handleScroll);
    }, [])

    return(
        <header className={`home_header ${sticky ? "sticky" : ""}`}>
            {children}
        </header>
    )
}