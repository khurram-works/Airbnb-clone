import React from "react";
import one from "./propertydetail/2.avif"
import kit from "./propertydetail/kitchen.avif"
import bed from "./propertydetail/bedroom.avif"
import bath from "./propertydetail/bathroom.avif"
import four from "./propertydetail/4.avif"
import three from "./propertydetail/3.avif"
import five from './propertydetail/5.avif'
import six from './propertydetail/66.avif'
import seven from './propertydetail/77.avif'
import eight from './propertydetail/88.avif'
import kit1 from "./propertydetail/kitchen1.avif"
import kit2 from "./propertydetail/kitchen2.avif"
import kit3 from "./propertydetail/kitchen3.avif"
import kit4 from "./propertydetail/kitchen4.avif"
import kit5 from "./propertydetail/kitchen5.avif"

import bed1 from "./propertydetail/bed1.avif"
import bed2 from "./propertydetail/bed2.avif"
import bed3 from "./propertydetail/bed3.avif"
import bed4 from "./propertydetail/bed4.avif"
import bed5 from "./propertydetail/bed5.avif"
import bed6 from "./propertydetail/bed6.avif"
import bed7 from "./propertydetail/bed7.avif"
import bed8 from "./propertydetail/bed8.avif"
import bed9 from "./propertydetail/bed9.avif"
import bed10 from "./propertydetail/bed10.avif"
import bed11 from "./propertydetail/bed11.avif"
import bed12 from "./propertydetail/bed12.avif"
import bed13 from "./propertydetail/bed13.avif"

import bath1 from "./propertydetail/bath1.avif"
import bath2 from "./propertydetail/bath2.avif"
import bath3 from "./propertydetail/bath3.avif"
import bath4 from "./propertydetail/bath4.avif"
import bath5 from "./propertydetail/bath5.avif"











function PhotoTour(){

    return(
        <>
        <div className="text-[22px] font-bold justify-start flex mt-3">Photo tour</div>
        <div className="flex gap-4 mt-10">
            <div className="flex flex-col gap-2">
                <div className="w-[200px] h-[140px] shadow-md">
                    <img className="h-full w-full object-cover shadow-md" src={one}/>
                </div>
                <div className="justify-start flex">
                    <span>Living room</span>
                </div>

            </div>

            <div className="flex flex-col gap-2">
                <div className="w-[200px] h-[140px] shadow-md">
                    <img className="h-full w-full object-cover shadow-md" src={kit}/>
                </div>
                <div className="justify-start flex">
                    <span>Full Kitchen</span>
                </div>

            </div>

            <div className="flex flex-col gap-2">
                <div className="w-[200px] h-[140px] shadow-md">
                    <img className="h-full w-full object-cover shadow-md" src={bed}/>
                </div>
                <div className="justify-start flex">
                    <span>Bedroom</span>
                </div>

            </div>

            <div className="flex flex-col gap-2">
                <div className="w-[200px] h-[140px] shadow-md">
                    <img className="h-full w-full object-cover shadow-md" src={bath}/>
                </div>
                <div className="justify-start flex">
                    <span>Bathroom</span>
                </div>

            </div>

        </div>

        <div className="flex mt-10 w-full">
            <div className="w-[40%] justify-start ">
                <span className="text-[22px] font-bold text-start">Living Room</span>

            </div> 
            <div className="w-[60%] flex flex-col gap-2">
                <div className="flex w-full gap-2">
                    <div className="w-[70%] shadow-lg">
                        <img src={one} className="w-full h-full object-cover shadow-lg" alt="" />
                    </div>
                    <div className="w-[35%] h-full flex flex-col gap-2">
                        <img className="object-cover h-[50%] w-full shadow-lg" src={four}></img>
                        <img className="object-cover h-[50%] w-full shadow-lg" src={three}></img>

                    </div>
                </div>
                <div className="w-full gap-2 flex">
                    <div className="flex flex-col gap-2 w-[50%] h-[850px]">
                        <div className="w-full h-[50%] shadow-lg">
                            <img className="object-cover h-full w-full" src={five}/>
                            


                        </div>

                        <div className="w-full h-[50%] shadow-lg">
                            <img className="object-cover h-full w-full" src={seven}/>
                            

                        </div>
                    </div>

                    <div className="flex flex-col gap-2 w-[50%] h-[850px]">
                        <div className="w-full h-[49.2%] shadow-lg">
                            <img className="object-cover h-full w-full" src={six}/>
                            


                        </div>

                        <div className="w-full h-[49.8%] shadow-lg">
                            <img className="object-cover h-full w-full" src={eight}/>
                            

                        </div>
                    </div>
                </div>

            </div>
        </div>

        <div className="flex mt-10 w-full">
            <div className="w-[40%] justify-start ">
                <span className="text-[22px] font-bold text-start">Full Kitchen</span>

            </div> 
            <div className="w-[60%] flex flex-col gap-2">
                
                <div className="w-full gap-2 flex">
                    <div className="flex flex-col gap-2 w-[50%] h-[850px]">
                        <div className="w-full h-[50%] shadow-lg">
                            <img className="object-cover h-full w-full" src={kit1}/>
                            


                        </div>

                        <div className="w-full h-[50%] shadow-lg">
                            <img className="object-cover h-full w-full" src={kit4}/>
                            

                        </div>
                    </div>

                    <div className="flex flex-col gap-4 w-[50%] h-[850px]">
                        <div className="w-full h-[49%] flex flex-col gap-2">
                            <img className="object-cover h-[50%] w-[full]" src={kit2}/>
                            <img className="object-cover h-[50%] w-[full]" src={kit3}/>

                            


                        </div>

                        <div className="w-full h-[50%] shadow-lg">
                            <img className="object-cover h-full w-full" src={kit5}/>
                            

                        </div>
                    </div>
                </div>

            </div>
        </div>



        <div className="flex mt-10 w-full">
            <div className="w-[40%] justify-start ">
                <span className="text-[22px] font-bold text-start">Bedroom</span>

            </div> 
            <div className="w-[60%] flex flex-col gap-2">

                <div className="w-full h-[450px] shadow-lg">
                    <img className="h-full w-full object-cover shadow-lg" src={bed1}></img>
                </div>
                
                <div className="w-full gap-2 flex">
                    <div className="flex flex-col gap-2 w-[50%] h-[450px]">
                        <div className="w-full h-full shadow-lg">
                            <img className="object-cover h-full w-full" src={bed2}/>
                            


                        </div>

                        
                    </div>

                    <div className="flex flex-col gap-4 w-[50%] h-[450px]">
                        

                        <div className="w-full h-full shadow-lg">
                            <img className="object-cover h-full w-full" src={bed3}/>
                            

                        </div>
                    </div>
                </div>

                <div className="w-full h-[450px] shadow-lg">
                    <img className="h-full w-full object-cover shadow-lg" src={bed4}></img>
                </div>
                
                <div className="w-full gap-2 flex">
                    <div className="flex flex-col gap-2 w-[50%] h-[450px]">
                        <div className="w-full h-full shadow-lg">
                            <img className="object-cover h-full w-full" src={bed5}/>
                            


                        </div>

                        
                    </div>

                    <div className="flex flex-col gap-4 w-[50%] h-[450px]">
                        

                        <div className="w-full h-full shadow-lg">
                            <img className="object-cover h-full w-full" src={bed6}/>
                            

                        </div>
                    </div>
                </div>

                <div className="w-full h-[450px] shadow-lg">
                    <img className="h-full w-full object-cover shadow-lg" src={bed7}></img>
                </div>
                
                <div className="w-full gap-2 flex">
                    <div className="flex flex-col gap-2 w-[50%] h-[450px]">
                        <div className="w-full h-full shadow-lg">
                            <img className="object-cover h-full w-full" src={bed8}/>
                            


                        </div>

                        
                    </div>

                    <div className="flex flex-col gap-4 w-[50%] h-[450px]">
                        

                        <div className="w-full h-full shadow-lg">
                            <img className="object-cover h-full w-full" src={bed9}/>
                            

                        </div>
                    </div>
                </div>

                <div className="w-full h-[450px] shadow-lg">
                    <img className="h-full w-full object-cover shadow-lg" src={bed10}></img>
                </div>
                
                <div className="w-full gap-2 flex">
                    <div className="flex flex-col gap-2 w-[50%] h-[450px]">
                        <div className="w-full h-full shadow-lg">
                            <img className="object-cover h-full w-full" src={bed11}/>
                            


                        </div>

                        
                    </div>

                    <div className="flex flex-col gap-4 w-[50%] h-[450px]">
                        

                        <div className="w-full h-full shadow-lg">
                            <img className="object-cover h-full w-full" src={bed12}/>
                            

                        </div>
                    </div>
                </div>

                <div className="w-full h-[450px] shadow-lg">
                    <img className="h-full w-full object-cover shadow-lg" src={bed13}></img>
                </div>

            </div>

           

        </div>

        <div className="flex mt-10 w-full">
            <div className="w-[40%] justify-start ">
                <span className="text-[22px] font-bold text-start">Full Bathroom</span>

            </div> 
            <div className="w-[60%] flex flex-col gap-2">

                <div className="w-full h-[450px] shadow-lg">
                    <img className="h-full w-full object-cover shadow-lg" src={bath1}></img>
                </div>
                
                <div className="w-full gap-2 flex">
                    <div className="flex flex-col gap-2 w-[50%] h-[450px]">
                        <div className="w-full h-full shadow-lg">
                            <img className="object-cover h-full w-full" src={bath2}/>
                            


                        </div>

                        
                    </div>

                    <div className="flex flex-col gap-4 w-[50%] h-[450px]">
                        

                        <div className="w-full h-full shadow-lg">
                            <img className="object-cover h-full w-full" src={bath3}/>
                            

                        </div>
                    </div>
                </div>

                <div className="w-full flex gap-2">
                    <div className="w-[60%] h-[400px]">
                        <img className="object-cover h-full w-full" src={bath4}/>
                    </div>

                    <div className="w-[40%] h-[400px]">
                        <img className="object-cover h-full w-full" src={bath5}/>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export default PhotoTour;