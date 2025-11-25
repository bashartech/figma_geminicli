
import React from 'react';

const Services = () => {
  const imgRectangle9 = "https://www.figma.com/api/mcp/asset/28edc2c3-194e-453a-bb01-85e3a7668dff";
  const imgRectangle10 = "https://www.figma.com/api/mcp/asset/5b28cb0f-0b28-4319-ab3b-779a01ff487e";
  const imgRectangle12 = "https://www.figma.com/api/mcp/asset/9b481e6d-f2f1-41a2-aa2d-b36cc51f98ee";
  const imgRectangle13 = "https://www.figma.com/api/mcp/asset/3e2acfd0-39eb-45e4-8ad9-51f97097f007";
  const imgEllipse2 = "https://www.figma.com/api/mcp/asset/ce984063-226b-444b-8272-2ee195c537e9";
  const imgArrow1 = "https://www.figma.com/api/mcp/asset/7f12608b-7524-4c85-ab40-701bcc109767";

  const services = [
    {
      image: imgRectangle9,
      title: "Machine Learning",
      description: "In publishing and graphic design, Lorem ipsum is a placeholder.",
    },
    {
      image: imgRectangle10,
      title: "Machine Learning",
      description: "In publishing and graphic design, Lorem ipsum is a placeholder.",
    },
    {
      image: imgRectangle13,
      title: "Machine Learning",
      description: "In publishing and graphic design, Lorem ipsum is a placeholder.",
    },
    {
      image: imgRectangle12,
      title: "Machine Learning",
      description: "In publishing and graphic design, Lorem ipsum is a placeholder.",
    },
  ];

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl text-white font-medium">Services</h2>
          <h3 className="text-4xl md:text-5xl text-white font-semibold">
            Promising Care: <span className="text-green-400">Right At Home</span>
          </h3>
          <p className="text-lg text-white max-w-2xl mx-auto mt-4">
            In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-[#1b1b1b] p-8 flex flex-col sm:flex-row">
              <div className="w-full sm:w-1/3 mb-4 sm:mb-0">
                <img src={service.image} alt={service.title} className="w-full h-auto object-cover" />
              </div>
              <div className="w-full sm:w-2/3 sm:pl-8">
                <img src={imgEllipse2} alt="" className="h-20 w-20 mb-4" />
                <h4 className="text-2xl text-white font-medium mb-2">{service.title}</h4>
                <p className="text-lg text-white mb-4">{service.description}</p>
                <a href="#service-details" className="text-lg text-white flex items-center group">
                  Services <img src={imgArrow1} alt="" className="ml-2 transition-transform group-hover:translate-x-2" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
