import React from "react";
import oneImage from "./propertydetail/1.avif";
import two from "./propertydetail/2.avif";
import three from "./propertydetail/3.avif";
import four from "./propertydetail/4.avif";
import five from "./propertydetail/5.avif";
import six from "./propertydetail/6.png";
import seven from "./propertydetail/7.png";
import RangePickerCalender from "../Components/airbnbrangepickercalender";
import kiran from './propertydetail/kiran.avif';
import zulfiqar from "./propertydetail/zulfiqar.avif";
import fahim from "./propertydetail/fahim.avif";
import abd from "./propertydetail/abd.avif";
import bd from "./propertydetail/bd.avif";
import mamoon from "./propertydetail/mamoon.avif";
import { useNavigate } from "react-router-dom";




function DetailMain({id}) {
  const navigate = useNavigate();

  const handleclick = ()=>{
    navigate("/photos?show=true")
    
  }


  return (
    <>
      <div className="bg-[#FFF] flex justify-between pt-5 pb-5 items-center">
        <section className="flex w-full justify-between items-center">
          <div className="flex justify-start items-center">
            <h1 className="text-black font-semibold text-3xl text-start">
              Aurora Retreat | 1BHK | F-11/1
            </h1>
          </div>
          <div className="flex gap-2 p-2 justify-center items-center">
            <button className="flex gap-2 p-1 hover:bg-[#DDDDDD] rounded-md cursor-pointer">
              <span className="pt-1">
                <svg
                  viewBox="0 0 32 32"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  role="presentation"
                  focusable="false"
                  className="block fill-none h-[16px] w-[16px] stroke-current stroke-w-[2] overflow-visible"
                >
                  <path
                    d="m27 18v9c0 1.1046-.8954 2-2 2h-18c-1.10457 0-2-.8954-2-2v-9m11-15v21m-10-11 9.2929-9.29289c.3905-.39053 1.0237-.39053 1.4142 0l9.2929 9.29289"
                    fill="none"
                  ></path>
                </svg>
              </span>
              <span className=" text-[#222222]">
                <span className="border-b font-medium text-[#222222]">
                  Share
                </span>
              </span>
            </button>
            <button className="flex gap-2 p-1 hover:bg-[#DDDDDD] rounded-md cursor-pointer">
              <span className="pt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                  role="presentation"
                  focusable="false"
                  className="block fill-none h-[16px] w-[16px] stroke-current stroke-w-[2] overflow-visible"
                >
                  <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 0 0-9.9 0A6.98 6.98 0 0 0 2 11c0 7 7 12.27 14 17z"></path>
                </svg>
              </span>
              <span className=" text-[#222222]">
                <span className="border-b font-medium text-[#222222]">
                  Save
                </span>
              </span>
            </button>
          </div>
        </section>
      </div>
      <div onClick={handleclick} className="w-full h-96 flex gap-2 mb-5 cursor-pointer">
        <picture className="h-full w-[50%] shadow-lg">
          <img
            src={oneImage}
            alt=""
            className="object-cover w-full h-full  rounded-l-lg"
          />
        </picture>
        <div className="h-full w-[50%] flex flex-col gap-2">
          <div className="w-full flex gap-2 h-[50%]">
            <picture className="h-full w-[50%] shadow-lg">
              <img src={two} className="h-full w-full object-cover" />
            </picture>
            <picture className="h-full w-[50%] shadow-lg ">
              <img
                src={four}
                className="h-full w-full object-cover rounded-tr-lg"
              />
            </picture>
          </div>

          <div className="w-full flex gap-2 h-[48%]">
            <picture className="h-full w-[50%] shadow-lg">
              <img src={three} className="h-full w-full object-cover" />
            </picture>
            <picture className="h-full w-[50%] shadow-lg ">
              <img
                src={five}
                className="h-full w-full object-cover rounded-br-lg"
              />
            </picture>
          </div>
        </div>
      </div>
      <div className="w-full flex ">
        <div className="w-[60%] flex flex-col">
          <section className="w-70% flex flex-col gap-1 justify-center items-start pt-[25px] pb-[32px]">
            <div className="justify-start items-center">
              <h1 className="text-black font-semibold text-2xl">
                Entire condo in Islamabad, Pakistan
              </h1>
            </div>
            <div className="justify-start items-center">
              <span className="text-[#222222] font-[16px]">
                4 guests 1 bedroom 1 bed 1 bath
              </span>
            </div>
          </section>
          <div className="w-full">
            <div className="pt-8 pb-8 pr-16 pl-15 mb-12px w-full border border-[#DDDDDD] rounded-lg flex justify-between items-center">
                <div className="w-auto h-[32px] flex gap-2 items-center">
                  <div className="h-[32px] w-[18px] items-center">
                  <img src={six} className="h-full w-full object-contain"/>
                  </div>
                  <div className=" text-center pr-[4px] pl-[4px] pb-[4px] font-bold items-center text-[16px] text-[rgb(34,34,34)] w-[75px] leading-none">
                    Guest Favourite
                  </div>
                  <div className="h-[32px] w-[18px] items-center">
                  <img src={seven} className="h-full w-full object-contain"/>
                  </div>

                </div>
                <div>
                  <h1 className="text-[16px] font-bold text-center leading-[16px]">
                    One of the most loved homes on <br></br> Airbnb according to the guests.

                  </h1>
                </div>
                <div className="flex flex-col justify-center items-center h-[32px] pb-[4px]">
                    <span className="text-[rgb(34,34,34)] text-18px text-center font-bold">5.0</span>
                    <div className="flex gap-0.5 text-[rgb(34,34,34)] leading-0">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[8px] w-[8px] fill-current"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[8px] w-[8px] fill-current"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[8px] w-[8px] fill-current"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[8px] w-[8px] fill-current"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[8px] w-[8px] fill-current"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[8px] w-[8px] fill-current"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                    </div>

                </div>
                <div className="flex flex-col justify-center items-center h-[32px] pb-[4px]">
                    <span className="text-[rgb(34,34,34)] text-20px text-center font-bold">21</span>
                    <span className="text-[rgb(34,34,34)] text-xs text-center font-bold leading-0">Reviews</span>

                </div>
            </div>
          </div>
          <div className="w-full pt-8 pb-8 flex gap-3 border-b border-[#DDDDDD]">
            <button className="rounded-full p-1 w-auto h-auto">
              <div className="w-[45px] h-[45px] rounded-full">
                <img className="h-full w-full object-cover bg-no-repeat rounded-full" src="./6.avif"/>
              </div>

            

            </button>
            <div className="flex flex-col gap-1">
              <h1 className="text-[#222222] text-lg font-bold">Hosted by Muhammad Mamoon</h1>
              <span className="text-[#6A6A6A] text-[14px] font-[14px]">8 Months on Airbnb</span>
            </div>
          

          </div>
          <div className="pt-[32px] pb-[32px] flex flex-col gap-7 border-b border-[#DDDDDD]">
            <div className="flex gap-2">
              <div className="w-[40px] shrink-0 justify-center flex pt-1">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="M24.33 1.67a2 2 0 0 1 2 1.85v24.81h3v2H2.67v-2h3V3.67a2 2 0 0 1 1.85-2h.15zm-4 2H7.67v24.66h12.66zm4 0h-2v24.66h2zm-7 11a1.33 1.33 0 1 1 0 2.66 1.33 1.33 0 0 1 0-2.66z"></path></svg>
              </div>
              <div className="flex flex-col">
                <span className="text-[#222222] font-bold text-[16px]">Self check-in</span>
                <span className="text-[15px] text-[#6A6A6A]">Check yourself in with the lockbox.</span>
              </div>

            </div>
            <div className="flex gap-2">
              <div className="w-[40px] shrink-0 justify-center flex pt-1">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="M16 0a12 12 0 0 1 12 12c0 6.34-3.81 12.75-11.35 19.26l-.65.56-1.08-.93C7.67 24.5 4 18.22 4 12 4 5.42 9.4 0 16 0zm0 2C10.5 2 6 6.53 6 12c0 5.44 3.25 11.12 9.83 17.02l.17.15.58-.52C22.75 23 25.87 17.55 26 12.33V12A10 10 0 0 0 16 2zm0 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"></path></svg>

              </div>
              <div className="flex flex-col">
                <span className="text-[#222222] font-bold text-[16px]">Private getaway</span>
                <span className="text-[15px] text-[#6A6A6A]">Guests say this area offers privacy.</span>
              </div>

            </div>
            <div className="flex gap-2">
              <div className="w-[40px] shrink-0 justify-center flex pt-1">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="M11.67 0v1.67h8.66V0h2v1.67h6a2 2 0 0 1 2 1.85v16.07a2 2 0 0 1-.46 1.28l-.12.13L21 29.75a2 2 0 0 1-1.24.58H6.67a5 5 0 0 1-5-4.78V3.67a2 2 0 0 1 1.85-2h6.15V0zm16.66 11.67H3.67v13.66a3 3 0 0 0 2.82 3h11.18v-5.66a5 5 0 0 1 4.78-5h5.88zm-.08 8h-5.58a3 3 0 0 0-3 2.82v5.76zm-18.58-16h-6v6h24.66v-6h-6v1.66h-2V3.67h-8.66v1.66h-2z"></path></svg>
              </div>
              <div className="flex flex-col">
                <span className="text-[#222222] font-bold text-[16px]">Free cancellation before Aug 31</span>
                <span className="text-[15px] text-[#6A6A6A]">Get a full refund if you change your mind.</span>
              </div>

            </div>
            
          </div>
          <div className="pt-[32px] pb-[48px] border-b border-[#DDDDDD] flex flex-col gap-10">
            <div className="overflow-hidden leading-[1.375rem] truncate line-clamp-8">
              <span className="text-[#222222] leading-[1.375rem] text-[16px] font-medium box-border whitespace-pre-wrap break-words">
                Step into Aurora Retreat, a stylish 1BHK in Islamabad’s prime. Located in the centre of Islamabad, enjoy a spacious bedroom, cozy lounge with Smart TV, fully equipped kitchen, modern bathroom, high-speed WiFi, lift, and secure parking. Perfect for solo travelers, couples, or business visitors seeking comfort and peace near top restaurants and transport. Book now for a premium, relaxing stay!
                <br/>
                <br/>
                <span className="font-bold text-[16px] text-[#222222]">The Space</span>

              </span>
              
            </div>
            <button className="bg-[#F2F2F2] pl-[24px] pr-[24px] pt-[14px] pb-[14px] rounded-lg w-fit cursor-pointer">
              <span className="text-[#222222] text-[16px] font-medium">Show more</span>

            </button>

          </div>
          <div className="pt-[48px] pb-[48px] flex flex-col gap-10 border-b border-[#DDDDDD]">
            <h2 className="text-[22px] text-[#222222] font-bold">What this place offers</h2>
            <div className="flex gap-5">
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="M26 1a5 5 0 0 1 5 5c0 6.39-1.6 13.19-4 14.7V31h-2V20.7c-2.36-1.48-3.94-8.07-4-14.36v-.56A5 5 0 0 1 26 1zm-9 0v18.12c2.32.55 4 3 4 5.88 0 3.27-2.18 6-5 6s-5-2.73-5-6c0-2.87 1.68-5.33 4-5.88V1zM2 1h1c4.47 0 6.93 6.37 7 18.5V21H4v10H2zm14 20c-1.6 0-3 1.75-3 4s1.4 4 3 4 3-1.75 3-4-1.4-4-3-4zM4 3.24V19h4l-.02-.96-.03-.95C7.67 9.16 6.24 4.62 4.22 3.36L4.1 3.3zm19 2.58v.49c.05 4.32 1.03 9.13 2 11.39V3.17a3 3 0 0 0-2 2.65zm4-2.65V17.7c.99-2.31 2-7.3 2-11.7a3 3 0 0 0-2-2.83z"></path></svg>
              </div>
              <span className="text-[16px] text-[#222222]">Kitchen</span>
            </div>
            <div className="flex gap-5">
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="M16 20.33a3.67 3.67 0 1 1 0 7.34 3.67 3.67 0 0 1 0-7.34zm0 2a1.67 1.67 0 1 0 0 3.34 1.67 1.67 0 0 0 0-3.34zM16 15a9 9 0 0 1 8.04 4.96l-1.51 1.51a7 7 0 0 0-13.06 0l-1.51-1.51A9 9 0 0 1 16 15zm0-5.33c4.98 0 9.37 2.54 11.94 6.4l-1.45 1.44a12.33 12.33 0 0 0-20.98 0l-1.45-1.45A14.32 14.32 0 0 1 16 9.66zm0-5.34c6.45 0 12.18 3.1 15.76 7.9l-1.43 1.44a17.64 17.64 0 0 0-28.66 0L.24 12.24c3.58-4.8 9.3-7.9 15.76-7.9z"></path></svg>
              </div>
              <span className="text-[16px] text-[#222222]">Wifi</span>
            </div>
            <div className="flex gap-5">
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="M26 19a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 18a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm20.7-5 .41 1.12A4.97 4.97 0 0 1 30 18v9a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2H8v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9c0-1.57.75-2.96 1.89-3.88L4.3 13H2v-2h3v.15L6.82 6.3A2 2 0 0 1 8.69 5h14.62c.83 0 1.58.52 1.87 1.3L27 11.15V11h3v2h-2.3zM6 25H4v2h2v-2zm22 0h-2v2h2v-2zm0-2v-5a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v5h24zm-3-10h.56L23.3 7H8.69l-2.25 6H25zm-15 7h12v-2H10v2z"></path></svg>
              </div>
              <span className="text-[16px] text-[#222222]">Free street parking</span>
            </div>
            <div className="flex gap-5">
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="M9 29v-2h2v-2H6a5 5 0 0 1-5-4.78V8a5 5 0 0 1 4.78-5H26a5 5 0 0 1 5 4.78V20a5 5 0 0 1-4.78 5H21v2h2v2zm10-4h-6v2h6zm7-20H6a3 3 0 0 0-3 2.82V20a3 3 0 0 0 2.82 3H26a3 3 0 0 0 3-2.82V8a3 3 0 0 0-2.82-3z"></path></svg>
              </div>
              <span className="text-[16px] text-[#222222]">HDTV with Netflix</span>
            </div>
            <div className="flex gap-5">
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="M30 1a1 1 0 0 1 1 .88V30a1 1 0 0 1-.88 1H2a1 1 0 0 1-1-.88V2a1 1 0 0 1 .88-1H2zM3 3v26h12V3zm7 9v6.58l1.8-1.79 1.4 1.42-3.5 3.5a1 1 0 0 1-1.31.08l-.1-.08-3.5-3.5 1.42-1.42L8 18.6V12zm12.39-1.5a1 1 0 0 1 1.22 0l.1.09 3.5 3.5-1.42 1.41L24 13.7V20h-2v-6.3l-1.8 1.8-1.4-1.41 3.5-3.5zM17 29h12V3H17z"></path></svg>
              </div>
              <span className="text-[16px] text-[#222222]">Elevator</span>
            </div>
            <div className="flex gap-5">
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="M2.05 6.3 4 8.23V25a3 3 0 0 0 2.82 3h16.94l1.95 1.95c-.16.02-.33.04-.5.04L25 30H7a5 5 0 0 1-5-4.78V7c0-.24.02-.48.05-.7zm1.66-4 26 26-1.42 1.4-26-26 1.42-1.4zM25 2a5 5 0 0 1 5 4.78V25a5 5 0 0 1-.05.7L28 23.77V7a3 3 0 0 0-2.82-3H8.24L6.3 2.05c.16-.02.33-.04.5-.04L7 2h18zM11.1 17a5 5 0 0 0 3.9 3.9v2.03A7 7 0 0 1 9.07 17h2.03zm5.9 4.24 1.35 1.36a6.95 6.95 0 0 1-1.35.33v-1.69zM21.24 17h1.69c-.07.47-.18.92-.34 1.35L21.24 17zM17 9.07A7 7 0 0 1 22.93 15H20.9a5 5 0 0 0-3.9-3.9V9.07zm-7.6 4.58L10.76 15H9.07c.07-.47.18-.92.33-1.35zM15 9.07v1.69L13.65 9.4A6.95 6.95 0 0 1 15 9.07zM23 8a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"></path></svg>
              </div>
              <span className="text-[16px] text-[#222222] line-through">Carbon monoxide alarm</span>
            </div>
            <div className="flex gap-5">
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="m3.49 7.73 1.44 1.44A12.94 12.94 0 0 0 3 16a13 13 0 0 0 19.82 11.07l1.45 1.44A14.93 14.93 0 0 1 16 31 15 15 0 0 1 3.49 7.73zm.22-5.44 26 26-1.42 1.42-26-26 1.42-1.42zM16 1a15 15 0 0 1 12.52 23.27l-1.45-1.45A12.94 12.94 0 0 0 29 16 13 13 0 0 0 16 3a12.94 12.94 0 0 0-6.83 1.93L7.74 3.5A14.93 14.93 0 0 1 16 1zm-4.9 16a5 5 0 0 0 3.9 3.9v2.03A7 7 0 0 1 9.07 17h2.03zm5.9 4.24 1.35 1.36a6.95 6.95 0 0 1-1.35.33v-1.69zM21.24 17h1.69c-.07.47-.18.92-.34 1.35L21.24 17zM17 9.07A7 7 0 0 1 22.93 15H20.9a5 5 0 0 0-3.9-3.9V9.07zm-7.6 4.58L10.76 15H9.07c.07-.47.18-.92.33-1.35zM15 9.07v1.69L13.65 9.4A6.95 6.95 0 0 1 15 9.07zM23 8a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"></path></svg>
              </div>
              <span className="text-[16px] text-[#222222] line-through">Smoke alarm</span>
            </div>

            <button className="bg-[#F2F2F2] pl-[24px] pr-[24px] pt-[14px] pb-[14px] rounded-lg w-fit cursor-pointer">
              <span className="text-[#222222] text-[16px] font-bold">Show all 38 amenities</span>

            </button>



          </div>
          <div className="pt-[48px] pb-[48px] flex flex-col gap-10">
            <div className="flex flex-col gap-2">
              <h1 className="text-[22px] text-[#222222] font-bold">2 nights in Islamabad</h1>
              <span className="text-[#6A6A6A] text-[16px]" >Sep 5,2025-Sep 7,2025</span>
            </div>
            <RangePickerCalender/>
            <div className="flex justify-between">
              <span className="hover:bg-[#F2F2F2] rounded-full p-2 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="M29 5a2 2 0 0 1 2 1.85V25a2 2 0 0 1-1.85 2H3a2 2 0 0 1-2-1.85V7a2 2 0 0 1 1.85-2H3zm0 2H3v18h26zm-8 13v2H11v-2zm3-5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm16-4a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"></path></svg>
              </span>
              <button className="p-[8px] underline text-[#222222] text-[14px] mr-[8px] hover:bg-[#f2f2f2] rounded-lg">Clear dates</button>
            </div>

          </div>
          
        </div>

        <div className=" ml-[9%] w-[30%]">
          <div className="sticky top-30">
          <div className="rounded-lg border-[#DDDDDD] w-full shadow-[0_4px_10px_rgba(0,0,0,0.15),0_-2px_6px_rgba(0,0,0,0.05)] justify-center p-2 items-center mt-[11px] mb-[24px]">
            <div className="justify-center items-center p-2 text-center">
              <span className="justify-center text-center">
                Prices include all fees
              </span>
            </div>
           

          </div>

          <div className=" flex flex-col rounded-lg bg-[#ffffff] w-full shadow-[0_4px_10px_rgba(0,0,0,0.15),0_-2px_6px_rgba(0,0,0,0.05)] mt-10 pl-5 pr-5 ">
            <div className="flex items-center gap-1 pt-5">
              <span className="text-[20px] font-bold underline">$66</span>
              <span className="text-[16px]  text-[#6a6a6a]">for 2 nights</span>

            </div>

            <div className="rounded-lg mt-10  ">
              <div className="border-[#222222] border-1 rounded-lg">
                <button className="pt-2 pb-2 pr-23.5 border-r pl-2.5 border-[#222222]">
                  <div className="flex flex-col">
                    <span className="text-[14px]">Check in</span>
                    <span className="text-[14px]">9/5/2025</span>


                  </div>

                </button>
                <button className="pt-2 pb-2 pr-23.5  pl-2.5 ">
                  <div className="flex flex-col">
                    <span className="text-[14px]">Check in</span>
                    <span className="text-[14px]">9/7/2025</span>


                  </div>

                </button>
                <div className="flex border-t border-[#222222] p-3 justify-between items-center ">
                  <div className="flex flex-col">
                    <span className="text-[14px] font-bold">Guests</span>
                    <span className="text-[14px]">1 guest</span>
                    



                  </div>
                  <span className="justify-center items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block fill-none h-[16px] w-[16px] stroke-current stroke-w-4 overflow-visible"><path fill="none" d="M28 12 16.7 23.3a1 1 0 0 1-1.4 0L4 12"></path></svg>
                  </span>

                </div>
              </div>

            </div>

            <div className="justify-center items-center flex w-full mt-10">
              <button  onClick={() => navigate("/reserve")}  className="w-full rounded-full bg-pink-700 justify-center items-center cursor-pointer p-3 text-white font-bold">
                Reserve
              </button>

            </div>

            <div className="justify-center text-center mt-5 mb-10">You won't be charged yet</div>


          </div>
          <div className="flex justify-center items-center mt-10">
            <div className="flex gap-2">
              <span className="text-[#6a6a6a]">
                <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" className="block h-[18px] w-[18px] fill-current"><path d="m7.5011 1c.5272 0 .9591.40794.99725.92537l.00275.07463v1h5.5c.31265 0 .5435.281645.4935.581075l-.01275.056285-.96125 3.36264.96125 3.36265c.08055.2818-.0967.5625-.36775.62465l-.0554.00945-.0576.00325h-5.5c-.5272 0-.9591-.40795-.99725-.92535l-.00275-.07465v-1h-5v6h-1v-14zm1 3h-1v4h1z"></path></svg>
              </span>
              <span className="text-[14px] text-[#6a6a6a] underline">Report this listing</span>

            </div>
          </div>
          </div>

        </div>
      </div>
      <div className="pt-[48px] pb-[48px] border-t border-b border-[#DDDDDD] flex flex-col">
        <div className="flex flex-col justify-center items-center mt-[16px] mb-[64px]">
          <div className="flex justify-center items-center gap-2 text-center">
            <div className="w-auto h-[132px]">
              <img src={six} className="object-contain h-full w-full"></img>
            </div>
            <div className="leading-[100px] text-[100px] font-bold text-[#222222]">5.0</div>
            <div className="w-auto h-[132px]">
              <img src={seven} className="object-contain h-full w-full"></img>
            </div>

          </div>
          <div className="mt-5 text-[22px] leading-[26px] pb-[8px] text-[#222222] font-bold">Guest Favourite</div>
          <div className="w-[290px] border-box text-[#6a6a6a] text-center leading-[20px] text-[14px]">
            This home is a guest favorite based on ratings, reviews, and reliability

          </div>


        </div>
        <div className="pb-[40px] pt-[24px] border-b border-[#DDDDDD] flex mb-[40px]  pl-[30px]">
          <div className="w-[160px] h-auto pr-[24px] border-r border-[#DDDDDD]">
            <div className="flex w-full flex-col gap-2">
              <h3 className="text-[16px] text-[#222222] mb-[8px] font-semibold w-full">Overall rating</h3>
              <ol className="p-0 m-0 text-[#6A6A6A] text-[12px] font-bold leading-[13px] list-none">
                <li>
                  <div className="flex gap-2">
                    <span className="text-[12px] text-[#6A6A6A]">5</span>
                    <div className="h-[4px] bg-black rounded-[2px] grow justify-center items-center mt-1">
                      


                    </div>
                  </div>
                </li>
                <li>
                  <div className="flex gap-2">
                    <span className="text-[12px] text-[#6A6A6A]">4</span>
                    <div className="h-[4px] bg-[#DDDDDD] rounded-[2px] grow justify-center items-center mt-1">
                      


                    </div>
                  </div>
                </li>
                <li>
                  <div className="flex gap-2">
                    <span className="text-[12px] text-[#6A6A6A]">3</span>
                    <div className="h-[4px] bg-[#DDDDDD] rounded-[2px] grow justify-center items-center mt-1">
                      


                    </div>
                  </div>
                </li>
                <li>
                  <div className="flex gap-2">
                    <span className="text-[12px] text-[#6A6A6A]">2</span>
                    <div className="h-[4px] bg-[#DDDDDD] rounded-[2px] grow justify-center items-center mt-1">
                      


                    </div>
                  </div>
                </li>
                <li>
                  <div className="flex gap-2">
                    <span className="text-[12px] text-[#6A6A6A]">1</span>
                    <div className="h-[4px] bg-[#DDDDDD] rounded-[2px] grow justify-center items-center mt-1">
                      


                    </div>
                  </div>
                </li>

              </ol>
            </div>
          </div>
          <div className="w-[160px] pr-[16px] pl-[24px] flex flex-col pb-[4px] border-r border-[#DDDDDD] justify-between">
            <div className="flex flex-col ">
              <h1 className="text-[16px] font-semibold text-[#222222]">Cleanliness</h1>
              <span className="text-[16px] font-semibold text-[#222222]">4.8</span>

            </div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[30px] w-[30px] fill-current"><path d="M24 0v6h-4.3c.13 1.4.67 2.72 1.52 3.78l.2.22-1.5 1.33a9.05 9.05 0 0 1-2.2-5.08c-.83.38-1.32 1.14-1.38 2.2v4.46l4.14 4.02a5 5 0 0 1 1.5 3.09l.01.25.01.25v8.63a3 3 0 0 1-2.64 2.98l-.18.01-.21.01-12-.13A3 3 0 0 1 4 29.2L4 29.02v-8.3a5 5 0 0 1 1.38-3.45l.19-.18L10 12.9V8.85l-4.01-3.4.02-.7A5 5 0 0 1 10.78 0H11zm-5.03 25.69a8.98 8.98 0 0 1-6.13-2.41l-.23-.23A6.97 6.97 0 0 0 6 21.2v7.82c0 .51.38.93.87 1H7l11.96.13h.13a1 1 0 0 0 .91-.88l.01-.12v-3.52c-.34.04-.69.06-1.03.06zM17.67 2H11a3 3 0 0 0-2.92 2.3l-.04.18-.01.08 3.67 3.1h2.72l.02-.1a4.29 4.29 0 0 1 3.23-3.4zM30 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-3-2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-5 0h-2.33v2H22zm8-2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM20 20.52a3 3 0 0 0-.77-2l-.14-.15-4.76-4.61v-4.1H12v4.1l-5.06 4.78a3 3 0 0 0-.45.53 9.03 9.03 0 0 1 7.3 2.34l.23.23A6.98 6.98 0 0 0 20 23.6z"></path></svg>

          </div>
           <div className="w-[160px] pr-[16px] pl-[24px] flex flex-col pb-[4px] border-r border-[#DDDDDD] justify-between">
            <div className="flex flex-col ">
              <h1 className="text-[16px] font-semibold text-[#222222]">Accuracy</h1>
              <span className="text-[16px] font-semibold text-[#222222]">4.9</span>

            </div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[30px] w-[30px] fill-current"><path d="M16 1a15 15 0 1 1 0 30 15 15 0 0 1 0-30zm0 2a13 13 0 1 0 0 26 13 13 0 0 0 0-26zm7 7.59L24.41 12 13.5 22.91 7.59 17 9 15.59l4.5 4.5z"></path></svg>

          </div>
           <div className="w-[160px] pr-[16px] pl-[24px] flex flex-col pb-[4px] border-r border-[#DDDDDD] justify-between">
            <div className="flex flex-col ">
              <h1 className="text-[16px] font-semibold text-[#222222]">Check in</h1>
              <span className="text-[16px] font-semibold text-[#222222]">5.0</span>

            </div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[30px] w-[30px] fill-current"><path d="M16.84 27.16v-3.4l-.26.09c-.98.32-2.03.51-3.11.55h-.7A11.34 11.34 0 0 1 1.72 13.36v-.59A11.34 11.34 0 0 1 12.77 1.72h.59c6.03.16 10.89 5.02 11.04 11.05V13.45a11.3 11.3 0 0 1-.9 4.04l-.13.3 7.91 7.9v5.6H25.7l-4.13-4.13zM10.31 7.22a3.1 3.1 0 1 1 0 6.19 3.1 3.1 0 0 1 0-6.2zm0 2.06a1.03 1.03 0 1 0 0 2.06 1.03 1.03 0 0 0 0-2.06zM22.43 25.1l4.12 4.13h2.67v-2.67l-8.37-8.37.37-.68.16-.3c.56-1.15.9-2.42.96-3.77v-.64a9.28 9.28 0 0 0-9-9h-.55a9.28 9.28 0 0 0-9 9v.54a9.28 9.28 0 0 0 13.3 8.1l.3-.16 1.52-.8v4.62z"></path></svg>

          </div>
           <div className="w-[160px] pr-[16px] pl-[24px] flex flex-col pb-[4px] border-r border-[#DDDDDD] justify-between">
            <div className="flex flex-col ">
              <h1 className="text-[16px] font-semibold text-[#222222]">Communication</h1>
              <span className="text-[16px] font-semibold text-[#222222]">5.0</span>

            </div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block fill-current h-[30px] w-[30px] stroke-current stroke-w-2.66667 overflow-visible"><path fill="none" d="M26 3a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-6.32L16 29.5 12.32 25H6a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z"></path></svg>

          </div>
           <div className="w-[160px] pr-[16px] pl-[24px] flex flex-col pb-[4px] border-r border-[#DDDDDD] justify-between">
            <div className="flex flex-col ">
              <h1 className="text-[16px] font-semibold text-[#222222]">Location</h1>
              <span className="text-[16px] font-semibold text-[#222222]">4.9</span>

            </div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[30px] w-[30px] fill-current"><path d="M30.95 3.81a2 2 0 0 0-2.38-1.52l-7.58 1.69-10-2-8.42 1.87A1.99 1.99 0 0 0 1 5.8v21.95a1.96 1.96 0 0 0 .05.44 2 2 0 0 0 2.38 1.52l7.58-1.69 10 2 8.42-1.87A1.99 1.99 0 0 0 31 26.2V4.25a1.99 1.99 0 0 0-.05-.44zM12 4.22l8 1.6v21.96l-8-1.6zM3 27.75V5.8l-.22-.97.22.97 7-1.55V26.2zm26-1.55-7 1.55V5.8l7-1.55z"></path></svg>


          </div>
           <div className="w-[160px] pr-[16px] pl-[24px] flex flex-col pb-[4px] border-r border-[#DDDDDD] justify-between">
            <div className="flex flex-col ">
              <h1 className="text-[16px] font-semibold text-[#222222]">Value</h1>
              <span className="text-[16px] font-semibold text-[#222222]">5.0</span>

            </div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[30px] w-[30px] fill-current"><path d="M16.17 2a3 3 0 0 1 1.98.74l.14.14 11 11a3 3 0 0 1 .14 4.1l-.14.14L18.12 29.3a3 3 0 0 1-4.1.14l-.14-.14-11-11A3 3 0 0 1 2 16.37l-.01-.2V5a3 3 0 0 1 2.82-3h11.35zm0 2H5a1 1 0 0 0-1 .88v11.29a1 1 0 0 0 .2.61l.1.1 11 11a1 1 0 0 0 1.31.08l.1-.08L27.88 16.7a1 1 0 0 0 .08-1.32l-.08-.1-11-11a1 1 0 0 0-.58-.28L16.17 4zM9 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"></path></svg>

          </div>

        </div>
        <div className="pr-[16px] pl-[16px] flex justify-between">
          <div className="flex flex-col w-[40%]">
            <div className="flex gap-4">
              <div className="rounded-full h-[48px] w-[48px] bg-[#f2f2f2]"></div>
              <div className="flex flex-col pt-1">
                <span className="text-[14px] font-bold text-[#222222]">Sarmad</span>
                <span className="text-[14px] text-[#222222]">2 years on Airbnb</span>
              </div>
            </div>
            <div className="flex gap-4 mt-[20px] items-center">
              <div className="flex gap-0.5 justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
              </div>
              <span className="text-[14px] text-[#222222] font-bold justify-center items-center">1 week ago</span>
              <span className="text-[#6a6a6a]  text-[14px] justify-center items-center">Stayed a few nights</span>
            </div>
            <div className="leading-[24px] overflow-hidden truncate line-clamp-3 whitespace-pre-wrap break-words mt-[10px]">
              <span className="text-[14px] text-[#222222] whitespace-pre-wrap break-words">
                The place was extremely good, very neat and clean. I had so much comfort staying there. The host is such a nice person, very helpful and responsive. I stayed for 2 days and I had no issue during my stay. It was such a cozy place to stay and everything was on point. The fridge was stacked with stuff, both AC’s working 100%, all types of cutlery available in the kitchen. It didn’t felt like away from home. Much recommended 👍👍
              </span>

            </div>
            <button className="underline text-[16px] text-[#222222] text-start mt-[10px] cursor-pointer font-bold">
              Show more
            </button>

          </div>

          <div className="flex flex-col w-[40%]">
            <div className="flex gap-4">
              <div className="rounded-full h-[48px] w-[48px] ">
                <img className="object-contain h-full w-full rounded-full" src={kiran}></img>
              </div>
              <div className="flex flex-col pt-1">
                <span className="text-[14px] font-bold text-[#222222]">Kiran</span>
                <span className="text-[14px] text-[#222222]">United Kingdom</span>
              </div>
            </div>
            <div className="flex gap-4 mt-[20px] items-center">
              <div className="flex gap-0.5 justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
              </div>
              <span className="text-[14px] text-[#222222] font-bold justify-center items-center">3 weeks ago</span>
              <span className="text-[#6a6a6a]  text-[14px] justify-center items-center">Stayed a few nights</span>
            </div>
            <div className="leading-[24px] overflow-hidden truncate line-clamp-3 whitespace-pre-wrap break-words mt-[10px]">
              <span className="text-[14px] text-[#222222] whitespace-pre-wrap break-words">
                It was lovely staying at this place. It was clean and peaceful and as it's in lower ground floor it was very cool and didn't need to turn on the AC. The great part was despite being on the LG floor there was a window with view of the road outside so it never felt clamped. Close by to all good eatiries. Highly recommended.The place was extremely good, very neat and clean. I had so much comfort staying there. The host is such a nice person, very helpful and responsive. I stayed for 2 days and I had no issue during my stay. It was such a cozy place to stay and everything was on point. The fridge was stacked with stuff, both AC’s working 100%, all types of cutlery available in the kitchen. It didn’t felt like away from home. Much recommended 👍👍
              </span>

            </div>
            <button className="underline text-[16px] text-[#222222] text-start mt-[10px] cursor-pointer font-bold">
              Show more
            </button>

          </div>

        </div>

        <div className="pr-[16px] pl-[16px] flex justify-between mt-[50px]">
          <div className="flex flex-col w-[40%]">
            <div className="flex gap-4">
              <div className="rounded-full h-[48px] w-[48px]">
                <img className="w-full h-full object-contain" src={zulfiqar}></img>
              </div>
              <div className="flex flex-col pt-1">
                <span className="text-[14px] font-bold text-[#222222]">Zulfiqar Ali</span>
                <span className="text-[14px] text-[#222222]">Karachi, Pakistan</span>
              </div>
            </div>
            <div className="flex gap-4 mt-[20px] items-center">
              <div className="flex gap-0.5 justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
              </div>
              <span className="text-[14px] text-[#222222] font-bold justify-center items-center">3 weeks ago</span>
              <span className="text-[#6a6a6a]  text-[14px] justify-center items-center">Stayed a few nights</span>
            </div>
            <div className="leading-[24px] overflow-hidden truncate line-clamp-3 whitespace-pre-wrap break-words mt-[10px]">
              <span className="text-[14px] text-[#222222] whitespace-pre-wrap break-words">
                I enjoyed my stay here — the place was comfortable, generally clean, and the kitchen was thoughtfully stocked with tea, water, sugar, salt, and even a small packet of milk, which was a lovely touch. The location was excellent, with plenty of great food options nearby. Overall, a positive experience.
              </span>

            </div>
            <button className="underline text-[16px] text-[#222222] text-start mt-[10px] cursor-pointer font-bold">
              Show more
            </button>

          </div>

          <div className="flex flex-col w-[40%]">
            <div className="flex gap-4">
              <div className="rounded-full h-[48px] w-[48px] ">
                <img className="object-cover h-full w-full rounded-full" src={fahim}></img>
              </div>
              <div className="flex flex-col pt-1">
                <span className="text-[14px] font-bold text-[#222222]">Fahim</span>
                <span className="text-[14px] text-[#222222]">Lahore, Pakistan</span>
              </div>
            </div>
            <div className="flex gap-4 mt-[20px] items-center">
              <div className="flex gap-0.5 justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
              </div>
              <span className="text-[14px] text-[#222222] font-bold justify-center items-center">1 weeks ago</span>
              <span className="text-[#6a6a6a]  text-[14px] justify-center items-center">Stayed a few nights</span>
            </div>
            <div className="leading-[24px] overflow-hidden truncate line-clamp-3 whitespace-pre-wrap break-words mt-[10px]">
              <span className="text-[14px] text-[#222222] whitespace-pre-wrap break-words">
                This is my first time here and I liked the accommodation. The apartment is exactly as described and showed in the profile. Location is convenient as it is just across the markaz. Convenience stores, pharmacy, ATM, restaurants and a shopping mall, all at walking distance. The area is bit busy though and the traffic on the road is moderate to slightly heavy. Parking was somewhat difficult when we arrived there, but Mamoon helped us get our car parked safely. Mamoon is a great soul and very helpful and responsive. We felt being at home!
              </span>

            </div>
            <button className="underline text-[16px] text-[#222222] text-start mt-[10px] cursor-pointer font-bold">
              Show more
            </button>

          </div>

        </div>


        <div className="pr-[16px] pl-[16px] flex justify-between mt-[50px]">
          <div className="flex flex-col w-[40%]">
            <div className="flex gap-4">
              <div className="rounded-full h-[48px] w-[48px] bg-[#f2f2f2]">
                <img src={abd} className="h-full w-full object-contain rounded-full">
                </img>
              </div>
              <div className="flex flex-col pt-1">
                <span className="text-[14px] font-bold text-[#222222]">Muhammad Ibrahim</span>
                <span className="text-[14px] text-[#222222]">London, United Kingdom</span>
              </div>
            </div>
            <div className="flex gap-4 mt-[20px] items-center">
              <div className="flex gap-0.5 justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
              </div>
              <span className="text-[14px] text-[#222222] font-bold justify-center items-center">1 week ago</span>
              <span className="text-[#6a6a6a]  text-[14px] justify-center items-center">Stayed one night</span>
            </div>
            <div className="leading-[24px] overflow-hidden truncate line-clamp-3 whitespace-pre-wrap break-words mt-[10px]">
              <span className="text-[14px] text-[#222222] whitespace-pre-wrap break-words">
                Mamoon was an amazing host. He was super welcoming, responsive, and went above and beyond to make our stay comfortable. The place was spotless, exactly as described, and in a perfect location. 
              </span>

            </div>
            <button className="underline text-[16px] text-[#222222] text-start mt-[10px] cursor-pointer font-bold">
              Show more
            </button>

          </div>

          <div className="flex flex-col w-[40%]">
            <div className="flex gap-4">
              <div className="rounded-full h-[48px] w-[48px] ">
                <img className="object-cover h-full w-full rounded-full" src={bd}></img>
              </div>
              <div className="flex flex-col pt-1">
                <span className="text-[14px] font-bold text-[#222222]">Abdullah</span>
                <span className="text-[14px] text-[#222222]">7 years on Airbnb</span>
              </div>
            </div>
            <div className="flex gap-4 mt-[20px] items-center">
              <div className="flex gap-0.5 justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
              </div>
              <span className="text-[14px] text-[#222222] font-bold justify-center items-center">3 weeks ago</span>
              <span className="text-[#6a6a6a]  text-[14px] justify-center items-center">Stayed one night</span>
            </div>
            <div className="leading-[24px] overflow-hidden truncate line-clamp-3 whitespace-pre-wrap break-words mt-[10px]">
              <span className="text-[14px] text-[#222222] whitespace-pre-wrap break-words">
                it was an amazing and comfortable stay at the place, and the host was super responsive. we got everything we needed and the kitchen was fully stocked as well! the host helped out with everything and made sure our stay was a lovely one.
              </span>

            </div>
            <button className="underline text-[16px] text-[#222222] text-start mt-[10px] cursor-pointer font-bold">
              Show more
            </button>

          </div>


          

        </div>

        <div className="flex gap-10 items-center text-center">
        <button className="bg-[#F2F2F2] pl-[24px] pr-[24px] pt-[14px] pb-[14px] mt-[60px] rounded-lg w-fit cursor-pointer">
          <span className="text-[#222222] text-[16px] font-bold">Show all 23 reviews</span>

        </button>

        <span className="justify-center items-center underline text-[12px] text-[#6a6a6a] font-bold text-center mt-[60px] cursor-pointer">
          Learn how reviews work
        </span>
        </div>

        

      </div>
      <div className="pt-[40px] pb-[40px] border-b border-[#DDDDDD]">
        <div className="flex flex-col gap-5">
          <h1 className="text-[20px] text-[#222222] font-bold">
            Where you'll be
          </h1>
          <span className="text-[16px] text-[#222222]">
            Islamabad, Islamabad Capital, Territory, Pakistan

          </span>

        </div>


      </div>
      <div className="pt-[40px] pb-[40px] border-b border-[#DDDDDD]">
        <div className="mb-[24px]">
          <h1 className="text-[20px] text-[#222222] font-bold">
            Meet your host
          </h1>
        </div>
        <div className="flex">
          <div className="flex flex-col w-[35%]">
            <div className=" bg-[#ffff]  shadow-[0_4px_10px_rgba(0,0,0,0.15),0_-2px_6px_rgba(0,0,0,0.05)] rounded-[25px]">
              <div className="flex pt-[32px] pb-[32px] pl-[24px] pr-[24px] gap-10">
                <div className="flex flex-col justify-center items-center">
                  <div className="h-[104px] w-[104px] rounded-full justify-center items-center">
                    <div className="h-full w-full rounded-full flex justify-center">
                      <img className="h-full w-full rounded-full" src={mamoon}></img>
                      <span className="ml-[-30px] relative mt-[70px] rounded-full bg-pink-700 justify-center p-2 items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-label="Identity verified" role="img" focusable="false" className="block h-[16px] w-[16px] fill-white"><path d="m16 .8.56.37C20.4 3.73 24.2 5 28 5h1v12.5C29 25.57 23.21 31 16 31S3 25.57 3 17.5V5h1c3.8 0 7.6-1.27 11.45-3.83L16 .8zm7 9.08-9.5 9.5-4.5-4.5L6.88 17l6.62 6.62L25.12 12 23 9.88z"></path></svg>
                      </span>
                    </div>


                  </div>
                  <div className="flex flex-col justify-center items-center">
                    <h1 className="text-[22px] font-bold text-[#222222]">
                      Muhammad Mamoon
                    </h1>
                    <span className="text-[16px] font-medium text-[#6a6a6a] justify-center">Host</span>
                  </div>

                </div>
                <div className="flex flex-col">
                  <div className="flex flex-col pt-[20px] pb-[10px] pr-[60px] border-b border-[#DDDDDD]">
                    <h1 className="text-[22px] text-[#222222] font-bold">23</h1>
                    <span className="text-xs text-[#222222] font-medium">Reviews</span>

                  </div>
                  <div className="flex flex-col pt-[20px] pb-[10px] pr-[60px] ">
                    <div className="flex justify-center items-center gap-1">
                      <h1 className="text-[22px] font-bold text-[#222222]">5.0</h1>
                      <span className="justify-center items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[0.5625rem] w-[0.5625rem] fill-black"><path fill-rule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path></svg>
                      </span>


                    </div>
                    <span className="text-xs text-[#222222] font-medium">Rating</span>
                  </div>
                </div>

              </div>

            </div>
            <div className="flex gap-3 mt-10">
              <span className="justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="M16 0c5.9 0 11 5.28 11 11 0 4.85-3.23 9.27-9.55 13.28l2.2 2.92a1.13 1.13 0 0 1-.9 1.8H17v3h-2v-3h-1.75a1.13 1.13 0 0 1-.9-1.8l2.14-2.86C8.2 20.92 5 16.46 5 11A11 11 0 0 1 16 0zm0 25.67L15 27h2zM16 2a9 9 0 0 0-9 9c0 4.6 2.72 8.43 8.3 11.5l.38.21.28.14.3-.19c5.62-3.53 8.48-7.24 8.72-11.12l.02-.27V11c0-4.64-4.21-9-9-9z"></path></svg>
              </span>
              <span className="text-[16px] text-[#222222]">Born in the 00s</span>

            </div>
            <div className="flex gap-3 mt-3">
              <span className="justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-current"><path d="M20 2a2 2 0 0 1 2 1.85V6h6a3 3 0 0 1 3 2.82V27a3 3 0 0 1-2.82 3H4a3 3 0 0 1-3-2.82V9a3 3 0 0 1 2.82-3H10V4a2 2 0 0 1 1.85-2H12zm8 6H4a1 1 0 0 0-1 .88V12a3 3 0 0 0 2.82 3H13v2H6a4.98 4.98 0 0 1-3-1v11a1 1 0 0 0 .88 1H28a1 1 0 0 0 1-.88V16c-.78.59-1.74.95-2.78 1h-7.17v-2H26a3 3 0 0 0 3-2.82V9a1 1 0 0 0-.88-1zm-10 4a1 1 0 0 1 1 .88V19a1 1 0 0 1-.88 1H14a1 1 0 0 1-1-.88V13a1 1 0 0 1 .88-1H14zm-1 2h-2v4h2zm3-10h-8v2h8z"></path></svg>
              </span>
              <span className="text-[16px] text-[#222222]">My work: Business Analyst</span>

            </div>

            <div className="mt-10 border-box ">
              <span className="border-box leading-[20px] break-words whitespace-pre-wrap text-[16px] text-[#222222]">
              Hello and Welcome! 

              I’m Mamoon Khan, your host at Aurora Retreat - where comfort meets elegance. Whether you’re here for a short getaway or an extended visit, I’m committed to making your stay seamless, relaxing and memorable. From warm welcomes to the little comfort that matters the most, I’m here to ensure you feel right at home.
              </span>
            </div>

          </div> 
          <div className="ml-15 flex flex-col w-[50%]">
            <div className="flex flex-col pb-10 border-b border-[#DDDDDD]">
            <div>
              <h1 className="text-[20px] font-semibold text-[#222222]">Host details</h1>
            </div>

            <div className="flex flex-col mt-5">
              <span className="text-[16px] text-[#222222]">Response rate:100%</span>
              <span className="text-[16px] text-[#222222]">Responds within an hour</span>
            </div>

            <div className="mt-6">
              <button className="bg-[#F2F2F2] pl-[24px] pr-[24px] pt-[14px] pb-[14px] rounded-lg w-fit cursor-pointer">
                <span className="text-[#222222] text-[16px] font-medium">Message host</span>

              </button>

            </div>
            </div>
            <div className="pt-[24px] flex gap-2 justify-center items-center">
              <div className="h-[24px] w-[24px]">
                <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" className="block h-[24px] w-[24px] fill-[rgb(227, 28, 95)] stroke-current"><g><g stroke="none"><path d="m25 5 .5846837.00517475c4.2905015.07574932 8.8374917.98334075 13.644943 2.73687823l.7703733.28794702v27.3705076l-.0084766.1301365c-.0392237.2994207-.2122236.5656263-.4699074.7230756l-.1154775.0605995-11.4234694 5.0774159c.0623636-.7458456-.0433445-1.4943022-.3209346-2.2783707-.2495178-.7044496-.7667703-1.7805075-1.0418654-2.3950548-1.9094732-4.1561789-3.9589781-8.3688465-6.0912876-12.5211487l-.3317555-.6369277c-.4686141-.9115826-.8248653-1.6297768-1.3147672-2.2052384-.743401-.8737317-1.7668654-1.3549948-2.8821508-1.3549948-1.1154695 0-2.1391179.4816323-2.8828868 1.3557332-.6050254.7114646-1.0306408 1.6819288-1.6457867 2.8412431-.4956822.9653459-.9868615 1.9338929-1.47282629 2.9041739l.00159179-19.0721502.769087-.28647781c4.798406-1.75037189 9.3373349-2.65799308 13.6207364-2.73688762z" fill-opacity=".2"></path><path d="m25 1c5.5985197 0 11.5175072 1.27473768 17.7548231 3.81642897.7027419.28641855 1.1783863.94329535 1.2386823 1.69066764l.0064946.16143432v28.73197667c0 1.8999458-1.0758761 3.6285379-2.7638433 4.4721215l-.2054644.0969363-15.0427818 6.6856808c-.4614217.2050763-1.8621146.3276624-2.7955525.3430957l-.192358.0016581.0009065-1.0005013c.6483674-.0069073 1.2843321-.1330366 1.8784107-.3747752.8327784-.3388673 1.5457548-.8939986 2.0790671-1.5885618l13.2600311-5.8942194c1.023196-.4547538 1.7028179-1.4383245 1.7751735-2.5449525l.0064111-.1964822v-28.73197667l-.6916987-.27704554c-5.7517231-2.26330416-11.1871718-3.39148539-16.3083013-3.39148539-5.1211255 0-10.5565697 1.12817946-16.3082877 3.39148006l-.6917123.27707479-.00030284 24.49382405c-.68067737 1.4079172-1.34834149 2.8151846-2.00083161 4.2173468l.00113445-28.71117085c0-.81311953.4922453-1.5453083 1.24525131-1.85215622 6.23725069-2.54166294 12.15623339-3.81639863 17.75474869-3.81639863z"></path></g><path d="m15.999908 41.6930234.6867258-.8851772c1.5957359-2.0328613 2.5919668-3.8873951 2.9612752-5.511912.2804314-1.2318637.2318527-2.5167089-.4804505-3.5591688-.6801015-.9952012-1.8642067-1.5894421-3.1673665-1.5894421-1.3033438 0-2.487633.5940563-3.1675505 1.5890729-.7099111 1.039137-.761802 2.3201055-.4810025 3.5580612.3689403 1.6247015 1.3653552 3.4796045 2.9616432 5.5133888l.6867258.8851772.6447715.7192179c1.1495113 1.2599236 2.1735278 2.122579 3.2227536 2.7149739.8151649.4602182 1.6400823.7413704 2.4521191.8358878.8812245.1033783 1.7585848-.0123685 2.559765-.3383795 1.6422905-.6682672 2.8186673-2.1775911 3.0700251-3.9387151.1205267-.8438258.0264975-1.6854363-.2876078-2.572644-.2495178-.7044496-.7667703-1.7805075-1.0418654-2.3950548-1.9094732-4.1561789-3.9589781-8.3688465-6.0912876-12.5211487-.6486357-1.2222643-1.0477537-2.1388241-1.6465227-2.8421661-.743401-.8737317-1.7668654-1.3549948-2.8821508-1.3549948-1.1154695 0-2.1391179.4816323-2.8828868 1.3557332-.6050254.7114646-1.0306408 1.6819288-1.6457867 2.8412431-2.1326775 4.1534098-4.1819984 8.3660775-6.09128759 12.5211487-.28227155.6306079-.79308369 1.6933742-1.04168139 2.3948702-.3141053.8872077-.40813448 1.7288182-.28760784 2.5731978.25117384 1.7609394 1.42736664 3.2700787 3.06965711 3.9385305.81939715.3333951 1.69418134.4397272 2.55958102.3385641.81295679-.0948866 1.63805829-.3760388 2.45248709-.8360724 1.0492258-.5922103 2.0732422-1.4550503 3.2227536-2.7149739z" fill="none" stroke-width="2"></path></g></svg>

              </div>
              <span className="text-[13px] justify-center items-center">
                To help protect your payment, always use Airbnb to send money and communicate with hosts.
              </span>
            </div>

          </div>
        </div>

      </div>
      <div className="mt-[24px] mb-[24px]">
        <div>
          <h1 className="text-[20px] font-bold ">Things to know</h1>
        </div>

        <div className="flex justify-between mt-5">
          <div className="flex flex-col gap-5">
            <h1 className="text-[16px] font-semibold">House Rules</h1>
            <h1 className="text-[16px] ">Check in after 3:00PM</h1>
            <h1 className="text-[16px] ">Checkout before 12:00PM</h1>
            <h1 className="text-[16px] ">4 guests maximum</h1>

            <button className="underline cursor-pointer text-[16px] justify-start text-start">Show more</button>



          </div>

          <div className="flex flex-col gap-5">
            <h1 className="text-[16px] font-semibold">Safety & Property</h1>
            <h1 className="text-[16px] ">Carbon monoxide alarm not reported</h1>
            <h1 className="text-[16px] ">Smoke alarm not reported</h1>
            <h1 className="text-[16px] ">Exterior security cameras on property</h1>

            <button className="underline cursor-pointer text-[16px] justify-start text-start">Show more</button>



          </div>

          <div className="flex flex-col gap-5">
            <h1 className="text-[16px] font-semibold">Cancellation Policy</h1>
            <h1 className="text-[16px] ">Free cancellation before Aug 31. Cancel before <br></br> check-in on Sep 5 for a partial refund.</h1>
            <h1 className="text-[16px] ">Review this Host's full policy for details.</h1>

            <button className="underline cursor-pointer text-[16px] justify-start text-start">Show more</button>



          </div>

        </div>


      </div>
    </>
  );
}

export default DetailMain;
