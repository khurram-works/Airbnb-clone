import React, { useState } from "react";
import visa from "./propertydetail/visa.svg";
import am from "./propertydetail/am.svg";
import master from "./propertydetail/master.svg";
import disc from "./propertydetail/disc.svg";
import jc from "./propertydetail/jc.svg";

function Payment() {
  const [choice, setchoice] = useState("A");
  const [hide, sethide] = useState(true);

  const [paymentmethod, setpaymentmethod] = useState("debit");

  const handleclick = () => {
    if(choice==="C"){
        setpaymentmethod("google")
    }
  };

  return (
    <>
      {paymentmethod === "debit" && (
        <div className="flex flex-col">
          <div className="mt-5 w-[500px] ml-20 rounded-[25px] shadow-[0_4px_10px_rgba(0,0,0,0.15),0_-2px_6px_rgba(0,0,0,0.05)] border-[#DDDDDD] border-1">
            <div className="w-full mt-3 ml-3">
              <h1 className="text-xl text-[#222222] font-bold pl-3 pt-3">
                1. Add a payment method
              </h1>
            </div>
            <div className=" flex items-center pl-5 pr-5 mt-5 mb-5">
              <div className="w-full flex items-center">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    aria-label="Credit card"
                    role="img"
                    focusable="false"
                    className="block h-[22.4px] w-[22.4px] fill-current"
                  >
                    <path d="M29 5H3a2 2 0 0 0-2 2v18c0 1.1.9 2 2 2h26a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-7.5 19a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM29 11.5H3v-3h26v3z"></path>
                  </svg>
                </span>
                <div className="flex flex-col gap-1 ml-5">
                  <span className="text-[16px]">Credit or debit card</span>
                  <div className="flex gap-2">
                    <span className="h-[15px] w-[30px]">
                      <img
                        className="h-full w-full object-contain"
                        src={visa}
                      />
                    </span>
                    <span className="h-[15px] w-[30px]">
                      <img
                        className="h-full w-full object-contain"
                        src={master}
                      />
                    </span>
                    <span className="h-[15px] w-[50px]">
                      <img className="h-full w-full object-contain" src={am} />
                    </span>
                    <span className="h-[15px] w-[50px]">
                      <img
                        className="h-full w-full object-contain"
                        src={disc}
                      />
                    </span>
                    <span className="h-[15px] w-[50px]">
                      <img className="h-full w-full object-cover" src={jc} />
                    </span>
                  </div>
                </div>

                <div className="flex ml-auto h-[25px] w-[25px] border-1 mr-3 border-[#222222]  rounded-full bg-[#ffffff] p-2 items-center justify-center">
                  <input
                    name="option"
                    value="A"
                    checked={choice === "A"}
                    onChange={() => {
                      setchoice("A"), sethide(true);
                    }}
                    type="radio"
                  />
                </div>
              </div>
            </div>

            {hide && (
              <>
                <div className="ml-6 mr-6 mt-4">
                  <div className="w-full border-1 flex flex-col border-[#222222] rounded-lg ">
                    <div className="p-5 ">
                      <input
                        className="text-[16px] placeholder:text-[16px] border-none outline-none"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder="Card Number"
                      />
                    </div>
                    <div className=" border-t w-full flex border-[#222222]">
                      <div className="w-[50%] p-5">
                        <input
                          className="text-[16px] placeholder:text-[16px] border-none outline-none"
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          placeholder="Expiration"
                        />
                      </div>
                      <div className="w-[50%] p-5 border-l border-[#222222]">
                        <input
                          className="text-[16px] placeholder:text-[16px] border-none outline-none"
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          placeholder="CVV"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <h1 className="mt-3 text-lg ml-5  font-bold">
                  Billing address
                </h1>
                <div className="ml-6 mr-6 mt-4 mb-5">
                  <div className="w-full border-1 flex flex-col border-[#222222] rounded-lg ">
                    <div className="p-5 ">
                      <input
                        className="text-[16px] placeholder:text-[16px] border-none outline-none"
                        type="text"
                        autoComplete="off"
                        placeholder="Street address"
                      />
                    </div>
                    <div className="p-5 border-t border-[#222222] ">
                      <input
                        className="text-[16px] placeholder:text-[16px] border-none outline-none"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder="App or suite number"
                      />
                    </div>
                    <div className="p-5 border-t border-[#222222] ">
                      <input
                        className="text-[16px] placeholder:text-[16px] border-none outline-none"
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder="City"
                      />
                    </div>
                    <div className=" border-t w-full flex border-[#222222]">
                      <div className="w-[50%] p-5">
                        <input
                          className="text-[16px] placeholder:text-[16px] border-none outline-none"
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          placeholder="State"
                        />
                      </div>
                      <div className="w-[50%] p-5 border-l border-[#222222]">
                        <input
                          className="text-[16px] placeholder:text-[16px] border-none outline-none"
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          placeholder="Zipcode"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pl-6 pr-6 pb-4 border-b border-[#DDDDDD] mb-4">
                  <div className="w-full border-1 border-[#222222] flex flex-col rounded-lg">
                    <span className="text-sm text-[#6a6a6a] pl-1 pt-1">
                      Country/region
                    </span>
                    <div className="w-full pl-1 pr-1 pb-1 pt-1">
                      <select className="w-full justify-between items-center border-none text-lg text-[#222222] outline-none overflow-visible ">
                        <option className="text-[16px]">Pakistan</option>
                        <option className="text-[16px]">Afghanistan</option>
                      </select>
                    </div>
                  </div>
                </div>
              </>
            )}

            <div className="pl-6 pr-6 pt-2 pb-5 mb-4 border-b border-[#DDDDDD]">
              <div className="p-2 items-center w-full flex">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    aria-label="PayPal"
                    role="img"
                    focusable="false"
                    className="block h-[32px] w-[32px]"
                  >
                    <path
                      fill="#0079c1"
                      d="m13.26 17.76.02-.1c.1-.34.39-.59.73-.64h2.17c3.36-.07 5.98-1.47 6.85-5.34l.05-.28.07-.36.04-.28.02-.27.02-.26v-.54l-.03-.26-.1-.49c.05.15.07.3.1.45l.02.27.02.25v.32l-.03.26-.06.55c.33.17.63.4.88.68.78.9.93 2.17.64 3.7-.7 3.55-3.02 4.84-6.02 4.9h-.71a.77.77 0 0 0-.74.56l-.03.1-.04.2-.6 3.84-.03.16a.77.77 0 0 1-.66.65h-3.31a.46.46 0 0 1-.46-.45v-.08z"
                    ></path>
                    <path
                      fill="#00457c"
                      d="M17.6 6c2.13 0 3.8.45 4.71 1.5a3.85 3.85 0 0 1 .63.97c.28.65.36 1.38.25 2.3l-.04.27-.07.36c-.79 4.08-3.46 5.55-6.9 5.61h-2.05c-.4 0-.74.27-.85.65l-.02.1-.93 5.87h-3.8a.53.53 0 0 1-.53-.52v-.09l2.57-16.28c.07-.39.38-.69.77-.73l.1-.01z"
                    ></path>
                  </svg>
                </span>
                <span className="text-[16px] ml-5">Paypal</span>
                <div className="flex ml-auto h-[25px] w-[25px] border-1 border-[#222222]  rounded-full bg-[#ffffff] p-2 items-center justify-center">
                  <input
                    name="option"
                    value="B"
                    checked={choice === "B"}
                    onChange={() => {
                      setchoice("B"), sethide(false);
                    }}
                    type="radio"
                  />
                </div>
              </div>
            </div>
            <div className="pl-6 pr-6 pt-2 pb-5 mb-5 border-b border-[#DDDDDD]">
              <div className="p-2 items-center w-full flex">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    aria-label="Google Pay"
                    role="img"
                    focusable="false"
                    className=" block h-[32px] w-[32px]"
                  >
                    <path
                      fill="#3c4043"
                      d="M15.24 15.51v3.31h-1.03v-8.17h2.74c.66-.01 1.3.24 1.77.71.94.9 1 2.38.12 3.34l-.12.11c-.48.47-1.07.7-1.77.7zm0-3.85v2.85h1.74c.38.01.75-.14 1.02-.43.54-.57.52-1.47-.03-2.02a1.4 1.4 0 0 0-1-.4zm6.61 1.39c.76 0 1.37.2 1.81.62.44.4.66.98.66 1.7v3.45h-.99v-.77h-.04c-.43.63-1 .95-1.71.95a2.2 2.2 0 0 1-1.52-.54c-.4-.34-.62-.85-.61-1.37 0-.58.22-1.04.65-1.38.43-.35 1-.52 1.72-.52.62 0 1.12.12 1.52.34v-.24c0-.36-.15-.7-.42-.93a1.57 1.57 0 0 0-2.36.36l-.92-.58a2.44 2.44 0 0 1 2-1.08zm-1.34 4.06c0 .27.13.52.35.68.23.18.5.28.8.27.43 0 .85-.17 1.16-.48.34-.33.51-.71.51-1.16-.32-.26-.77-.39-1.34-.38-.42 0-.78.1-1.06.3a.94.94 0 0 0-.4.64zM30 13.23l-3.46 8.05h-1.06l1.28-2.82-2.26-5.23h1.12l1.64 4.01h.02l1.6-4z"
                    ></path>
                    <path
                      fill="#4285f4"
                      d="M11.06 14.8c0-.32-.02-.64-.07-.96H6.63v1.8h2.5c-.1.59-.44 1.1-.93 1.43v1.18h1.49a4.6 4.6 0 0 0 1.37-3.46z"
                    ></path>
                    <path
                      fill="#34a853"
                      d="M6.63 19.38c1.24 0 2.3-.42 3.06-1.13l-1.5-1.18a2.77 2.77 0 0 1-4.17-1.49H2.51v1.22a4.61 4.61 0 0 0 4.13 2.58z"
                    ></path>
                    <path
                      fill="#fbbc04"
                      d="M4.03 15.59c-.2-.58-.2-1.21 0-1.8v-1.2H2.5a4.71 4.71 0 0 0 0 4.2z"
                    ></path>
                    <path
                      fill="#ea4335"
                      d="M6.63 11.86c.66-.02 1.3.24 1.77.7l1.32-1.34A4.43 4.43 0 0 0 6.62 10c-1.74 0-3.34 1-4.12 2.59l1.53 1.2a2.77 2.77 0 0 1 2.6-1.93z"
                    ></path>
                  </svg>
                </span>
                <span className="text-[16px] ml-5">Google Pay</span>
                <div className="flex ml-auto h-[25px] w-[25px] border-1 border-[#222222]  rounded-full bg-[#ffffff] p-2 items-center justify-center">
                  <input
                    name="option"
                    value="C"
                    checked={choice === "C"}
                    onChange={() => {
                      setchoice("C"), sethide(false);
                    }}
                    type="radio"
                  />
                </div>
              </div>
            </div>
            <div className="ml-6 mr-6 mt-2 mb-5">
              <button
                onClick={handleclick}
                className="flex ml-auto text-white font-bold pt-3 pb-3 pr-6 pl-6 bg-[#222222] rounded-lg"
              >
                Next
              </button>
            </div>
          </div>
          <div className=" bg-[#fff] ml-20 mt-10 mb-10 border-[#DDDDDD] shadow-none border-1 pl-5 pt-6 pb-6 rounded-[25px] w-[500px]">
            <div className="flex gap-20 items-center">
              <div className="justify-start flex ">
                <h1 className="text-[18px] text-[#222222] font-bold">
                  2. Review your reservation
                </h1>
              </div>
            </div>
          </div>
        </div>
      )}

      {paymentmethod === "google" && (
        <div className="flex flex-col">
          <div className="w-[500px] ml-20 border-1 border-[#DDDDDD] p-5 rounded-lg mt-5">
            <div className="flex justify-between">
              <div className="flex flex-col">
                <h1 className="text-lg font-bold">1. Add payment method</h1>
                <div className="flex items-center">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 32 32"
                      aria-label="Google Pay"
                      role="img"
                      focusable="false"
                      className=" block h-[32px] w-[32px]"
                    >
                      <path
                        fill="#3c4043"
                        d="M15.24 15.51v3.31h-1.03v-8.17h2.74c.66-.01 1.3.24 1.77.71.94.9 1 2.38.12 3.34l-.12.11c-.48.47-1.07.7-1.77.7zm0-3.85v2.85h1.74c.38.01.75-.14 1.02-.43.54-.57.52-1.47-.03-2.02a1.4 1.4 0 0 0-1-.4zm6.61 1.39c.76 0 1.37.2 1.81.62.44.4.66.98.66 1.7v3.45h-.99v-.77h-.04c-.43.63-1 .95-1.71.95a2.2 2.2 0 0 1-1.52-.54c-.4-.34-.62-.85-.61-1.37 0-.58.22-1.04.65-1.38.43-.35 1-.52 1.72-.52.62 0 1.12.12 1.52.34v-.24c0-.36-.15-.7-.42-.93a1.57 1.57 0 0 0-2.36.36l-.92-.58a2.44 2.44 0 0 1 2-1.08zm-1.34 4.06c0 .27.13.52.35.68.23.18.5.28.8.27.43 0 .85-.17 1.16-.48.34-.33.51-.71.51-1.16-.32-.26-.77-.39-1.34-.38-.42 0-.78.1-1.06.3a.94.94 0 0 0-.4.64zM30 13.23l-3.46 8.05h-1.06l1.28-2.82-2.26-5.23h1.12l1.64 4.01h.02l1.6-4z"
                      ></path>
                      <path
                        fill="#4285f4"
                        d="M11.06 14.8c0-.32-.02-.64-.07-.96H6.63v1.8h2.5c-.1.59-.44 1.1-.93 1.43v1.18h1.49a4.6 4.6 0 0 0 1.37-3.46z"
                      ></path>
                      <path
                        fill="#34a853"
                        d="M6.63 19.38c1.24 0 2.3-.42 3.06-1.13l-1.5-1.18a2.77 2.77 0 0 1-4.17-1.49H2.51v1.22a4.61 4.61 0 0 0 4.13 2.58z"
                      ></path>
                      <path
                        fill="#fbbc04"
                        d="M4.03 15.59c-.2-.58-.2-1.21 0-1.8v-1.2H2.5a4.71 4.71 0 0 0 0 4.2z"
                      ></path>
                      <path
                        fill="#ea4335"
                        d="M6.63 11.86c.66-.02 1.3.24 1.77.7l1.32-1.34A4.43 4.43 0 0 0 6.62 10c-1.74 0-3.34 1-4.12 2.59l1.53 1.2a2.77 2.77 0 0 1 2.6-1.93z"
                      ></path>
                    </svg>
                  </span>
                  <span className="text-[16px] text-[#6a6a6a] ml-3">
                    Google Pay
                  </span>
                </div>
              </div>
              <span>
              <button className="items-center bg-[#DDDDDD] rounded-lg p-3 text-[#222222] text-sm">
                Change
              </button>
              </span>
            </div>
          </div>

          <div className="w-[500px] ml-20 border-1 shadow-[0_4px_10px_rgba(0,0,0,0.15),0_-2px_6px_rgba(0,0,0,0.05)] border-[#DDDDDD] p-5 rounded-xl mt-5 ">
            <div className="flex">
              <div className="flex flex-col w-full">
                <h1 className="text-lg font-bold">
                  2. Review your reservation
                </h1>
                <div className="flex">
                  <span className="text-sm">
                    By selecting the button, I agree to the
                  </span>
                  <span className="text-sm underline font-bold">
                    {" "}
                    booking terms
                  </span>
                </div>
                <div className="w-full mt-4 rounded-lg bg-[#222222] p-3 text-center flex justify-center items-center">
                  <span className="flex text-[16px] text-white">Pay</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Payment;
