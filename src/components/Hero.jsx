import React from "react";

const Hero = () => {
  return (
    <div className="h-[80vh] w-full mt-10 flex">
      <div className="h-full w-[50%]">
        <h1 className="text-4xl font-bold mx-36 mt-20 mb-3">Yuji Itadori</h1>
        <h4 className="mx-36">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos voluptatum quis veniam dolorum rerum blanditiis nemo, distinctio obcaecati eaque consectetur eius, culpa asperiores? Quis natus nisi praesentium voluptatibus incidunt in.
          Autem laudantium expedita recusandae impedit molestias nulla deserunt dignissimos, ad quae provident error animi quod. Soluta ratione sapiente beatae expedita aspernatur odit excepturi dignissimos, eius tempora earum, nostrum, pariatur asperiores.
          Fugiat omnis sit perspiciatis eos voluptas perferendis unde sapiente optio nisi vitae nihil, aut ut aliquid? Quis aperiam nihil blanditiis soluta earum saepe rem alias commodi necessitatibus, molestias fugiat a?
          Consequatur earum reprehenderit, est aliquam labore omnis vero sit corrupti asperiores aspernatur provident illo totam autem? Reprehenderit perferendis, totam praesentium alias, asperiores sequi inventore esse sint similique in, omnis rerum.0
        </h4>
      </div>

      <div className="h-full w-[50%] p-12 flex items-center justify-center">
       
        <div className="group h-[80%] w-[80%] flex justify-center items-center">
         
          <div
            className="
              h-full w-full
              p-1.5
              rounded-3xl
              bg-[conic-gradient(from_var(--rotate),black,black,black,#f40689,black)]
              
              transition-transform duration-500
              scale-100
              group-hover:scale-[1.1]
              group-hover:animate-[borderAnimation_2s_linear_infinite]
            "
          >
            <div className="h-full w-full bg-black rounded-[1.3rem] overflow-hidden">
              <img
                className="h-full w-full object-cover"
                src="https://i.pinimg.com/736x/6e/9e/15/6e9e154a488eb7dc3590faa2d0ea01ef.jpg"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
