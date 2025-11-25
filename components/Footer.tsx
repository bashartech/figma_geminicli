
import React from 'react';

const Footer = () => {
  const imgGroup10 = "https://www.figma.com/api/mcp/asset/e3fa013b-5d2d-4a3c-a887-1e6397cfb7fb";
  const imgGroup11 = "https://www.figma.com/api/mcp/asset/1fa16dea-332e-4876-b83f-b7d83398feb5";
  const imgGroup12 = "https://www.figma.com/api/mcp/asset/daadf133-0a00-4968-95ce-d8797fab9fe4";
  const imgArrow14 = "https://www.figma.com/api/mcp/asset/b90509a5-82f5-41fa-b889-b9d986f384a4";

  return (
    <footer className="bg-[#151515] py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#a1a1a1] h-[6px] w-full mb-8" />
        <div className="flex flex-wrap justify-between items-center">
          <div className="flex space-x-4">
            <img src={imgGroup10} alt="" />
            <img src={imgGroup11} alt="" />
            <img src={imgGroup12} alt="" />
          </div>
          <div className="flex space-x-8">
            <a href="#" className="text-lg text-gray-400">Home</a>
            <a href="#" className="text-lg text-gray-400">About</a>
            <a href="#" className="text-lg text-gray-400">Service</a>
            <a href="#" className="text-lg text-gray-400">Contact</a>
            <a href="#" className="text-lg text-gray-400">Plan</a>
          </div>
        </div>
        <div className="text-center text-gray-400 mt-8">
          <p>Copy right ,2023, All Right,Recover, Powerd by Asif</p>
        </div>
        <div className="bg-white h-[58px] w-[56px] ml-auto">
          <img src={imgArrow14} alt="" className="mx-auto mt-4" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
