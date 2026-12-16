"use client"
import { useEffect, useLayoutEffect, useRef } from "react"

export default function MainWrapper({children}:{children:React.ReactNode}){
    const mainRef = useRef<HTMLElement>(null);
    
    useLayoutEffect(()=>{
        const header = document.querySelector("header");
        const main = mainRef.current;

        if(!main || !header) return;

        const updateMainMargin = ()=>{
            main.style.marginTop = `${header.offsetHeight}px`;
        }

        updateMainMargin();

        // Runs whenever the header's height changes
        const observer = new ResizeObserver(updateMainMargin);
        observer.observe(header, {box:"border-box"});

        return()=>observer.disconnect();

    }, [])

    return(
        <main ref={mainRef}>
            {children}
        </main>
    )
}