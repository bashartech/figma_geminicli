
import React from 'react';

const Hero = () => {
  const imgRectangle2 = "https://www.figma.com/api/mcp/asset/2ac2cbcc-a65a-497b-a0fa-cdb7df59207e";
  const imgArrow1 = "https://www.figma.com/api/mcp/asset/7f12608b-7524-4c85-ab40-701bcc109767";
  const imgArrow2 = "https://www.figma.com/api/mcp/asset/41a3d0f2-0795-4b31-b945-661cbd4afafb";
  const imgEllipse1 = "https://www.figma.com/api/mcp/asset/9f8e09e3-bc52-48ce-8501-2fae4d64dffa";
  const imgImage5 = "https://www.figma.com/api/mcp/asset/c1110659-5f07-4442-aceb-4236d3b12763";

  return (
    <section id="home" className="relative pt-48 pb-32">
      <div className="absolute h-[521px] left-[756px] top-[232px] w-[634.115px] hidden lg:block">
        <div className="absolute inset-[-17.52%_-14.4%]">
          <img alt="" className="block max-w-none size-full" src={imgRectangle2} />
        </div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap -mx-4">
          <div className="w-full lg:w-1/2 px-4">
            <div className="text-white text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
                Let’s Horizon
              </h1>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
                <span className="text-green-400">Robotics </span>
                <span>Handle It,</span>
              </h1>
              <p className="text-lg mb-8 max-w-xl mx-auto lg:mx-0">
                In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document.
              </p>
              <div className="flex items-center justify-center lg:justify-start">
                <a href="#learn-more" className="flex items-center text-lg text-white group">
                  <div className="relative size-[70px] mr-4">
                    <img alt="" className="absolute inset-0" src={imgEllipse1} />
                    <img alt="" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" src={imgArrow2} />
                  </div>
                  <span>Learn More</span>
                  <img alt="" className="ml-2 transition-transform group-hover:translate-x-2" src={imgArrow1} />
                </a>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 px-4 flex items-center justify-center mt-12 lg:mt-0">
            <div className="h-[613.935px] w-[440px] hidden lg:block">
              <div className="h-full w-full relative">
                <img alt="" className="absolute h-[124.86%] left-[-20.71%] max-w-none top-[-24.86%] w-[240.96%]" src={imgImage5} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
