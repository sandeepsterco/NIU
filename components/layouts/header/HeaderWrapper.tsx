"use client"

import { useEffect, useState } from "react"

export default function HeaderWrapper({children}:{children:React.ReactNode}){
    const [sticky, setSticky] = useState(false);

    useEffect(()=>{
        const handleScroll = ()=>setSticky(window.scrollY > 0);

        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true })

        return()=>window.removeEventListener("scroll", handleScroll);
    }, [])

    return(
        <header className={`home_header ${sticky ? "sticky" : ""}`}>
            {children}
        </header>
    )
}