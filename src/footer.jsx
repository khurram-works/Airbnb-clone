import React from "react";
import Staycategories from "./Components/staycategories";
import LinksContainer from "./linkscontainer";
import Socialmedialinks from "./Components/socialmedialinks";


function Footer(){

    return(
        <footer className="pl-32 pr-32 pt-4 pb-4 flex flex-col mt-10 justify-between items-center gap-4 bg-[#F8F8F8]">
            <Staycategories/>
            <LinksContainer/>
            <Socialmedialinks/>



        </footer>
    )

}

export default Footer