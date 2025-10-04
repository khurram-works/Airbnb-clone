import React from "react";

function Supportlinks(props){

    return(
        <div className="flex flex-col gap-2">
            <h4 className="text-black font-medium">{props.name}</h4>
            <ul className="flex flex-col justify-between gap-1 list-none">
                {(Array.isArray(props.support) ? props.support : []).map((item, index) => (
                    <li key={index} className="text-black"><span className="text-black cursor-pointer hover:text hover:border-b hover:border-[#6A6A6A]">{item}</span></li>
                ))}

            </ul>

        </div>
    )
}

export default Supportlinks;