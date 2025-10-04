import React, { useState, useEffect } from "react";
import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Portal,
} from "@headlessui/react";


function MenuPopover(){
  const [isOpen, setisOpen] = useState(false);
//    useEffect(() => {
//     console.log("MenuPopover rendered, isOpen:", isOpen);
//   });
  return (
    <Popover>
      <PopoverButton
        className="relative rounded-full bg-[#FFFF] flex items-center justify-center p-4 text-[rgba(34,34,34)] focus:outline-none focus-visible:outline focus-visible:outline-white data-[active]:bg-[#DDDDDD]   data-[active]:opacity-100"
        // onClick={() => setisOpen(!isOpen)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          aria-hidden="true"
          role="presentation"
          focusable="false"
          className="block h-[16px] w-[16px] fill-current stroke-current stroke-[3] overflow-visible"
        >
          <g className="fill-current">
            <path d="M2 16h28M2 24h28M2 8h28"></path>
          </g>
        </svg>
      </PopoverButton>
       
        <PopoverPanel anchor="bottom end" className="absolute w-70 h-70 shadow-lg flex flex-col mt-2 p-4 bg-white rounded-[25px] z-100">
          <div className="h-full w-ful flex flex-col ">
            <div className="p-2 border-b-2 border-[#F2F2F2] flex justify-start items-center gap-2 hover:bg-[#f2f2f2] cursor-default">
              <span className="rounded-full border-2 text-sm h-5 w-5 flex justify-center items-center border-black p-1 text-black">
                ?
              </span>
              <span>Help Center</span>
            </div>
            <div className="p-2 border-b-2 w-full border-[#F2F2F2] flex gap-2 hover:bg-[#f2f2f2] cursor-default">
              <div className="flex flex-col">
                <span className="text-black font-semibold">Become a host</span>
                <span className="text-xs text-[#6A6A6A]">
                  It's easy to start hosting and earn income
                </span>
              </div>
              <span className="relative block w-15 h-15">
                <video
                  className="absolute inset-0 w-full h-full object-cover hidden group-hover:block group-aria-selected:block"
                  playsInline
                  poster="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-search-bar-icons/original/4aae4ed7-5939-4e76-b100-e69440ebeae4.png?im_w=240"
                  preload="auto"
                  data-testid="tab-bar-entry-video"
                >
                  <source
                    src="https://a0.muscache.com/videos/search-bar-icons/hevc/house-twirl-selected.mov"
                    type='video/mp4; codecs="hvc1"'
                  />
                  <source
                    src="https://a0.muscache.com/videos/search-bar-icons/webm/house-twirl-selected.webm"
                    type="video/webm"
                  />
                </video>
                <video
                  className="absolute inset-0 w-full h-full object-cover group-hover:hidden group-aria-selected:hidden"
                  playsInline
                  poster="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-search-bar-icons/original/4aae4ed7-5939-4e76-b100-e69440ebeae4.png?im_w=240"
                  preload="auto"
                >
                  <source
                    src="https://a0.muscache.com/videos/search-bar-icons/hevc/house-selected.mov#t=0.001"
                    type='video/mp4; codecs="hvc1"'
                  />
                  <source
                    src="https://a0.muscache.com/videos/search-bar-icons/webm/house-selected.webm"
                    type="video/webm"
                  />
                </video>
              </span>
            </div>
            <div className="p-2 border-b-2 border-[#F2F2F2] flex flex-col justify-start gap-2 text-[#6A6A6A] ">
              <span className="hover:bg-[#f2f2f2] cursor-default">
                Find a co-host
              </span>
              <span className="hover:bg-[#f2f2f2] cursor-default">
                Gift Cards
              </span>
            </div>
            <div className="p-2 flex justify-start items-center mt-2 hover:bg-[#f2f2f2] cursor-default">
              <span className="text-[#6A6A6A]">Log in or sign up</span>
            </div>
          </div>
        </PopoverPanel>
    </Popover>
  );
}

export default React.memo(MenuPopover);
