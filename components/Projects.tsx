
import React from 'react';

const Projects = () => {
  const imgRectangle49 = "https://www.figma.com/api/mcp/asset/778b77fc-223d-48a0-888e-ad2292b06837";
  const imgRectangle48 = "https://www.figma.com/api/mcp/asset/4448baa0-b477-4e27-82b5-9690b94e0b7c";
  const imgArrow13 = "https://www.figma.com/api/mcp/asset/d2e987bc-91dc-47df-a611-f93c7210a18a";
  const imgImage8 = "https://www.figma.com/api/mcp/asset/fe746675-10d5-474a-bc2e-9f5361c344f4";

  const projects = [
    {
      image: imgImage8,
      title: "Testimonial",
      description: "In publishing and graphic design, Lorem ipsum is a placeholder text commonly .",
    },
    {
      image: imgRectangle48,
      title: "Testimonial",
      description: "In publishing and graphic design, Lorem ipsum is a placeholder text commonly .",
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl text-white font-medium">Projects</h2>
          <h3 className="text-5xl text-white font-semibold">
            Our <span className="text-green-400">Projects</span>
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="flex">
              <div className="w-1/3">
                <div className="relative h-64">
                  <img src={imgRectangle49} alt="" className="absolute inset-0 w-full h-full object-cover" />
                  <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-contain" />
                </div>
              </div>
              <div className="w-2/3 pl-8">
                <h4 className="text-2xl text-white font-medium mb-2">{project.title}</h4>
                <p className="text-lg text-white mb-4">{project.description}</p>
                <a href="#" className="text-lg text-white flex items-center">
                  Services <img src={imgArrow13} alt="" className="ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
