import React from "react";
import one from "./propertydetail/1.avif";
import { useState } from "react";
import Modal from "./modal";
import Payment from "./payment";
import { useEffect } from "react";

function Reserve() {
  const [isModalOpen, setModalOpen] = useState(false);

  const handleContinue = () => {
    setModalOpen(true);
  };

  const [payment, setpayment] = useState("signin");

  const [sticky, setsticky] = useState(false);

  useEffect(() => {
    if (payment === "payment") {
      setsticky(true);
    } else {
      setsticky(false);
    }
  }, [payment]);

  return (
    <>
      <div className="pt-6 pb-6 pl-5 border-b border-[#DDDDDD]">
        <div className="justify-center items-center text-[#FF385C]">
          <svg
            width="102"
            height="32"
            viewBox="0 0 3490 1080"
            className="block"
          >
            <path
              d="M1494.71 456.953C1458.28 412.178 1408.46 389.892 1349.68 389.892C1233.51 389.892 1146.18 481.906 1146.18 605.892C1146.18 729.877 1233.51 821.892 1349.68 821.892C1408.46 821.892 1458.28 799.605 1494.71 754.83L1500.95 810.195H1589.84V401.588H1500.95L1494.71 456.953ZM1369.18 736.895C1295.33 736.895 1242.08 683.41 1242.08 605.892C1242.08 528.373 1295.33 474.888 1369.18 474.888C1443.02 474.888 1495.49 529.153 1495.49 605.892C1495.49 682.63 1443.8 736.895 1369.18 736.895ZM1656.11 810.195H1750.46V401.588H1656.11V810.195ZM948.912 666.715C875.618 506.859 795.308 344.664 713.438 184.809C698.623 155.177 670.554 98.2527 645.603 67.8412C609.736 24.1733 556.715 0.779785 502.915 0.779785C449.115 0.779785 396.094 24.1733 360.227 67.8412C335.277 98.2527 307.207 155.177 292.392 184.809C210.522 344.664 130.212 506.859 56.9187 666.715C47.5621 687.769 24.9504 737.675 16.3736 760.289C6.2373 787.581 0.779297 817.213 0.779297 846.845C0.779297 975.509 101.362 1079.22 235.473 1079.22C346.193 1079.22 434.3 1008.26 502.915 934.18C571.53 1008.26 659.638 1079.22 770.357 1079.22C904.468 1079.22 1005.83 975.509 1005.83 846.845C1005.83 817.213 999.593 787.581 989.457 760.289C980.88 737.675 958.268 687.769 948.912 666.715ZM502.915 810.195C447.555 738.455 396.094 649.56 396.094 577.819C396.094 506.079 446.776 470.209 502.915 470.209C559.055 470.209 610.516 508.419 610.516 577.819C610.516 647.22 558.275 738.455 502.915 810.195ZM770.357 998.902C688.362 998.902 618.032 941.557 555.741 872.656C619.966 792.541 690.826 679.121 690.826 577.819C690.826 458.513 598.04 389.892 502.915 389.892C407.79 389.892 315.784 458.513 315.784 577.819C315.784 679.098 386.145 792.478 450.144 872.593C387.845 941.526 317.491 998.902 235.473 998.902C146.586 998.902 81.0898 931.061 81.0898 846.845C81.0898 826.57 84.2087 807.856 91.2261 788.361C98.2436 770.426 120.855 720.52 130.212 701.025C203.505 541.17 282.256 380.534 364.126 220.679C378.941 191.047 403.891 141.921 422.605 119.307C442.877 94.3538 470.947 81.0975 502.915 81.0975C534.883 81.0975 562.953 94.3538 583.226 119.307C601.939 141.921 626.89 191.047 641.704 220.679C723.574 380.534 802.325 541.17 875.618 701.025C884.975 720.52 907.587 770.426 914.604 788.361C921.622 807.856 925.52 826.57 925.52 846.845C925.52 931.061 859.244 998.902 770.357 998.902ZM3285.71 389.892C3226.91 389.892 3175.97 413.098 3139.91 456.953V226.917H3045.56V810.195H3134.45L3140.69 754.83C3177.12 799.605 3226.94 821.892 3285.71 821.892C3401.89 821.892 3489.22 729.877 3489.22 605.892C3489.22 481.906 3401.89 389.892 3285.71 389.892ZM3266.22 736.895C3191.6 736.895 3139.91 682.63 3139.91 605.892C3139.91 529.153 3191.6 474.888 3266.22 474.888C3340.85 474.888 3393.32 528.373 3393.32 605.892C3393.32 683.41 3340.07 736.895 3266.22 736.895ZM2827.24 389.892C2766.15 389.892 2723.56 418.182 2699.37 456.953L2693.13 401.588H2604.24V810.195H2698.59V573.921C2698.59 516.217 2741.47 474.888 2800.73 474.888C2856.87 474.888 2888.84 513.097 2888.84 578.599V810.195H2983.19V566.903C2983.19 457.733 2923.15 389.892 2827.24 389.892ZM1911.86 460.072L1905.62 401.588H1816.73V810.195H1911.08V604.332C1911.08 532.592 1954.74 486.585 2027.26 486.585C2042.85 486.585 2058.44 488.144 2070.92 492.043V401.588C2059.22 396.91 2044.41 395.35 2028.04 395.35C1978.58 395.35 1936.66 421.177 1911.86 460.072ZM2353.96 389.892C2295.15 389.892 2244.21 413.098 2208.15 456.953V226.917H2113.8V810.195H2202.69L2208.93 754.83C2245.36 799.605 2295.18 821.892 2353.96 821.892C2470.13 821.892 2557.46 729.877 2557.46 605.892C2557.46 481.906 2470.13 389.892 2353.96 389.892ZM2334.46 736.895C2259.84 736.895 2208.15 682.63 2208.15 605.892C2208.15 529.153 2259.84 474.888 2334.46 474.888C2409.09 474.888 2461.56 528.373 2461.56 605.892C2461.56 683.41 2408.31 736.895 2334.46 736.895ZM1703.28 226.917C1669.48 226.917 1642.08 254.326 1642.08 288.13C1642.08 321.934 1669.48 349.343 1703.28 349.343C1737.09 349.343 1764.49 321.934 1764.49 288.13C1764.49 254.326 1737.09 226.917 1703.28 226.917Z"
              fill="currentcolor"
            ></path>
          </svg>
        </div>
      </div>
      <div className="mt-5 pr-50 pl-50 ">
        <div className="flex gap-10 items-center">
          <div className="bg-[#f2f2f2] p-3 rounded-full">
            <span className="text-[#222222] font-bold cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                aria-hidden="true"
                role="presentation"
                focusable="false"
                className="block fill-black h-[16px] w-[16px] stroke-current stroke-[4px] overflow-visible"
              >
                <g fill="none">
                  <path d="M4 16h26M15 28 3.7 16.7a1 1 0 0 1 0-1.4L15 4"></path>
                </g>
              </svg>
            </span>
          </div>
          <h1 className="text-[#222222] text-3xl font-bold">Confirm and pay</h1>
        </div>
        <div className="w-full flex justify-between">
          {payment === "signin" && (
            <>
              <div className=" mt-5 pl-20 flex flex-col gap-8">
                <div className="shadow-[0_4px_10px_rgba(0,0,0,0.15),0_-2px_6px_rgba(0,0,0,0.05)] bg-[#fff] border-[#DDDDDD] pl-5 pr-5 pt-5 pb-5 rounded-[25px] w-130">
                  <div className="flex gap-20 items-center justify-between w-full">
                    <div className="justify-start flex ">
                      <h1 className="text-[19px] text-[#222222] font-bold">
                        1. Log in or sign up
                      </h1>
                    </div>
                    <button
                      onClick={handleContinue}
                      className="p-3 pr-5 pl-5 bg-[#FF385C] text-white text-[16px] font-bold rounded-lg cursor-pointer"
                    >
                      Continue
                    </button>
                    {isModalOpen && (
                      <Modal
                        setpayment={setpayment}
                        onClose={() => setModalOpen(false)}
                      />
                    )}
                  </div>
                </div>

                <div className=" bg-[#fff] border-[#DDDDDD] border-1 pl-5 pr-38 pt-6 pb-6 rounded-[25px] w-130">
                  <div className="flex gap-20 items-center">
                    <div className="justify-start flex ">
                      <h1 className="text-[18px] text-[#222222] font-bold">
                        2. Add a payment method
                      </h1>
                    </div>
                  </div>
                </div>

                <div className=" bg-[#fff] border-[#DDDDDD] border-1 pl-5 pr-36 pt-6 pb-6 rounded-[25px] w-130">
                  <div className="flex gap-20 items-center">
                    <div className="justify-start flex ">
                      <h1 className="text-[18px] text-[#222222] font-bold">
                        3. Review your reservation
                      </h1>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {payment === "payment" && <Payment />}

          <div className="w-auto">
          <div className={`flex flex-col ${sticky ? "sticky top-1" : ""}`}>
            <div className="flex flex-col p-5 pr-6 shadow-[0_4px_10px_rgba(0,0,0,0.15),0_-2px_6px_rgba(0,0,0,0.05)] border-1 border-[#DDDDDD] rounded-[25px] mr-10 mt-5 mb-10">
              <div className="flex items-center gap-3 w-full">
                <div className="rounded-lg w-[100px] h-[100px]">
                  <img
                    className="h-full w-full object-cover rounded-lg"
                    src={one}
                  />
                </div>
                <div className="flex flex-col">
                  <h1 className="text-lg font-bold leading-5">
                    Aurora Retreat | 1BHK |<br></br>F-11/1
                  </h1>
                  <span className="flex items-center gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 32 32"
                      aria-hidden="true"
                      role="presentation"
                      focusable="false"
                      className="block h-[12px] w-[12px] fill-current"
                    >
                      <path
                        fill-rule="evenodd"
                        d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"
                      ></path>
                    </svg>
                    <span className="text-xs text-[#222222] mr-1 font-bold">
                      5.0 (23)
                    </span>
                    <span className="flex gap-2 text-xs text-[#222222]">
                      <svg
                        viewBox="0 0 16 16"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        role="presentation"
                        focusable="false"
                        className="block h-[12px] w-[12px] fill-current mt-0.5"
                      >
                        <path d="m3.21684098 6.36820948c.69286.63327.95745 1.53818.79375 2.71472-1.28708.14974-2.27704-.09198-2.96991-.72524-.692873-.63329-.95745494-1.53818-.793752-2.71471 1.287062-.14979 2.277042.09195 2.969912.72523zm.01823-5.61820948c1.0236.743338 1.54043 1.567488 1.55049 2.472468.01006.90497-.48856 1.71941-1.49585 2.44334-1.02358-.74338-1.54042-1.56751-1.55048-2.47247-.01006-.90499.48856-1.71942 1.49584-2.443338zm-2.524114 9.883578c1.034374-.7302 2.021244-.98278 2.960614-.75762.63073992.1511584 1.15987526.4985198 1.58740902 1.0419992l-.07821789-.02145c1.39197832.3681397 2.20787023 1.0733199 2.19755429 2.1491723-.00983089 1.0237908-.74501936 1.7707365-2.02138366 2.256627l-.53366353-1.401857c.7621544-.2901395 1.05238772-.5850143 1.05511624-.8691626.00211728-.220812-.24880712-.4483858-.96854292-.6537179-.71044194.3168616-1.39543503.3952123-2.05688155.236709-.93937-.2252-1.65337-.8854-2.142004-1.9807zm15.10285402-4.99059852c.1637 1.17653-.1009 2.08142-.7937 2.71471-.6929.63326-1.6829.87498-2.9699.72524-.1637-1.17654.1009-2.08145.7937-2.71472.6929-.63328 1.6829-.87502 2.9699-.72523zm-2.9881-4.89297948c1.0073.723918 1.5059 1.538348 1.4958 2.443338-.01.90496-.5269 1.72909-1.5505 2.47247-1.0072-.72393-1.5059-1.53837-1.4958-2.44334.0101-.90498.5269-1.72913 1.5505-2.472468zm2.5239 9.883578c-.4887 1.0953-1.2027 1.7555-2.1421 1.9807-.6614043.1585033-1.3464097.0801526-2.0549813-.2350171l.1110343-.0326099c-.8063957.2132596-1.0834017.4526742-1.0811775.684637.0027242.284151.2929566.579019 1.0551448.8691571l-.5336407 1.4018658c-1.27641442-.4858858-2.01161974-1.2328341-2.02143515-2.2566418-.01011718-1.0551234.77444821-1.7537176 2.11778055-2.1275085.4288532-.5436828.9579753-.8910442 1.588675-1.0422026.9394-.22516 1.9263.02742 2.9607.75762z"></path>
                      </svg>
                      Guest Favourite
                    </span>
                  </span>
                </div>
              </div>

              <div className="p-3 pb-3 flex flex-col border-b border-[#DDDDDD]">
                <span className="text-[14px] text-[#222222] font-bold mt-3">
                  Free cancellation
                </span>
                <div className="flex w-full">
                  <span className="text-[14px] text-[#222222] ">
                    Cancel before Aug 31 for full refund.
                  </span>
                  <span className="text-[14px] text-[#222222] underline font-bold">
                    Full policy
                  </span>
                </div>
              </div>

              <div className="flex justify-between pt-3 pb-3 pr-3 pl-3 border-b border-[#DDDDDD]">
                <div className="flex flex-col">
                  <span className="text-[#222222] font-bold text-[14px]">
                    Dates & guests
                  </span>
                  <span className="text-[#222222]  text-[14px] mt-1.5">
                    Sep 5-7, 2025
                  </span>
                  <span className="text-[#222222]  text-[14px]">1 adult</span>
                </div>
                <div>
                  <button className="bg-[#f2f2f2] rounded-lg justify-between items-center font-medium text-[#222222] text-[14px] pt-2 pb-2 cursor-pointer  pl-3 pr-3">
                    change
                  </button>
                </div>
              </div>

              <div className="flex flex-col pt-3 pb-3 pr-3 pl-3 border-b border-[#DDDDDD]">
                <span className="text-[14px] text-[#222222] font-bold">
                  Price details
                </span>
                <div className="flex justify-between mt-2">
                  <span className="text-[14px] text-[#222222] ">
                    2 nights x $32.87
                  </span>
                  <span className="text-[14px] text-[#222222] ">$65.73</span>
                </div>
              </div>

              <div className="flex flex-col pb-2 pr-3 pl-3">
                <div className="flex justify-between mt-3">
                  <div className="flex gap-1 ">
                    <span className="text-[14px] text-[#222222] font-bold">
                      Total
                    </span>
                    <span className="text-[14px] text-[#222222] font-bold underline">
                      USD
                    </span>
                  </div>
                  <span className="text-[14px] text-[#222222] font-bold ">
                    $65.73
                  </span>
                </div>

                <span className="text-[14px] text-[#222222] underline mt-2">
                  Price breakdown
                </span>
              </div>
            </div>
            <div className="mb-10  flex gap-3">
              <svg
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                role="presentation"
                focusable="false"
                className="block h-[40px] w-[40px] fill-pink-600 stroke-current"
              >
                <g stroke="none">
                  <path
                    d="m32.62 6 9.526 11.114-18.146 23.921-18.147-23.921 9.526-11.114z"
                    fill-opacity=".2"
                  ></path>
                  <path d="m34.4599349 2 12.8243129 14.9616983-23.2842478 30.6928721-23.28424779-30.6928721 12.82431289-14.9616983zm-17.9171827 16h-12.52799999l18.25899999 24.069zm27.441 0h-12.528l-5.73 24.069zm-14.583 0h-10.802l5.4012478 22.684zm-15.92-12.86-9.30799999 10.86h11.89399999zm19.253-1.141h-17.468l2.857 12.001h11.754zm1.784 1.141-2.586 10.86h11.894z"></path>
                </g>
              </svg>
              <div className="flex flex-col">
                <span className="text-[14px] font-bold">
                  This is a rare find.
                </span>
                <span className="text-[14px] ">
                  Muhammad Mamoon's place is usually booked.
                </span>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
      <div className="w-full bg-[#f2f2f2] pt-5 pb-5 border-t border-[#DDDDDD] items-center flex">
        <span className="text-[14px] text-[#222222] pl-10">Terms </span>
        <span className="text-[14px] text-[#222222] pl-3">Privacy </span>
        <span className="text-[14px] text-[#222222] pl-3">Your Privacy</span>
        <span className="text-[14px] text-[#222222] pl-3">Choices </span>
        <span className="pl-2">
          <svg width="26" height="12" fill="none">
            <rect
              x="0.5"
              y="0.5"
              width="25"
              height="11"
              rx="5.5"
              fill="#fff"
            ></rect>
            <path d="M14 1h7a5 5 0 010 10H11l3-10z" fill="#06F"></path>
            <path
              d="M4.5 6.5l1.774 1.774a.25.25 0 00.39-.049L9.5 3.5"
              stroke="#06F"
              stroke-linecap="round"
            ></path>
            <path
              d="M16.5 3.5L19 6m0 0l2.5 2.5M19 6l2.5-2.5M19 6l-2.5 2.5"
              stroke="#fff"
              stroke-linecap="round"
            ></path>
            <rect
              x="0.5"
              y="0.5"
              width="25"
              height="11"
              rx="5.5"
              stroke="#06F"
            ></rect>
          </svg>
        </span>
      </div>
    </>
  );
}

export default Reserve;
