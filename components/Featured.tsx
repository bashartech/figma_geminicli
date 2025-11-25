
import React from 'react';

const Featured = () => {
  const imgRectangle31 = "https://www.figma.com/api/mcp/asset/ef4ee3ae-efb0-4526-92f3-ccba0d59148d";

  return (
    <section className="bg-black py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap -mx-4 items-center">
          <div className="w-full lg:w-1/2 px-4">
            <img src={imgRectangle31} alt="" className="w-full h-auto" />
          </div>
          <div className="w-full lg:w-1/2 px-4 mt-8 lg:mt-0 text-center lg:text-left">
            <h3 className="text-4xl md:text-5xl text-white font-semibold leading-tight">
              Artificial Intelligence Is The New Big Thing In <span className="text-green-400">Technology</span>
            </h3>
            <a href="#featured-more" className="inline-block mt-8 text-lg text-white border border-white rounded-full px-8 py-3 hover:bg-white hover:text-black transition-colors">
              Click Here
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Featured;
