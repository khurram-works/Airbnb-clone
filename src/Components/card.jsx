import React from "react";


function Card(props){
    return(
        <div className="flex flex-col gap-1 ">
            <div className="shadow-lg rounded-[20px] h-[160px] w-[170px] overflow-hidden">
                <div className="h-full w-full bg-cover bg-center relative" style={{ backgroundImage: `url(${props.url})` }}>
                    <div className="flex flex-row justify-between p-2 absolute w-full">
                        <div className="rounded-[25px] bg-[rgba(255,255,255,0.8)] p-1.5 border-2 border-[rgba(255,255,255,0.5)]">
                            <span className="text-[#222222] font-medium text-xs flex align-middle ">Guest Favourite</span>
                        </div>
                        <span className="text-white flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block  h-[24px] w-[24px] stroke-[2] overflow-visible" fill="rgba(0,0,0,0.5)" style={{ stroke: "white" }}><path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 0 0-9.9 0A6.98 6.98 0 0 0 2 11c0 7 7 12.27 14 17z"></path></svg>
                        </span>
                    </div>

                </div>
            </div>
            <div className="flex flex-col gap-0.5 justify-start items-start">
                <span className="text-[13px] font-semibold text-[#222222]">{props.apartment}</span>
                <span className="text-[#6A6A6A] text-[14px] font-normal flex gap-1">${props.price} for 2 nights <span className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[8px] w-[8px] fill-current"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg></span>{props.rating}</span>
            </div>
        </div>
    )
}

export default Card;