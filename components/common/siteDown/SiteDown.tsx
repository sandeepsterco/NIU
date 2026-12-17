"use client";

import './siteDown.css'

export default function SiteDown(){
    return(
        <div
            role="alert"
            className="site_down"
        >
            <h1>We&apos;ll be back soon</h1>
            <p>Our website is temporarily unavailable. Please try again in a few minutes.</p>
            <button type="button" className="btn_hovefct submit_btn" onClick={() => window.location.reload()}>
                Try again
            </button>
        </div>
    )
}