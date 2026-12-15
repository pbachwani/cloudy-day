import Image from "next/image";
import React from "react";

const FullScreenLanding = () => {
  return (
    <div className="w-full h-screen relative z-2000 bg-[#36445B]">
      <div
        id="content"
        className="flex flex-col lg:flex-row w-full h-full lg:justify-between justify-center items-center lg:px-10 px-4 gap-20"
      >
        <img
          alt="Logo"
          src="/images/logo-blue.svg"
          className="w-1/2 h-auto object-contain z-200"
        />
        <div className="flex h-full items-end z-200 py-20 pr-40">
          <h1 className="font-semibold text-3xl lg:text-4xl text-[#36445B]">
            Skincare for every kind of day
          </h1>
        </div>
      </div>
      <div className="absolute inset-0 z-20 bg-linear-to-b from-transparent from-40% to-100% to-[#f5f0eb]" />
      {/* bg-linear-to-t from-transparent from-0% to-80% to-[#36445B]  */}
      <div className="absolute w-full h-screen top-0 z-10">
        <Image
          fill
          src="/images/homepage/fullscreen.jpg"
          alt=""
          className="w-screen h-full object-cover object-[5%_50%]"
        />
      </div>
    </div>
  );
};

export default FullScreenLanding;
