import React from "react";
import { useState, useRef } from "react";
import {
  Button,
  Popover,
  PopoverButton,
  PopoverPanel,
} from "@headlessui/react";
import nearby from "./assets/nearby.png";
import islamabad from "./assets/islamabad.png";
import karachi from "./assets/karachi.webp";
import istanbul from "./assets/istanbul.png";
import rawalpindi from "./assets/rawalpindi.png";
import murree from "./assets/murree.webp";
import nathia from "./assets/nathia.png";
import london from "./assets/london.png";
import toronto from "./assets/toronto.png";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import RangePickerCalender from "./Components/airbnbrangepickercalender";
import "./calender.css";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MenuPopover from "./menupopover";

const suggestedDestinations = [
  { src: nearby, name: "Nearby", des: "Find what's around you" },
  {
    src: islamabad,
    name: "Islamabad, Pakistan",
    des: "Because your wishlist has stays in Islamabad",
  },
  {
    src: karachi,
    name: "Karachi, Pakistan",
    des: "Because your wishlist has stays in Karachi",
  },
  {
    src: istanbul,
    name: "Istanbul, Turkey",
    des: "For sights like Galata Tower",
  },
  {
    src: rawalpindi,
    name: "Rawalpindi, Pakistan",
    des: "Popular with travelers near you",
  },
  {
    src: murree,
    name: "Murree, Pakistan",
    des: "Because your wishlist has stays in Murree",
  },
  { src: nathia, name: "Nathia Gali, Pakistan", des: "A hidden Gem" },
  {
    src: london,
    name: "London, United Kingdom",
    des: "For sights like Buckingham Palace",
  },
  { src: toronto, name: "Toronto, Canada", des: "For its top-notch dining" },
];

const guest = [
  { name: "Adults", des: "Ages 13 or above" },
  { name: "Children", des: "Ages 2-12" },
  { name: "Infants", des: "Under 2" },
  { name: " Pets", des: "Bringing a service animal?" },
];

function Navbar() {
  const [value, setvalue] = useState(undefined);

  const handleSave = (item) => {
    const values = item.plus + " " + item.exact;
    setvalue(values);
    console.log(values);
  };

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

   const [scrolled, setScrolled] = useState(false);
  const topRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry.isIntersecting);
      },
      { root: null, threshold: 0 }
    );

    if (topRef.current) {
      observer.observe(topRef.current);
      
    }

    return () => {
      if (topRef.current) {
        observer.unobserve(topRef.current);
      }
    };
  }, []);

  const toshow = () => {
    return (
      <div className="flex rounded-[50px] bg-[#FFFF]">
        <div className="flex items-center justify-center p-1">
          <div className="w-full flex gap-4 justify-center items-center">
            <span className=" justify-start  relative block w-13 h-13">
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
            <span className="text-[black] text-sm font-medium justify-center items-center pr-3 pl-3 border-r-2 border-[#6A6A6A]">
              Anywhere
            </span>
            <span className="text-[black] text-sm font-medium justify-center items-center pr-6 pl-3 border-r-2 border-[#6A6A6A]">
              Anytime
            </span>
            <span className="text-[black] text-sm font-medium justify-center items-center pr-3 pl-3">
              Add Guest
            </span>
            <div className="flex items-center justify-center mr-2 ml-2">
              <span className="bg-[#FF385C] rounded-full text-white p-2 flex justify-end">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                  role="presentation"
                  focusable="false"
                  className="block fill-none h-[16px] w-[16px] stroke-current stroke-[4] overflow-visible"
                >
                  <path
                    fill="none"
                    d="M13 24a11 11 0 1 0 0-22 11 11 0 0 0 0 22zm8-3 9 9"
                  ></path>
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const [active, setActive] = useState(null);
  const [activeborder, setactiveborder] = useState(0);
  const dates = [
    { exact: "Exact Dates", plus: "", minus: "" },
    { exact: "1 ", day: "day", plus: "±" },
    { exact: "2 ", day: "days", plus: "±" },
    { exact: "3 ", day: "days", plus: "±" },
    { exact: "7 ", day: "days", plus: "±" },
    { exact: "14 ", day: "days", plus: "±" },
  ];

  return (
    <>
    <div ref={topRef} className="h-1"></div>
    <div

      className={`${
        scrolled ? "bg-[#F8F8F8] backdrop-blur-lg shadow-sm" : ""
      } sticky top-0 left-0 right-0 w-full z-50 transition-all duration-300 bg-[#F8F8F8] flex flex-col justify-around pb-5`}
    >
      <div className="flex justify-between p-4 items-center">
        <div className="text-[#FF385C]">
          <svg width="102" height="32" viewBox="0 0 3490 1080">
            <path
              d="M1494.71 456.953C1458.28 412.178 1408.46 389.892 1349.68 389.892C1233.51 389.892 1146.18 481.906 1146.18 605.892C1146.18 729.877 1233.51 821.892 1349.68 821.892C1408.46 821.892 1458.28 799.605 1494.71 754.83L1500.95 810.195H1589.84V401.588H1500.95L1494.71 456.953ZM1369.18 736.895C1295.33 736.895 1242.08 683.41 1242.08 605.892C1242.08 528.373 1295.33 474.888 1369.18 474.888C1443.02 474.888 1495.49 529.153 1495.49 605.892C1495.49 682.63 1443.8 736.895 1369.18 736.895ZM1656.11 810.195H1750.46V401.588H1656.11V810.195ZM948.912 666.715C875.618 506.859 795.308 344.664 713.438 184.809C698.623 155.177 670.554 98.2527 645.603 67.8412C609.736 24.1733 556.715 0.779785 502.915 0.779785C449.115 0.779785 396.094 24.1733 360.227 67.8412C335.277 98.2527 307.207 155.177 292.392 184.809C210.522 344.664 130.212 506.859 56.9187 666.715C47.5621 687.769 24.9504 737.675 16.3736 760.289C6.2373 787.581 0.779297 817.213 0.779297 846.845C0.779297 975.509 101.362 1079.22 235.473 1079.22C346.193 1079.22 434.3 1008.26 502.915 934.18C571.53 1008.26 659.638 1079.22 770.357 1079.22C904.468 1079.22 1005.83 975.509 1005.83 846.845C1005.83 817.213 999.593 787.581 989.457 760.289C980.88 737.675 958.268 687.769 948.912 666.715ZM502.915 810.195C447.555 738.455 396.094 649.56 396.094 577.819C396.094 506.079 446.776 470.209 502.915 470.209C559.055 470.209 610.516 508.419 610.516 577.819C610.516 647.22 558.275 738.455 502.915 810.195ZM770.357 998.902C688.362 998.902 618.032 941.557 555.741 872.656C619.966 792.541 690.826 679.121 690.826 577.819C690.826 458.513 598.04 389.892 502.915 389.892C407.79 389.892 315.784 458.513 315.784 577.819C315.784 679.098 386.145 792.478 450.144 872.593C387.845 941.526 317.491 998.902 235.473 998.902C146.586 998.902 81.0898 931.061 81.0898 846.845C81.0898 826.57 84.2087 807.856 91.2261 788.361C98.2436 770.426 120.855 720.52 130.212 701.025C203.505 541.17 282.256 380.534 364.126 220.679C378.941 191.047 403.891 141.921 422.605 119.307C442.877 94.3538 470.947 81.0975 502.915 81.0975C534.883 81.0975 562.953 94.3538 583.226 119.307C601.939 141.921 626.89 191.047 641.704 220.679C723.574 380.534 802.325 541.17 875.618 701.025C884.975 720.52 907.587 770.426 914.604 788.361C921.622 807.856 925.52 826.57 925.52 846.845C925.52 931.061 859.244 998.902 770.357 998.902ZM3285.71 389.892C3226.91 389.892 3175.97 413.098 3139.91 456.953V226.917H3045.56V810.195H3134.45L3140.69 754.83C3177.12 799.605 3226.94 821.892 3285.71 821.892C3401.89 821.892 3489.22 729.877 3489.22 605.892C3489.22 481.906 3401.89 389.892 3285.71 389.892ZM3266.22 736.895C3191.6 736.895 3139.91 682.63 3139.91 605.892C3139.91 529.153 3191.6 474.888 3266.22 474.888C3340.85 474.888 3393.32 528.373 3393.32 605.892C3393.32 683.41 3340.07 736.895 3266.22 736.895ZM2827.24 389.892C2766.15 389.892 2723.56 418.182 2699.37 456.953L2693.13 401.588H2604.24V810.195H2698.59V573.921C2698.59 516.217 2741.47 474.888 2800.73 474.888C2856.87 474.888 2888.84 513.097 2888.84 578.599V810.195H2983.19V566.903C2983.19 457.733 2923.15 389.892 2827.24 389.892ZM1911.86 460.072L1905.62 401.588H1816.73V810.195H1911.08V604.332C1911.08 532.592 1954.74 486.585 2027.26 486.585C2042.85 486.585 2058.44 488.144 2070.92 492.043V401.588C2059.22 396.91 2044.41 395.35 2028.04 395.35C1978.58 395.35 1936.66 421.177 1911.86 460.072ZM2353.96 389.892C2295.15 389.892 2244.21 413.098 2208.15 456.953V226.917H2113.8V810.195H2202.69L2208.93 754.83C2245.36 799.605 2295.18 821.892 2353.96 821.892C2470.13 821.892 2557.46 729.877 2557.46 605.892C2557.46 481.906 2470.13 389.892 2353.96 389.892ZM2334.46 736.895C2259.84 736.895 2208.15 682.63 2208.15 605.892C2208.15 529.153 2259.84 474.888 2334.46 474.888C2409.09 474.888 2461.56 528.373 2461.56 605.892C2461.56 683.41 2408.31 736.895 2334.46 736.895ZM1703.28 226.917C1669.48 226.917 1642.08 254.326 1642.08 288.13C1642.08 321.934 1669.48 349.343 1703.28 349.343C1737.09 349.343 1764.49 321.934 1764.49 288.13C1764.49 254.326 1737.09 226.917 1703.28 226.917Z"
              fill="currentcolor"
            ></path>
          </svg>
        </div>
        <div className="relative">
          <AnimatePresence mode="wait">
            {!scrolled ? (
              <motion.div
                className="flex justify-center gap-4"
                key="default"
                initial={{ opacity: 0, y: -20, scale: 1 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              >
                <div className="flex border-b-3">
                  <span
                    className="w-15 h-15 inline-block"
                    aria-hidden="true"
                    style={{ transform: "none" }}
                  >
                    <span className="relative block w-full h-full">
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
                  </span>
                  <span className="font-bold flex justify-center items-center">
                    Homes
                  </span>
                </div>
                <div className="flex font-medium">
                  <span className="relative block w-15 h-15">
                    <video
                      className="absolute inset-0 w-full h-full object-cover hidden group-hover:block group-aria-selected:block"
                      playsInline
                      poster="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-search-bar-icons/original/e47ab655-027b-4679-b2e6-df1c99a5c33d.png?im_w=240"
                      preload="auto"
                      data-testid="tab-bar-entry-video"
                    >
                      <source
                        src="https://a0.muscache.com/videos/search-bar-icons/hevc/balloon-twirl.mov"
                        type='video/mp4; codecs="hvc1"'
                      />
                      <source
                        src="https://a0.muscache.com/videos/search-bar-icons/webm/balloon-twirl.webm"
                        type="video/webm"
                      />
                    </video>

                    <video
                      className="absolute inset-0 w-full h-full object-cover group-hover:hidden group-aria-selected:hidden"
                      playsInline
                      poster="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-search-bar-icons/original/e47ab655-027b-4679-b2e6-df1c99a5c33d.png?im_w=240"
                      preload="auto"
                    >
                      <source
                        src="https://a0.muscache.com/videos/search-bar-icons/hevc/balloon-selected.mov#t=0.001"
                        type='video/mp4; codecs="hvc1"'
                      />
                      <source
                        src="https://a0.muscache.com/videos/search-bar-icons/webm/balloon-selected.webm"
                        type="video/webm"
                      />
                    </video>
                  </span>
                  <span className="text-[#6A6A6A] flex justify-center items-center">
                    Experiences
                  </span>
                </div>
                <div className="flex font-medium">
                  <span className="relative block w-15 h-15">
                    <video
                      className="absolute inset-0 w-full h-full object-cover hidden group-hover:block group-aria-selected:block"
                      playsInline
                      poster="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-search-bar-icons/original/3d67e9a9-520a-49ee-b439-7b3a75ea814d.png?im_w=240"
                      preload="auto"
                      data-testid="tab-bar-entry-video"
                    >
                      <source
                        src="https://a0.muscache.com/videos/search-bar-icons/hevc/consierge-twirl.mov"
                        type='video/mp4; codecs="hvc1"'
                      />
                      <source
                        src="https://a0.muscache.com/videos/search-bar-icons/webm/consierge-twirl.webm"
                        type="video/webm"
                      />
                    </video>

                    <video
                      className="absolute inset-0 w-full h-full object-cover group-hover:hidden group-aria-selected:hidden"
                      playsInline
                      poster="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-search-bar-icons/original/3d67e9a9-520a-49ee-b439-7b3a75ea814d.png?im_w=240"
                      preload="auto"
                    >
                      <source
                        src="https://a0.muscache.com/videos/search-bar-icons/hevc/consierge-selected.mov#t=0.001"
                        type='video/mp4; codecs="hvc1"'
                      />
                      <source
                        src="https://a0.muscache.com/videos/search-bar-icons/webm/consierge-selected.webm"
                        type="video/webm"
                      />
                    </video>
                  </span>
                  <span className="text-[#6A6A6A] flex justify-center items-center">
                    Services
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="scrolled"
                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              >
                {toshow()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex justify-between gap-4">
          <span className="font-medium flex justify-center items-center">
            Become a host
          </span>
          <span className="rounded-full bg-[#FFFF] flex items-center justify-center p-4 text-[rgba(34,34,34)]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              aria-hidden="true"
              role="presentation"
              focusable="false"
              className="block h-[16px] w-[16px] fill-current"
            >
              <path d="M8 .25a7.77 7.77 0 0 1 7.75 7.78 7.75 7.75 0 0 1-7.52 7.72h-.25A7.75 7.75 0 0 1 .25 8.24v-.25A7.75 7.75 0 0 1 8 .25zm1.95 8.5h-3.9c.15 2.9 1.17 5.34 1.88 5.5H8c.68 0 1.72-2.37 1.93-5.23zm4.26 0h-2.76c-.09 1.96-.53 3.78-1.18 5.08A6.26 6.26 0 0 0 14.17 9zm-9.67 0H1.8a6.26 6.26 0 0 0 3.94 5.08 12.59 12.59 0 0 1-1.16-4.7l-.03-.38zm1.2-6.58-.12.05a6.26 6.26 0 0 0-3.83 5.03h2.75c.09-1.83.48-3.54 1.06-4.81zm2.25-.42c-.7 0-1.78 2.51-1.94 5.5h3.9c-.15-2.9-1.18-5.34-1.89-5.5h-.07zm2.28.43.03.05a12.95 12.95 0 0 1 1.15 5.02h2.75a6.28 6.28 0 0 0-3.93-5.07z"></path>
            </svg>
          </span>
          <MenuPopover />
        </div>
      </div>
      <div className="relative">
        <AnimatePresence mode="wait">
          {!scrolled ? (
            <motion.div
              className="flex justify-center p-4"
              key="default"
              initial={{ opacity: 0, y: -20, scale: 1 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              <div
                className={`relative z-100 opacity-100 border-[#DDDDDD] flex items-center rounded-full border shadow-sm  w-[760px]  ${
                  active === "where" ||
                  active === "checkin" ||
                  active === "checkout" ||
                  active === "who"
                    ? "bg-[#DDDDDD]"
                    : "bg-white"
                }`}
              >
                <div
                  className="absolute z-100 top-0 left-0 h-full bg-white rounded-full shadow-lg transition-all duration-300 ease-in-out"
                  style={{
                    width:
                      active === "where"
                        ? "248px"
                        : active === "checkin"
                        ? "154px"
                        : active === "checkout"
                        ? "154px"
                        : active === "who"
                        ? "204px"
                        : "0",

                    transform:
                      active === "where"
                        ? "translateX(0px)"
                        : active === "checkin"
                        ? "translateX(248px)"
                        : active === "checkout"
                        ? "translateX(402px)"
                        : active === "who"
                        ? "translateX(556px)"
                        : "translateX(0px)",
                  }}
                />
                <Popover>
                  {({ open }) => {
                    useEffect(()=>{
                    if (open) setActive("where");
                    if (!open && active === "where") setActive(null);

                    },[open])
                    
                    return (
                      <>
                        <PopoverButton
                          className={` relative z-100 flex items-center justify-center rounded-[50px] p-3 pl-8 pr-20 focus:outline-none w-[248px] ${
                            active === "where" ? "" : "hover:bg-[#d6d4d4]"
                          }
                            `}
                        >
                          <div className="w-full ">
                            <span className="block text-xs font-medium text-left whitespace-nowrap">
                              Where
                            </span>
                            <span className="text-[#6A6A6A] text-sm font-normal block text-left whitespace-nowrap">
                              Search destinations
                            </span>
                          </div>
                        </PopoverButton>

                        <PopoverPanel
                          anchor="bottom"
                          className="bg-[#ffff] top-full ml-15 flex flex-col justify-between gap-4 mt-2 opacity-100 rounded-l-[25px] rounded-b-[25px] rounded-r-[25px] rounded-t-[25px] h-auto w-100 shadow-lg z-100 absolute"
                        >
                          <h1 className="flex justify-start p-4 pl-10 text-sm text-[#6A6A6A]">
                            Suggested Destinations
                          </h1>
                          <div className="w-full flex flex-col pr-5 pl-10 max-h-[300px] overflow-y-auto ">
                            <ul className="w-full flex flex-col gap-2">
                              {suggestedDestinations.map((des, index) => (
                                <li
                                  key={index}
                                  className="flex gap-2 p-1 hover:bg-[#DDDDDD] rounded-l-md rounded-b-md rounded-t-md rounded-r-md "
                                >
                                  <div>
                                    <img
                                      src={des.src}
                                      className="h-15 w-15 relative"
                                    />
                                  </div>
                                  <div className="flex flex-col justify-center">
                                    <span className="font-semibold flex justify-self-start text-sm">
                                      {des.name}
                                    </span>
                                    <span className="text-xs text-[#6A6A6A] font-medium flex justify-self-start">
                                      {des.des}
                                    </span>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </PopoverPanel>
                      </>
                    );
                  }}
                </Popover>
                <Popover>
                  {({ open }) => {
                    return (
                      <>
                        <PopoverButton className="w-[308px] flex relative focus:outline-none ">
                          <button
                            className={`flex items-center justify-center rounded-[50px] p-3 focus:outline-none  relative z-100 w-[154px] ${
                              active === "checkin" ? "" : "hover:bg-[#d6d4d4]"
                            }`}
                            onClick={(e) => {
                              if (open) {
                                e.stopPropagation();
                              }
                              setActive("checkin");
                            }}
                          >
                            <div className="w-full">
                              <span className="flex justify-start  text-xs font-medium whitespace-nowrap">
                                Check In
                              </span>
                              <span className="text-[grey] text-sm font-normal flex justify-start whitespace-nowrap">
                                {startDate ? (
                                  <span className="font-semibold text-black">
                                    {startDate.toLocaleDateString("en-US", {
                                      month: "short",
                                      day: "numeric",
                                    })}
                                  </span>
                                ) : (
                                  "Add Dates"
                                )}
                                <div className="ml-3 w-3 font-semibold text-black">
                                  {value}
                                </div>
                              </span>
                            </div>
                          </button>
                          <button
                            className={`flex items-center justify-center rounded-[50px] p-3  focus:outline-none relative z-100 w-[154px] ${
                              active === "checkout" ? "" : "hover:bg-[#d6d4d4]"
                            }`}
                            onClick={(e) => {
                              if (open) {
                                e.stopPropagation();
                              }

                              setActive("checkout");
                            }}
                          >
                            <div className="w-full  ">
                              <span className="flex justify-start text-xs font-medium whitespace-nowrap">
                                Check out
                              </span>
                              <span className="text-[grey] text-sm font-normal w-full flex justify-start whitespace-nowrap">
                                {endDate ? (
                                  <span className="font-semibold text-black">
                                    {endDate.toLocaleDateString("en-US", {
                                      month: "short",
                                      day: "numeric",
                                    })}
                                  </span>
                                ) : (
                                  "Add Dates"
                                )}
                                <div className="ml-3 w-3 font-semibold text-black">
                                  {value}
                                </div>
                              </span>
                            </div>
                          </button>
                        </PopoverButton>
                        {open && (
                          <PopoverPanel
                            static
                            className=" absolute  top-full left-0  h-auto w-auto bg-[#fff] shadow-lg rounded-[30px] mt-2 flex flex-col p-3 gap-2 items-center overflow-y-scroll z-[100]"
                          >
                            <div className="justify-center flex p-2 bg-[#DDDDDD] gap-5 rounded-full">
                              <span className="rounded-full pr-5 pl-5 pt-2 pb-2 bg-[#fff] font-medium">
                                Dates
                              </span>
                              <span className="font-medium pr-5 pl-5 pt-2 pb-2">
                                Months
                              </span>
                              <span className="font-medium pr-5 pl-5 pt-2 pb-2">
                                Flexible
                              </span>
                            </div>
                            <RangePickerCalender
                              startDate={startDate}
                              endDate={endDate}
                              active={active}
                              onChange={(newStart, newEnd) => {
                                if (newStart) {
                                  setStartDate(newStart);
                                  setActive("checkout");
                                }
                                if (newEnd) {
                                  setEndDate(newEnd);
                                }
                              }}
                            />
                            <div className="flex h-auto w-full gap-2 justify-start items-start">
                              {dates.map((item, index) => (
                                <span
                                  key={index}
                                  onClick={() => {
                                    setactiveborder(index);
                                    handleSave(item);
                                  }}
                                  className={`rounded-full border text-sm px-4 py-2 cursor-pointer gap-3 flex justify-center items-center  transition-transform duration-300 ease-in-out transform
                               ${
                                 activeborder === index
                                   ? "border-2 border-black bg-[#DDDDDD] font-medium "
                                   : "border border-[#DDDDDD] hover:border-black"
                               } 
                                  active:scale-90`}
                                >
                                  <span className="flex flex-col leading-0">
                                    <span>{item.plus}</span>
                                    {/* <span className=" ml-0.5">
                                      {item.minus}
                                    </span> */}
                                  </span>
                                  <span>
                                    {item.exact}
                                    {item.day}
                                  </span>
                                </span>
                              ))}
                            </div>
                          </PopoverPanel>
                        )}
                      </>
                    );
                  }}
                </Popover>
                <Popover>
                  {({ open }) => {
                    useEffect(()=>{
                    if (open && active !== "who") setActive("who");
                    if (!open && active === "who") setActive(null);
                    },[open])
                    
                    return (
                      <>
                        <PopoverButton
                          className={`flex items-center justify-between rounded-[50px] gap-10 focus:outline-none relative z-100 w-[204px] ${
                            active === "who" ? "" : "hover:bg-[#d6d4d4]"
                          } `}
                        >
                          <div className="flex items-center justify-center p-3 w-50%">
                            <div className="w-full">
                              <span className="flex justify-start text-xs font-medium whitespace-nowrap">
                                Who
                              </span>
                              <span className="text-[grey] text-sm font-normal flex justify-start whitespace-nowrap">
                                Add Guests
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-center mr-2 w-40%">
                            <span className="bg-[#FF385C] rounded-full text-white p-3 flex justify-end">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 32 32"
                                aria-hidden="true"
                                role="presentation"
                                focusable="false"
                                className="block fill-none h-[16px] w-[16px] stroke-current stroke-[4] overflow-visible"
                              >
                                <path
                                  fill="none"
                                  d="M13 24a11 11 0 1 0 0-22 11 11 0 0 0 0 22zm8-3 9 9"
                                ></path>
                              </svg>
                            </span>
                          </div>
                        </PopoverButton>
                        <PopoverPanel
                          anchor="bottom end"
                          className=" p-1 flex flex-col bg-[#fff] mt-2 h-90 w-90 rounded-[25px] border-2 border-[#fff] shadow-lg z-100 absolute top-full"
                        >
                          <div className="h-full w-full">
                            <ul className="h-full w-full flex flex-col gap-6 justify-self-start">
                              {guest.map((guests, index) => (
                                <li
                                  key={index}
                                  className="flex justify-between p-2 border-b-2 border-[#f2f2f2]"
                                >
                                  <div className="flex flex-col ">
                                    <span className="text-black font-medium">
                                      {guests.name}
                                    </span>
                                    <span className="text-[#6A6A6A] text-sm font-medium">
                                      {guests.des}
                                    </span>
                                  </div>
                                  <div className="flex justify-center items-center gap-2">
                                    <span className="rounded-full border-1 h-6 w-6 flex justify-center items-center pb-1 border-[#6A6A6A] text-black">
                                      -
                                    </span>
                                    <span>0</span>
                                    <span className=" pb-1 rounded-full border-1 h-6 w-6 flex justify-center items-center border-[#6A6A6A] text-black">
                                      +
                                    </span>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </PopoverPanel>
                      </>
                    );
                  }}
                </Popover>
              </div>
            </motion.div>
          ) : (
            ""
          )}
        </AnimatePresence>
      </div>
    </div>
    </>
  );
}

export default Navbar;
