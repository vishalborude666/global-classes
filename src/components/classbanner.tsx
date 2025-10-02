import React from "react";
import classesBanner from "../assets/photo1.png"; // सही path

const ClassesBanner: React.FC = () => {
  return (
    <section className="w-full">
      <div className="relative w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[500px]">
        <img
          src={classesBanner}
          alt="Classes Banner"
          className="w-full h-full object-cover rounded-b-2xl"
        />
       
      </div>
    </section>
  );
};

export default ClassesBanner;
