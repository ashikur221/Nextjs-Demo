import Link from "next/link";
import React from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
const NotFound = () => {
  return (
    <div className="bg-black">
      <div className="boxShadow px-10 w-full flex items-center flex-col justify-center pb-[50px] rounded-xl">
        <img
          src="https://i.ibb.co/nP1Cngw/Error-Server-1.png"
          alt="illustration"
          className="w-full lg:w-[500px]"
        />
        <h1 className="text-[#1C3177] dark:text-blue-600 text-[1.8rem] sm:text-[2.5rem] font-[800] mt-3 w-full lg:w-[55%] text-center">
          Thunder 404{" "}
        </h1>

        <Link href="/">
          <button className="py-3 px-6 sm:px-8 dark:bg-slate-800 dark:border-slate-700 dark:text-[#abc2d3] rounded-full bg-[#fff] text-[#1C3177] border border-[#1C3177] mt-4 flex items-center gap-[10px]">
            <FaArrowLeftLong /> Back to home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
