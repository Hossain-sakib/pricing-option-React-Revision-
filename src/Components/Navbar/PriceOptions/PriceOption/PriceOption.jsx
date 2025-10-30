import React from "react";
import Features from "../Features/Features";

const PriceOption = ({ option }) => {
  const { name, price, image, features, duration } = option;
  return (
    <div className="flex flex-col p-8 text-center text-black  bg-amber-300 border-4 border-white rounded-2xl space-y-4">
      <img className="rounded-xl" src={image} alt="" />
      <h2>
        <span className="text-3xl font-bold">{price}$</span>
        <span className="text-sm">{duration}</span>
      </h2>
      <h4 className="text-xl font-semibold">{name}</h4>
      <div className="flex-grow">
        <Features features={features}></Features>
      </div>
      <button className="btn w-full mt-4">Purchase Now</button>
    </div>
  );
};

export default PriceOption;
