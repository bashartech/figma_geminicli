
import React from 'react';

const Pricing = () => {
  const imgEllipse11 = "https://www.figma.com/api/mcp/asset/35b64045-ee13-4677-b70c-ecd0ac15ecb9";
  const imgEllipse12 = "https://www.figma.com/api/mcp/asset/b1adbdb6-2f35-451f-ae99-8d4565ddb887";

  const plans = [
    {
      name: "Premium",
      price: "2.99",
      features: [
        "In publishing and graphic",
        "In publishing and graphic",
        "In publishing and graphic",
        "In publishing and graphic",
      ],
    },
    {
      name: "Premium",
      price: "2.99",
      features: [
        "In publishing and graphic",
        "In publishing and graphic",
        "In publishing and graphic",
        "In publishing and graphic",
      ],
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl text-white font-medium">Pricing Plan</h2>
          <h3 className="text-5xl text-white font-semibold">
            Our <span className="text-green-400">Pricing Plan</span>
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className="bg-black p-8 rounded-tl-[50px] rounded-br-[50px]">
              <div className="text-center mb-8">
                <img src={imgEllipse11} alt="" className="h-24 w-24 mx-auto mb-4" />
                <h4 className="text-2xl text-white font-medium">{plan.name}</h4>
                <p className="text-5xl text-white font-semibold">{plan.price}</p>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-lg text-white">
                    <img src={imgEllipse12} alt="" className="h-5 w-5 mr-4" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="text-center">
                <a href="#" className="text-2xl text-white font-medium">Get A queta</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
