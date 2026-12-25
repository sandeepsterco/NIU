"use client"

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react"
import SideMenu from "./sideMenu/SideMenu";

export default function HeaderWrapper({children}:{children:React.ReactNode}){
    const [sticky, setSticky] = useState(false);
    const pathname = usePathname();

    const isHome = pathname === "/";
    const isSchoolInner = pathname.includes('school') && !pathname.includes('schools')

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
        <header className={`${isHome ? "home_header" : isSchoolInner ? 'schol_header inner_header' : 'inner_header'} ${sticky ? "sticky" : ""}`}>
            <div className={`${isHome ? 'container-fluid' : 'container-md'}`}>
                {children}
            </div>
            {isHome && (
                <SideMenu />
            )}
        </header>
    )
}