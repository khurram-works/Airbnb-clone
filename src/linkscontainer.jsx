import React from "react";

import Supportlinks from "./Components/supportlinks";


function LinksContainer(){

    const supportlinks = [
        "Help-Center",
        "AirCover",
        "Anti-discrimination",
        "Disability support",
        "Cancellation ptions",
        "Report neighborhood concern"
    ]

    const hosting = [
        "Airbnb your home",
        "Airbnb your experience",
        "Airbnd your service",
        "AirCovers for host",
        "Hosting resources",
        "Community forums",
        "Hosting responsibly",
        "Airbnb-friendly apartments",
        "Join a free Hosting class",
        "Find a co-host"
    ]

    const airbnb =[
        "2025 Summer Release",
        "Newsroom",
        "Careers",
        "Investors",
        "Gift cards",
        "Airbnb.org emergency stays"

    ]



    return(
        <div className="w-full flex justify-between mt-10 mb-10">
            <Supportlinks name="Support" support = {supportlinks}/>
            <Supportlinks name="Hosting" support={hosting}/>
            <Supportlinks name="Airbnb" support={airbnb}/>

        </div>
    )
}

export default LinksContainer;