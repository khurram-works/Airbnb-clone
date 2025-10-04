import { useNavigate } from "react-router-dom";
import React from "react";
import Slider from "react-slick";
import Card from "./Components/card";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


function Container({ data, name }) {
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 7,
    slidesToScroll: 1,
    initialSlide: 0,
    arrows: false,
    
  };

  const sliderRef = React.useRef(null);

  const goToNext = () => {
    sliderRef.current.slickNext();
  };

  const goToPrev = () => {
    sliderRef.current.slickPrev();
  };

  const navigate = useNavigate();
  const handleclick =(id)=>{
    navigate(`/${id}`);
  };

  return (
    <div className="flex flex-col justify-center items-center w-full mt-2 mb-2">
      <div className="flex justify-between items-center w-full">
        <div className="flex justify-start">
          <h1 className="text-lg font-medium">{name}</h1>
          <div className="flex items-center justify-center ml-0.5 mt-0.5">
            <span className="h-[12px] w-[12px]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block fill-none height-12px width-12px stroke-current stroke-[5.33333] overflow-visible">
                <path fill="none" d="m12 4 11.3 11.3a1 1 0 0 1 0 1.4L12 28"></path>
              </svg>
            </span>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button 
            onClick={goToPrev}
            className="rounded-full flex items-center justify-center p-2 border-1 border-[rgb(193, 193, 193)] bg-[rgba(193,193,193)] text-black cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block fill-none h-[12px] w-[12px] stroke-current stroke-[4] overflow-visible transform rotate-180">
              <path fill="none" d="m12 4 11.3 11.3a1 1 0 0 1 0 1.4L12 28"></path>
            </svg>
          </button>
          <button 
            onClick={goToNext}
            className="rounded-full flex items-center justify-center p-2 border-1 border-[rgb(193, 193, 193)] bg-[rgba(193,193,193)] text-black cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="block fill-none h-[12px] w-[12px] stroke-current stroke-[4] overflow-visible">
              <path fill="none" d="m12 4 11.3 11.3a1 1 0 0 1 0 1.4L12 28"></path>
            </svg>
          </button>
        </div>
      </div>
      
      <div className="mt-4 w-full">
        <Slider ref={sliderRef} {...settings}>
          {data.map((item) => (
            
            <div key={item.id} onClick={()=>handleclick(item.id)} className="px-1 cursor-pointer"> {/* Add padding between slides */}
              <Card 
                url={item.url} 
                apartment={item.apartment} 
                price={item.price} 
                rating={item.rating}
        
              />
            </div>
            
          ))}
        </Slider>
      </div>
    </div>
  );
}

export default Container;
