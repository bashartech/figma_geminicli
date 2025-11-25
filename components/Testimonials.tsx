
import React from 'react';

const Testimonials = () => {
  const imgEllipse10 = "https://www.figma.com/api/mcp/asset/1872f745-62a4-441f-9798-e74eb1001d77";
  const imgEllipse22 = "https://www.figma.com/api/mcp/asset/c92fac22-5685-4391-9579-2e59842b0e76";
  const imgGroup1707486119 = "https://www.figma.com/api/mcp/asset/dcf928ab-3e34-4eb6-98e3-9145ff06b048";

  const testimonials = [
    {
      avatar: imgEllipse22,
      text: "In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document.",
    },
    {
      avatar: imgEllipse10,
      text: "In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document.",
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl text-white font-medium">Testimonial</h2>
          <h3 className="text-5xl text-white font-semibold">
            Succour The <span className="text-green-400">Customer Better</span>
          </h3>
          <p className="text-lg text-white max-w-2xl mx-auto mt-4">
            In publishing and graphic design, Lorem ipsum is a placeholder text commonly .
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-black p-8 rounded-tl-[50px] rounded-br-[50px]">
              <img src={imgGroup1707486119} alt="" className="mb-4" />
              <p className="text-lg text-white mb-8">{testimonial.text}</p>
              <img src={testimonial.avatar} alt="" className="h-20 w-20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
