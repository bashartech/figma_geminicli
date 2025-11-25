
import React from 'react';

const Team = () => {
  const imgRectangle33 = "https://www.figma.com/api/mcp/asset/a135974a-1e3b-4f57-a701-6f10fe12ee4b";
  const imgImage1 = "https://www.figma.com/api/mcp/asset/dc8dca06-236e-48e5-b56c-afe4a5c6ef64";
  const imgDownload1 = "https://www.figma.com/api/mcp/asset/b1b9a22a-b48c-4920-8881-c4b9c0704b50";
  const img1301303823BlackWomanBlackWomanHdPngTransparentPng1 = "https://www.figma.com/api/mcp/asset/a2c0a8c7-dd81-45d7-9068-2a188c85ec51";
  const imgGroup10 = "https://www.figma.com/api/mcp/asset/e3fa013b-5d2d-4a3c-a887-1e6397cfb7fb";
  const imgGroup11 = "https://www.figma.com/api/mcp/asset/1fa16dea-332e-4876-b83f-b7d83398feb5";
  const imgGroup12 = "https://www.figma.com/api/mcp/asset/daadf133-0a00-4968-95ce-d8797fab9fe4";

  const teamMembers = [
    {
      image: imgDownload1,
      name: "Machine Learning",
      title: "In publishing",
    },
    {
      image: imgImage1,
      name: "Machine Learning",
      title: "In publishing",
    },
    {
      image: img1301303823BlackWomanBlackWomanHdPngTransparentPng1,
      name: "Machine Learning",
      title: "In publishing",
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl text-white font-medium">Team</h2>
          <h3 className="text-5xl text-white font-semibold">
            Our Certified <span className="text-green-400">Scientists</span> With Smart Solutions
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-[#1b1b1b] p-8 text-center">
              <div className="relative h-96 mb-8">
                <img src={imgRectangle33} alt="" className="absolute inset-0 w-full h-full object-cover" />
                <img src={member.image} alt={member.name} className="absolute inset-0 w-full h-full object-contain" />
              </div>
              <h4 className="text-2xl text-white font-medium">{member.name}</h4>
              <p className="text-lg text-white mb-4">{member.title}</p>
              <div className="flex justify-center space-x-4">
                <img src={imgGroup10} alt="" />
                <img src={imgGroup11} alt="" />
                <img src={imgGroup12} alt="" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
