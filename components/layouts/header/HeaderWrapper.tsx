"use client"

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react"
import SideMenu from "./sideMenu/SideMenu";

export default function HeaderWrapper({children}:{children:React.ReactNode}){
    const [sticky, setSticky] = useState(false);
    const pathname = usePathname();

    const isHome = pathname === "/";
    const isSchoolInner = pathname.includes('school') && !pathname.includes('schools');
    const isDepartmentInner = pathname.includes('department') && !pathname.includes('departments');

    useLayoutEffect(()=>{
        const handleScroll = ()=>{
            const top = window.scrollY || document.body.scrollTop;
            setSticky(top > 0);
        };

        handleScroll();

        document.addEventListener('scroll', handleScroll, { passive: true })

        return()=>document.removeEventListener("scroll", handleScroll);
    }, [])

    // side menu and search panel are plain markup, so toggle their classes here
const toggleMenu = (header: Element, open: boolean) => {
    header.querySelector(".hembugrside_menu")?.classList.toggle("open-slide", open);
    header.querySelector(".opacity_bg")?.classList.toggle("opacitybg_open", open);
};

const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    const header = event.currentTarget;
    const target = event.target as Element;
    const search = header.querySelector(".search_form");
    const dropdown = target.closest(".mob_dropdown > a");

    if (target.closest(".hemburgure, [data-menu-open]")) toggleMenu(header, true);
    else if (target.closest(".close_icon, .opacity_bg")) toggleMenu(header, false);
    else if (target.closest("[data-search-open]")) search?.classList.add("active");
    else if (target.closest(".search-close")) search?.classList.remove("active");
    else if (dropdown) dropdown.parentElement?.classList.toggle("active");
    else return;

    event.preventDefault();
};

// close both after navigating to another page
useEffect(()=>{
    document.querySelectorAll("header .open-slide, header .opacitybg_open, header .search_form.active")
        .forEach((el) => el.classList.remove("open-slide", "opacitybg_open", "active"));
}, [pathname])

    return(
        <header className={`${isHome ? "home_header" : isSchoolInner ? 'schol_header inner_header' : isDepartmentInner ? 'schol_header inner_header' : 'inner_header'} ${sticky ? "sticky" : ""}`} >
            <div className={`${isHome ? 'container-fluid' : 'container-md'}`}>
                {children}
            </div>
            {isHome && (
                <SideMenu />
            )}
        </header>
    )
}