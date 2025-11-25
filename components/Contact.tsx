
import React from 'react';

const Contact = () => {
  const imgRectangle72 = "https://www.figma.com/api/mcp/asset/6ee642f2-7e7c-4aa8-98bf-90b77badb8ff";
  const imgImage7 = "https://www.figma.com/api/mcp/asset/73f21de1-d3fa-4397-b999-68c0f88b14b1";

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl text-white font-medium">Contact</h2>
          <h3 className="text-5xl text-white font-semibold leading-tight">
            Be Well Stay Calm And <span className="text-green-400">Keep In Touch</span>
          </h3>
        </div>
        <div className="flex flex-wrap -mx-4">
          <div className="w-full lg:w-1/2 px-4">
            <div className="relative h-[474px] w-[511px]">
              <img src={imgRectangle72} alt="" className="absolute inset-0 w-full h-full" />
              <img src={imgImage7} alt="" className="absolute top-[132px] left-[1px] h-[240.098px] w-[577.49px]" />
            </div>
          </div>
          <div className="w-full lg:w-1/2 px-4">
            <div className="bg-black border border-green-400 p-8">
              <form>
                <div className="flex flex-wrap -mx-4">
                  <div className="w-full md:w-1/2 px-4 mb-4">
                    <input type="text" placeholder="First Name" className="bg-[#1a1a1a] border border-[#6b6b6b] text-white p-4 w-full" />
                  </div>
                  <div className="w-full md:w-1/2 px-4 mb-4">
                    <input type="text" placeholder="Last Name" className="bg-[#1a1a1a] border border-[#6b6b6b] text-white p-4 w-full" />
                  </div>
                  <div className="w-full md:w-1/2 px-4 mb-4">
                    <input type="email" placeholder="Email" className="bg-[#1a1a1a] border border-[#6b6b6b] text-white p-4 w-full" />
                  </div>
                  <div className="w-full md:w-1/2 px-4 mb-4">
                    <input type="tel" placeholder="Phone Number" className="bg-[#1a1a1a] border border-[#6b6b6b] text-white p-4 w-full" />
                  </div>
                  <div className="w-full px-4 mb-4">
                    <textarea placeholder="Message" className="bg-[#1a1a1a] border border-[#6b6b6b] text-white p-4 w-full h-32"></textarea>
                  </div>
                  <div className="w-full px-4">
                    <button type="submit" className="text-lg text-white border border-white rounded-full px-8 py-3">
                      Submet
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
