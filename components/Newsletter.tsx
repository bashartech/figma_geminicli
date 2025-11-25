
import React from 'react';

const Newsletter = () => {
  const imgRectangle58 = "https://www.figma.com/api/mcp/asset/ea9b7c5f-f52d-49e5-8d3d-b42ca75a8e89";
  const imgImage4 = "https://www.figma.com/api/mcp/asset/fc040537-fa4d-4723-8c70-89e6ec6c9db0";

  return (
    <section className="bg-black py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap -mx-4 items-center">
          <div className="w-full lg:w-1/2 px-4">
            <h2 className="text-2xl text-white font-medium">News Letter</h2>
            <h3 className="text-5xl text-white font-semibold leading-tight mb-8">
              Subscribe To Our <span className="text-green-400">Newsletter</span>
            </h3>
            <div className="bg-[#545454] rounded-[15px] p-2 flex">
              <input type="email" placeholder="Enter Your Message" className="bg-transparent text-white placeholder-white flex-grow" />
              <button className="text-white">Subscribe</button>
            </div>
          </div>
          <div className="w-full lg:w-1/2 px-4">
            <div className="relative h-[428px] w-[454px]">
              <img src={imgRectangle58} alt="" className="absolute inset-0 w-full h-full" />
              <img src={imgImage4} alt="" className="absolute top-[-15px] left-[35px] h-[505px] w-[586px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
