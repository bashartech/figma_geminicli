
import React from 'react';

const About = () => {
  const imgRectangle25 = "https://www.figma.com/api/mcp/asset/5595c104-3a84-4b50-868c-f05b570ada44";
  const imgRectangle23 = "https://www.figma.com/api/mcp/asset/1b4b3aab-1600-4a8f-8549-4d2e09d5b4ac";
  const imgEllipse11 = "https://www.figma.com/api/mcp/asset/35b64045-ee13-4677-b70c-ecd0ac15ecb9";
  const imgGroup1707486116 = "https://www.figma.com/api/mcp/asset/abd7b2b6-df48-4eb8-a0c0-a43ba408b4d3";
  const imgGroup1707486117 = "https://www.figma.com/api/mcp/asset/99e3175e-bdad-4e59-8daa-d473c6419e42";

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap -mx-4 items-center">
          <div className="w-full lg:w-1/2 px-4 text-center lg:text-left">
            <h2 className="text-2xl text-white font-medium mb-2">About Us</h2>
            <h3 className="text-4xl md:text-5xl text-white font-semibold mb-4">
              Empowering <span className="text-green-400">People</span> By Keeping Them Well
            </h3>
            <p className="text-lg text-white mb-8 mx-auto lg:mx-0 max-w-xl">
              In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document.
            </p>
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row items-center sm:items-start">
                <div className="flex-shrink-0">
                  <img src={imgEllipse11} alt="" className="h-24 w-24" />
                </div>
                <div className="ml-0 sm:ml-6 mt-4 sm:mt-0">
                  <h4 className="text-2xl text-white font-medium">Machine Learning</h4>
                  <p className="text-lg text-white">
                    In publishing and graphic design, Lorem ipsum is a placeholder text commonly .
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center sm:items-start">
                <div className="flex-shrink-0">
                  <img src={imgEllipse11} alt="" className="h-24 w-24" />
                </div>
                <div className="ml-0 sm:ml-6 mt-4 sm:mt-0">
                  <h4 className="text-2xl text-white font-medium">Machine Learning</h4>
                  <p className="text-lg text-white">
                    In publishing and graphic design, Lorem ipsum is a placeholder text commonly .
                  </p>
                </div>
              </div>
            </div>
            <a href="#about-more" className="inline-block mt-8 text-lg text-white border border-white rounded-full px-8 py-3 hover:bg-white hover:text-black transition-colors">
              Click Here
            </a>
          </div>
          <div className="w-full lg:w-1/2 px-4 mt-12 lg:mt-0 hidden lg:block">
            <div className="relative">
              <img src={imgRectangle25} alt="" className="w-full h-auto" />
              <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute bg-[#1d1d1d] h-[513px] left-[118px] rounded-br-[100px] rounded-tl-[100px] top-0 w-[441px]" />
                <img alt="" className="absolute h-[454.73px] left-[137px] rounded-br-[91.495px] rounded-tl-[91.495px] top-[29px] w-[403.493px]" src={imgRectangle23} />
                <img alt="" className="absolute h-10 w-10 top-1/2 left-1/2" src={imgGroup1707486116} />
                <img alt="" className="absolute h-10 w-10 top-1/2 left-1/2" src={imgGroup1707486117} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
