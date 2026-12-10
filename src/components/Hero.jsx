import React from "react";
import Button from "../UI/Button";
import office from "../assets/images/office.jpg"

export default function Hero() {
  return (
    <section>
      <div className=" h-120 relative">
        <img
          className="object-cover h-full w-screen"
          src={office}
          alt="hero image"
        />
        <div className="flex absolute  top-20 items-center justify-between  gap-10  text-white w-full ">
          <div className="text-9xl  bg-gray-400/30 px-3 ml-5">&lsaquo;</div>
          <div className="ml-60 mr-auto">
            <h1 className="text-5xl/18 font-semibold ">
              We help Business grow <br /> and innovate
            </h1>
            <div>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              <br /> Commodi enim, excepturi
            </div>

            <div className=" flex gap-3 items-center mt-5">
              <div className=" bg-green-400 text-sm rounded-full uppercase px-10 py-3 :hover cursor-pointer">
               read more
              </div>
              <Button />
            </div>
          </div>
          <div className="text-9xl  bg-green-400 px-3 mr-5">&rsaquo;</div>
        </div>
      </div>
    </section>
  );
}
