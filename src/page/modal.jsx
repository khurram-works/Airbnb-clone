import React from "react";
import { useState, useRef } from "react";





function Modal({ onClose, setpayment}) {
  const [step, setStep] = useState("phone");


  const smsRef = useRef();
  const [value, setvalue] = useState(false)
  
  const handleChange = (e) => {
    const val = e.target.value;
    if (val.length === 6) {
      console.log("Code entered:", val);
      setvalue(true)
    }else{
      setvalue(false)
    }
  };

  const handleclickpayment = () => {
      setpayment("payment");
  };

  const handleclick = () => {
    setStep("email");
  };

  const handleclickphone = () => {
    setStep("phone");
  };

  const handleclickcontinue = () => {
    setStep("continue");
  };

  const handleclickmore = () => {
    setStep("more");
  };

  const handleclickfinish = () => {
    setStep("finish");
  };

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      className="fixed inset-0 bg-opacity-50 flex items-center justify-center transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[25px] shadow-[0_4px_10px_rgba(0,0,0,0.15),0_-2px_6px_rgba(0,0,0,0.05)] w-150 relative transform transition-all duration-300 scale-95 opacity-0 animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {step !== "continue" && step !== "more" && step !== "finish" && (
          <div className="flex pb-3 pt-6 pl-6 border-b border-[#DDDDDD]">
            <button onClick={onClose} className="top-2 left-2 text-gray-500">
              ✕
            </button>
            <span className="text-[16px] font-bold flex justify-center ml-45">
              Log in or sign up to book
            </span>
          </div>
        )}

        {step === "email" && (
          <div className="pt-10 pl-5 pr-5 pb-5">
            <div className="border-1 border-[#222222] p-2 w-full rounded-lg">
              <div className="flex flex-col">
                <span className="text-xs font-bold">Email</span>
                <input
                  className="w-full mt-1 text-[16px] outline-none"
                  type="text"
                  placeholder="Email"
                />
              </div>
            </div>
            <button
              onClick={handleclickfinish}
              className="w-full bg-pink-600 text-white font-bold text-[16px] text-center p-3 mt-5 rounded-lg"
            >
              Continue
            </button>
            <div className="w-full mt-4 mb-4 text-[12px] font-medium relative">
              <div className="mt-[16px] mb-[16px] flex items-center justify-center text-[#222222] before:content-[''] before:w-full before:h-[1px] before:bg-gray-400 before:mr-2 after:content-[''] after:w-full after:h-[1px] after:bg-gray-400 after:ml-2">
                or
              </div>
            </div>
            <div className="w-full flex justify-between pt-4 pb-4">
              <div className="border-1 border-[#222222] rounded-lg p-4 w-40 text-center justify-center flex items-center">
                <span>
                  <svg
                    viewBox="0 0 32 32"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    role="presentation"
                    focusable="false"
                    className="block h-[20px] w-[20px]"
                  >
                    <g fill="none" fill-rule="nonzero">
                      <path
                        d="m31.9361277 15.9680639c0-8.81884234-7.1492215-15.9680639-15.9680638-15.9680639-8.81884234 0-15.9680639 7.14922156-15.9680639 15.9680639 0 7.4883832 5.15576846 13.7721357 12.1108184 15.497964v-10.6181237h-3.29261481v-4.8798403h3.29261481v-2.1026747c0-5.4348902 2.4597205-7.95401195 7.7956087-7.95401195 1.0117366 0 2.7573653.19864271 3.4714571.3966467v4.42315365c-.3768463-.0396008-1.0315369-.0594012-1.8446307-.0594012-2.6181238 0-3.6298603.9919362-3.6298603 3.5704591v1.7258284h5.2158084l-.8961277 4.8798403h-4.3196807v10.9713373c7.9067465-.9548902 14.0333733-7.6870259 14.0333733-15.8511776z"
                        fill="#0866ff"
                      ></path>
                      <path
                        d="m22.2224351 20.8479042.8961278-4.8798403h-5.2158084v-1.7258284c0-2.5785229 1.0117365-3.5704591 3.6298603-3.5704591.8130938 0 1.4677844.0198004 1.8446307.0594012v-4.42315365c-.7140918-.19864271-2.4597205-.3966467-3.4714571-.3966467-5.3358882 0-7.7956088 2.51912175-7.7956088 7.95401195v2.1026747h-3.29261473v4.8798403h3.29261473v10.6181237c1.2352895.3065869 2.5274252.4700998 3.8572455.4700998.6546907 0 1.3004392-.0402395 1.9346907-.1168862v-10.9713373h4.3196806z"
                        fill="#fff"
                      ></path>
                    </g>
                  </svg>
                </span>
              </div>

              <div className="border-1 border-[#222222] rounded-lg p-4 w-40 text-center justify-center flex items-center">
                <span>
                  <svg
                    viewBox="0 0 32 32"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    role="presentation"
                    focusable="false"
                    className="block h-[20px] w-[20px]"
                  >
                    <g fill="none">
                      <path
                        d="m30.7 16.340875c0-1.0635937-.0954375-2.0863125-.2727187-3.06825h-14.1272813v5.8022813h8.0727188c-.3477188 1.8749999-1.4044688 3.4636874-2.9931563 4.527375v3.7635937h4.8477188c2.8364062-2.6113125 4.4727187-6.4568438 4.4727187-11.025z"
                        fill="#4285f4"
                      ></path>
                      <path
                        d="m16.3 31c4.05 0 7.4454375-1.34325 9.9271875-3.6340312l-4.8477187-3.7635938c-1.3430626.9-3.0613126 1.43175-5.0794688 1.43175-3.9068438 0-7.21363125-2.6386875-8.39323125-6.184125h-5.01135v3.8864063c2.46825 4.9022812 7.54094995 8.2635937 13.40458125 8.2635937z"
                        fill="#34a853"
                      ></path>
                      <path
                        d="m7.90675 18.8499062c-.3-.9-.4704-1.8613125-.4704-2.85s.1704-1.95.4704-2.85v-3.88635933h-5.01135c-1.0158 2.02504693-1.5954 4.31592183-1.5954 6.73635933 0 2.4204376.5796 4.7113126 1.5954 6.7363125z"
                        fill="#fbbc04"
                      ></path>
                      <path
                        d="m16.3 6.96595c2.2021875 0 4.1794688.75675 5.7340313 2.2431l4.3023749-4.3023c-2.5977187-2.4204-5.9932499-3.90675-10.0364062-3.90675-5.8636313 0-10.93633125 3.36135-13.40458125 8.26365l5.01135 3.88635c1.1796-3.5454 4.48638745-6.18405 8.39323125-6.18405z"
                        fill="#e94235"
                      ></path>
                    </g>
                  </svg>
                </span>
              </div>

              <div className="border-1 border-[#222222] rounded-lg p-4 w-40 text-center justify-center flex items-center">
                <span>
                  <svg
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    role="presentation"
                    aria-hidden="true"
                    focusable="false"
                    className="block h-[20px] w-[20px] fill-current"
                  >
                    <path d="m13.3 2.1a5.1 5.1 0 0 1 3.8-2.1 5.1 5.1 0 0 1 -1.2 3.8 4.1 4.1 0 0 1 -3.6 1.7 4.5 4.5 0 0 1 1-3.4zm-5 3.7c-2.8 0-5.8 2.5-5.8 7.3 0 4.9 3.5 10.9 6.3 10.9 1 0 2.5-1 4-1s2.6.9 4 .9c3.1 0 5.3-6.4 5.3-6.4a5.3 5.3 0 0 1 -3.2-4.9 5.2 5.2 0 0 1 2.6-4.5 5.4 5.4 0 0 0 -4.7-2.4c-2 0-3.5 1.1-4.3 1.1-.9 0-2.4-1-4.2-1z"></path>
                  </svg>
                </span>
              </div>
            </div>

            <button
              onClick={handleclickphone}
              className="w-full border-1 border-[#222222] p-5 flex rounded-lg hover:bg-[#f2f2f2] cursor-pointer"
            >
              <div className="flex pl-3 w-full">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    role="presentation"
                    focusable="false"
                    className="block h-[20px] w-[20px] fill-current"
                  >
                    <path d="M22 1a5 5 0 0 1 5 4.78V26a5 5 0 0 1-4.78 5H10a5 5 0 0 1-5-4.78V6a5 5 0 0 1 4.78-5H10zm0 2H10a3 3 0 0 0-3 2.82V26a3 3 0 0 0 2.82 3H22a3 3 0 0 0 3-2.82V6a3 3 0 0 0-2.82-3zm-6 22a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm4-4a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm8-4a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm8-4a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"></path>
                  </svg>
                </span>

                <span className="text-center text-[16px] font-bold text-[#222222] pl-45">
                  Continue with phone
                </span>
              </div>
            </button>
          </div>
        )}

        {step === "phone" && (
          <div className="pt-10 pl-5 pr-5 pb-5">
            <div className="w-full border-1 border-[#222222] flex flex-col rounded-lg ">
              <div className="flex flex-col  p-2 pb-1">
                <h1 className="text-[14px] text-[#6a6a6a]">Country code</h1>
              </div>
              <div className="w-full pl-1 pr-1 pb-1">
                <select className="w-full justify-between items-center border-none text-lg text-[#222222] outline-none overflow-visible ">
                  <option className="text-[16px]">Pakistan (+92)</option>
                  <option className="text-[16px]">Afghanistan (+93)</option>
                </select>
              </div>

              <div className=" border-t border-[#222222] w-full">
                <div className="w-full p-3">
                  <input
                    className="text-[16px] w-full border-none outline-none"
                    type="text"
                    placeholder="Phone Number"
                  />
                </div>
              </div>
            </div>

            <span className="text-xs text-[#222222] flex mt-2">
              We’ll call or text you to confirm your number. Standard message
              and data rates apply.
              <span className="text-xs font-bold underline">
                Privacy Policy
              </span>
            </span>

            <button
              onClick={handleclickcontinue}
              className="w-full bg-pink-600 text-white font-bold text-[16px] text-center p-3 mt-5 rounded-lg"
            >
              Continue
            </button>
            <div className="w-full mt-4 mb-4 text-[12px] font-medium relative">
              <div className="mt-[16px] mb-[16px] flex items-center justify-center text-[#222222] before:content-[''] before:w-full before:h-[1px] before:bg-gray-400 before:mr-2 after:content-[''] after:w-full after:h-[1px] after:bg-gray-400 after:ml-2">
                or
              </div>
            </div>
            <div className="w-full flex justify-between pt-4 pb-4">
              <div className="border-1 border-[#222222] rounded-lg p-4 w-40 text-center justify-center flex items-center">
                <span>
                  <svg
                    viewBox="0 0 32 32"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    role="presentation"
                    focusable="false"
                    className="block h-[20px] w-[20px]"
                  >
                    <g fill="none" fill-rule="nonzero">
                      <path
                        d="m31.9361277 15.9680639c0-8.81884234-7.1492215-15.9680639-15.9680638-15.9680639-8.81884234 0-15.9680639 7.14922156-15.9680639 15.9680639 0 7.4883832 5.15576846 13.7721357 12.1108184 15.497964v-10.6181237h-3.29261481v-4.8798403h3.29261481v-2.1026747c0-5.4348902 2.4597205-7.95401195 7.7956087-7.95401195 1.0117366 0 2.7573653.19864271 3.4714571.3966467v4.42315365c-.3768463-.0396008-1.0315369-.0594012-1.8446307-.0594012-2.6181238 0-3.6298603.9919362-3.6298603 3.5704591v1.7258284h5.2158084l-.8961277 4.8798403h-4.3196807v10.9713373c7.9067465-.9548902 14.0333733-7.6870259 14.0333733-15.8511776z"
                        fill="#0866ff"
                      ></path>
                      <path
                        d="m22.2224351 20.8479042.8961278-4.8798403h-5.2158084v-1.7258284c0-2.5785229 1.0117365-3.5704591 3.6298603-3.5704591.8130938 0 1.4677844.0198004 1.8446307.0594012v-4.42315365c-.7140918-.19864271-2.4597205-.3966467-3.4714571-.3966467-5.3358882 0-7.7956088 2.51912175-7.7956088 7.95401195v2.1026747h-3.29261473v4.8798403h3.29261473v10.6181237c1.2352895.3065869 2.5274252.4700998 3.8572455.4700998.6546907 0 1.3004392-.0402395 1.9346907-.1168862v-10.9713373h4.3196806z"
                        fill="#fff"
                      ></path>
                    </g>
                  </svg>
                </span>
              </div>

              <div className="border-1 border-[#222222] rounded-lg p-4 w-40 text-center justify-center flex items-center">
                <span>
                  <svg
                    viewBox="0 0 32 32"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    role="presentation"
                    focusable="false"
                    className="block h-[20px] w-[20px]"
                  >
                    <g fill="none">
                      <path
                        d="m30.7 16.340875c0-1.0635937-.0954375-2.0863125-.2727187-3.06825h-14.1272813v5.8022813h8.0727188c-.3477188 1.8749999-1.4044688 3.4636874-2.9931563 4.527375v3.7635937h4.8477188c2.8364062-2.6113125 4.4727187-6.4568438 4.4727187-11.025z"
                        fill="#4285f4"
                      ></path>
                      <path
                        d="m16.3 31c4.05 0 7.4454375-1.34325 9.9271875-3.6340312l-4.8477187-3.7635938c-1.3430626.9-3.0613126 1.43175-5.0794688 1.43175-3.9068438 0-7.21363125-2.6386875-8.39323125-6.184125h-5.01135v3.8864063c2.46825 4.9022812 7.54094995 8.2635937 13.40458125 8.2635937z"
                        fill="#34a853"
                      ></path>
                      <path
                        d="m7.90675 18.8499062c-.3-.9-.4704-1.8613125-.4704-2.85s.1704-1.95.4704-2.85v-3.88635933h-5.01135c-1.0158 2.02504693-1.5954 4.31592183-1.5954 6.73635933 0 2.4204376.5796 4.7113126 1.5954 6.7363125z"
                        fill="#fbbc04"
                      ></path>
                      <path
                        d="m16.3 6.96595c2.2021875 0 4.1794688.75675 5.7340313 2.2431l4.3023749-4.3023c-2.5977187-2.4204-5.9932499-3.90675-10.0364062-3.90675-5.8636313 0-10.93633125 3.36135-13.40458125 8.26365l5.01135 3.88635c1.1796-3.5454 4.48638745-6.18405 8.39323125-6.18405z"
                        fill="#e94235"
                      ></path>
                    </g>
                  </svg>
                </span>
              </div>

              <div className="border-1 border-[#222222] rounded-lg p-4 w-40 text-center justify-center flex items-center">
                <span>
                  <svg
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    role="presentation"
                    aria-hidden="true"
                    focusable="false"
                    className="block h-[20px] w-[20px] fill-current"
                  >
                    <path d="m13.3 2.1a5.1 5.1 0 0 1 3.8-2.1 5.1 5.1 0 0 1 -1.2 3.8 4.1 4.1 0 0 1 -3.6 1.7 4.5 4.5 0 0 1 1-3.4zm-5 3.7c-2.8 0-5.8 2.5-5.8 7.3 0 4.9 3.5 10.9 6.3 10.9 1 0 2.5-1 4-1s2.6.9 4 .9c3.1 0 5.3-6.4 5.3-6.4a5.3 5.3 0 0 1 -3.2-4.9 5.2 5.2 0 0 1 2.6-4.5 5.4 5.4 0 0 0 -4.7-2.4c-2 0-3.5 1.1-4.3 1.1-.9 0-2.4-1-4.2-1z"></path>
                  </svg>
                </span>
              </div>
            </div>

            <button
              onClick={handleclick}
              className="w-full border-1 border-[#222222] p-5 flex rounded-lg hover:bg-[#f2f2f2] cursor-pointer "
            >
              <div className="flex pl-3 w-full">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    role="presentation"
                    focusable="false"
                    className="block h-[20px] w-[20px] fill-current"
                  >
                    <path d="M30.51 5.88A5.06 5.06 0 0 0 26 3H6a5.06 5.06 0 0 0-4.51 2.88A4.94 4.94 0 0 0 1 8v16a5 5 0 0 0 5 5h20a5 5 0 0 0 5-5V8a4.94 4.94 0 0 0-.49-2.12ZM6 5h20a2.97 2.97 0 0 1 1.77.6L17.95 14a2.98 2.98 0 0 1-3.9 0L4.23 5.6A2.97 2.97 0 0 1 6 5Zm23 19a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a2.97 2.97 0 0 1 .1-.74l9.65 8.27a4.97 4.97 0 0 0 6.5 0l9.65-8.27A2.97 2.97 0 0 1 29 8Z"></path>
                  </svg>
                </span>

                <span className="text-center text-[16px] font-bold text-[#222222] pl-45">
                  Continue with email
                </span>
              </div>
            </button>
          </div>
        )}

        {step === "continue" && (
          <>
            <div className="flex pb-3 pt-6 pl-6 border-b border-[#DDDDDD]">
              <button
                onClick={handleclickphone}
                className="top-2 left-2 text-gray-500 p-2 hover:bg-[#f2f2f2] cursor-pointer rounded-full"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                  role="presentation"
                  focusable="false"
                  className="block fill-none h-[16px] w-[16px] stroke-current stroke-[3] overflow-visible"
                >
                  <g fill="none">
                    <path d="M4 16h26M15 28 3.7 16.7a1 1 0 0 1 0-1.4L15 4"></path>
                  </g>
                </svg>
              </button>
              <span className="text-[16px] font-bold flex justify-center ml-45">
                Confirm your number
              </span>
            </div>
            <div className="pt-5 pb-5  flex flex-col gap-5 border-b border-[#DDDDDD]">
              <div className=" pl-5 text-[16px]">
                <h1>Enter the code we sent over SMS.</h1>
              </div>
              <div className="ml-5 w-[220px] pt-3 pb-3 pl-3 pr-3 rounded-lg border border-[#222222]">
                <input
                  ref={smsRef}
                  className="w-full tracking-[12px] text-center text-[20px] font-medium border-none outline-none appearance-none"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="------"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="p-3 mb-3 flex justify-between items-center">
              <div
                onClick={handleclickmore}
                className="p-2 hover:bg-[#f2f2f2] rounded-lg cursor-pointer"
              >
                <span className=" ml-2 mr-2 mt-5 mb-5 text-[16px]  underline">
                  Choose a different option
                </span>
              </div>

              <button onClick={()=>{handleclickpayment(); onClose()}} disabled={!value} className={` rounded-lg p-3 mr-2 justify-center items-center opacity-100  ${value ? "bg-[#FF385C] cursor-pointer":"bg-[#DDDDDD]"}`}>
                <span className="text-[14px] text-white  ">Continue</span>
              </button>
            </div>
          </>
        )}

        {step === "more" && (
          <>
            <div className="flex pb-3 pt-6 pl-6 border-b border-[#DDDDDD]">
              <button
                onClick={handleclickcontinue}
                className="top-2 left-2 text-gray-500 p-2 hover:bg-[#f2f2f2] cursor-pointer rounded-full"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                  role="presentation"
                  focusable="false"
                  className="block fill-none h-[16px] w-[16px] stroke-current stroke-[3] overflow-visible"
                >
                  <g fill="none">
                    <path d="M4 16h26M15 28 3.7 16.7a1 1 0 0 1 0-1.4L15 4"></path>
                  </g>
                </svg>
              </button>
              <span className="text-[16px] font-bold flex justify-center ml-50">
                More options
              </span>
            </div>
            <div className="flex flex-col mt-5 mb-5 gap-2 pl-5">
              <span className="text-[16px]">
                Choose another way to get a verification code at +92
                03431414401.
              </span>
              <span className="text-xs text-[#6a6a6a]">
                Make sure your notifications are turned on.
              </span>
            </div>
            <div className="ml-5 mr-5">
              <div className="flex w-full  pt-5 pb-5 items-center border-b border-[#DDDDDD]">
                <span className="flex justify-start">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    role="presentation"
                    focusable="false"
                    className="block h-[24px] w-[24px] fill-current"
                  >
                    <path d="M26 2a5 5 0 0 1 5 4.78V21a5 5 0 0 1-4.78 5h-6.06L16 31.08 11.84 26H6a5 5 0 0 1-4.98-4.56L1 21.22V7a5 5 0 0 1 4.78-5H6zm0 2H6a3 3 0 0 0-3 2.82V21a3 3 0 0 0 2.82 3H12.8l3.2 3.92L19.2 24H26a3 3 0 0 0 3-2.82V7a3 3 0 0 0-2.82-3z"></path>
                  </svg>
                </span>
                <div className="flex flex-col gap-1 ml-3">
                  <span className="text-[16px] font-bold text-[#222222]">
                    Text message (SMS)
                  </span>
                  <span className="text-[14px] text-[#6a6a6a]">
                    We'll text you a code
                  </span>
                </div>
                <div className="flex ml-auto  rounded-full bg-[#222222] p-2 items-center">
                  <input
                    className="border-[#222222] rounded-full cursor-pointer bg-[#FFFFFF] h-[12px] w-[12px] box-border outline-none overflow-hidden appearance-none"
                    type="radio"
                    value="Text"
                    checked
                  />
                </div>
              </div>
            </div>
            <div className="ml-5 mr-5">
              <div className="flex w-full  pt-5 pb-5 items-center border-b border-[#DDDDDD]">
                <span className="flex justify-start">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    role="presentation"
                    focusable="false"
                    className=" block h-[24px] w-[24px] fill-current"
                  >
                    <path d="M22.87 18.98a62.1 62.1 0 0 0-2.55-1.21c-.34-.12-.59-.19-.84.19-.25.37-.96 1.2-1.18 1.45-.22.25-.43.28-.8.1-.38-.2-1.58-.58-3-1.85a11.16 11.16 0 0 1-2.08-2.57c-.22-.37-.03-.57.16-.76.17-.17.37-.43.56-.65.19-.22.25-.37.37-.62.13-.25.06-.47-.03-.65-.1-.19-.84-2.02-1.15-2.76-.3-.72-.61-.63-.84-.64a16.1 16.1 0 0 0-.72-.01c-.24 0-.65.1-1 .47-.33.37-1.3 1.27-1.3 3.1 0 1.82 1.34 3.59 1.53 3.84.18.24 2.63 4 6.37 5.6.9.39 1.59.61 2.13.79.9.28 1.7.24 2.35.14.72-.1 2.2-.9 2.52-1.76.31-.87.31-1.61.22-1.77-.1-.15-.34-.25-.72-.43m-6.8 9.25h-.01c-2.23 0-4.41-.6-6.32-1.72l-.45-.27-4.7 1.23 1.25-4.56-.3-.47a12.28 12.28 0 0 1-1.9-6.57A12.4 12.4 0 0 1 16.08 3.5a12.36 12.36 0 0 1 8.78 3.62 12.25 12.25 0 0 1 3.63 8.75 12.4 12.4 0 0 1-12.42 12.35M26.63 5.36A14.88 14.88 0 0 0 16.06 1 14.92 14.92 0 0 0 1.13 15.87a14.78 14.78 0 0 0 1.99 7.43L1 31l7.92-2.07a14.98 14.98 0 0 0 7.14 1.81C24.3 30.74 31 24.07 31 15.88a14.74 14.74 0 0 0-4.37-10.52"></path>
                  </svg>
                </span>
                <div className="flex flex-col gap-1 ml-3">
                  <span className="text-[16px] font-bold text-[#222222]">
                    Whatsapp
                  </span>
                  <span className="text-[14px] text-[#6a6a6a]">
                    We'll send a code over Wifi.
                  </span>
                </div>
                <div className="flex ml-auto h-[25px] w-[25px] border-1 border-[#222222]  rounded-full bg-[#ffffff] p-2 items-center"></div>
              </div>
            </div>
            <div className="ml-5 mr-5">
              <div className="flex w-full  pt-5 pb-5 mb-40 items-center border-b border-[#DDDDDD]">
                <span className="flex justify-start">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    role="presentation"
                    focusable="false"
                    className=" block h-[24px] w-[24px] fill-current"
                  >
                    <path d="M22 1a5 5 0 0 1 5 4.78V26a5 5 0 0 1-4.78 5H10a5 5 0 0 1-5-4.78V6a5 5 0 0 1 4.78-5H10zm0 2H10a3 3 0 0 0-3 2.82V26a3 3 0 0 0 2.82 3H22a3 3 0 0 0 3-2.82V6a3 3 0 0 0-2.82-3zm-6 22a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm4-4a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm8-4a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm8-4a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"></path>
                  </svg>
                </span>
                <div className="flex flex-col gap-1 ml-3">
                  <span className="text-[16px] font-bold text-[#222222]">
                    Phone Call
                  </span>
                  <span className="text-[14px] text-[#6a6a6a]">
                    We'll call you with a code.
                  </span>
                </div>
                <div className="flex ml-auto h-[25px] w-[25px] border-1 border-[#222222]  rounded-full bg-[#ffffff] p-2 items-center"></div>
              </div>
            </div>
            <div className="ml-5 mr-5 mb-5">
              <div className="w-full rounded-lg p-3 bg-[#222222] text-white justify-center text-center items-center ">
                <span className="text-white font-bold text-[16px]">
                  Resend Code
                </span>
              </div>
            </div>
          </>
        )}

        {step === "finish" && (
          <>
            <div className="flex pb-3 pt-6 pl-6 border-b border-[#DDDDDD]">
              <button
                onClick={handleclick}
                className="top-2 left-2 text-gray-500 p-2 hover:bg-[#f2f2f2] cursor-pointer rounded-full"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                  role="presentation"
                  focusable="false"
                  className="block fill-none h-[16px] w-[16px] stroke-current stroke-[3] overflow-visible"
                >
                  <g fill="none">
                    <path d="M4 16h26M15 28 3.7 16.7a1 1 0 0 1 0-1.4L15 4"></path>
                  </g>
                </svg>
              </button>
              <span className="text-lg font-bold flex justify-center ml-44">
                Finish signing up
              </span>
            </div>
            <div className="w-full flex-1  max-h-[600px] p-[24px] overflow-y-auto overflow-hidden">
              <h1 className="text-xl mt-5 font-bold"> Contact Info</h1>
              <div className="flex flex-col rounded-lg border-1 border-[#222222] w-full p-2 mt-3">
                <span className="text-sm text-[#6a6a6a]">Email</span>
                <input
                  type="email"
                  placeholder="Email"
                  className="border-none outline-none w-full"
                />
              </div>
              <div className="w-full mt-1">
                <span className="text-sm text-[#6a6a6a]">
                  We'll email you trip confirmations and receipts.
                </span>
              </div>
              <div className="flex mt-4">
                <span className="text-[14px]">Already have an account?</span>
                <span className="text-[14px] ml-1 underline font-bold">
                  Log in
                </span>
              </div>

              <div className="mt-5">
                <h1 className="text-xl font-bold">Legal name</h1>
              </div>
              <div className="mt-3 w-full flex flex-col border-1 rounded-lg border-[#222222]">
                <div className="w-full p-3">
                  <input
                    className="text-[16px] w-full border-none outline-none placeholder-text-[16px]"
                    type="text"
                    placeholder="First name on ID"
                  />
                </div>
                <div className="w-full p-3 border-t border-[#222222]">
                  <input
                    className="text-[16px] w-full border-none outline-none placeholder-text-[16px]"
                    type="text"
                    placeholder="Last name on ID"
                  />
                </div>
              </div>
              <div className="text-sm box-border break-words mt-1 leading-snug text-[#6a6a6a]">
                Make sure this matches the name on your government ID. If you go
                by another name, you can add a{" "}
                <span className="font-bold underline whitespace-pre-wrap">
                  preferred first name.
                </span>
              </div>

              <div className="mt-5">
                <h1 className="text-xl font-bold">Date of birth</h1>
              </div>
              <div className="mt-3 border-1 border-[#222222] rounded-lg p-5">
                <input
                  className="text-[16px] w-full border-none outline-none placeholder-text-[16px]"
                  type="date"
                  placeholder="Bithdate"
                />
              </div>
              <div className="leading-snug mt-1">
                <span className="text-sm  text-[#6a6a6a] ">
                  To sign up, you need to be at least 18. Your birthday won’t be
                  shared with other people who use Airbnb.
                </span>
              </div>

              <div className="mt-5">
                <h1 className="text-xl font-bold">Password</h1>
              </div>
              <div className="mt-3 border border-[#222222] rounded-lg p-5 flex items-center justify-between gap-3">
                <input
                  className="text-[16px] w-full border-none outline-none placeholder:text-[16px]"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                />
                <button
                  type="button"
                  className="underline text-sm font-bold"
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <div className="box-border w-full flex-1 text-sm mt-5 text-[#222222]">
                <span className="text-sm text-[#222222]">By selecting</span>
                <span className="text-sm text-[#222222] font-bold">
                  {" "}
                  Agree and continue,
                </span>
                <span className="text-sm text-[#222222]">
                  {" "}
                  I agree to Airbnb’s{" "}
                </span>
                <span className="text-sm text-[rgb(0,76,196)] underline">
                  {" "}
                  Terms of Service{" "}
                </span>
                <span className="text-sm text-[#222222]"> , </span>
                <span className="text-sm text-[rgb(0,76,196)] underline">
                  Payments Terms of Service{" "}
                </span>
                <span className="text-sm text-[#222222]"> , and </span>
                <span className="text-sm text-[rgb(0,76,196)] underline">
                  Nondiscrimination Policy{" "}
                </span>
                <span className="text-sm text-[#222222]">
                  {" "}
                  , and acknowledge the{" "}
                </span>
                <span className="text-sm text-[rgb(0,76,196)] underline">
                  Privacy Policy{" "}
                </span>
                <span className="text-sm text-[#222222]"> . </span>
              </div>
              <button className="mt-3 w-full p-4 text-[16px] text-white font-bold bg-[#FF385C] rounded-lg text-center mb-5">
                Agree and continue
              </button>
              <div className="w-full box-border break-words border-t border-[#DDDDDD]">
                <span className="box-border block p-2 mt-3 break-words text-sm ">
                  Airbnb will send you members-only deals, inspiration,
                  marketing emails, and push notifications. You can opt out of
                  receiving these at any time in your account settings or
                  directly from the marketing notification.
                </span>
              </div>
              <div className="mt-3 mb-3 flex items-center">
                <input
                  type="checkbox"
                  className="border-[#222222] border-1 h-[25px] w-[25px] rounded-lg"
                />
                <span className="text-sm ml-5">
                  I don’t want to receive marketing messages from Airbnb.
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Modal;
