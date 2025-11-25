
import React from 'react';

const Faq = () => {
  const imgRectangle63 = "https://www.figma.com/api/mcp/asset/ec7dfabd-d85b-408b-95a7-02c95bd1cf98";
  const imgRectangle64 = "https://www.figma.com/api/mcp/asset/0ff3c488-9e01-4e84-b26a-46fd54108bc1";
  const imgGroup1707486110 = "https://www.figma.com/api/mcp/asset/754b7e33-850e-4553-8cc6-1ec91f9e7ae5";

  const faqs = [
    "1. What is Lorem Ipsum?",
    "1. What is Lorem Ipsum?",
    "1. What is Lorem Ipsum?",
    "1. What is Lorem Ipsum?",
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap -mx-4 items-center">
          <div className="w-full lg:w-1/2 px-4">
            <h2 className="text-2xl text-white font-medium">FAQ</h2>
            <h3 className="text-5xl text-white font-semibold leading-tight mb-4">
              How Are Robots <span className="text-green-400">Enhansing</span> Health Care
            </h3>
            <p className="text-lg text-white mb-8">
              In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document.
            </p>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-green-400 rounded-[20.503px] p-4 flex justify-between items-center">
                  <p className="text-2xl text-white font-medium">{faq}</p>
                  <img src={imgGroup1707486110} alt="" />
                </div>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-1/2 px-4 mt-12 lg:mt-0">
            <div className="relative h-[473px] w-[511px]">
              <img src={imgRectangle63} alt="" className="absolute inset-0 w-full h-full" />
              <img src={imgRectangle64} alt="" className="absolute top-[42px] left-[60px] h-[451px] w-[419.334px] rounded-br-[37.983px] rounded-tl-[37.983px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
