import { Button } from "@/components/ui/button";
import classesBanner from "@/assets/classes-banner.png"; // updated banner image

const HeroSection = () => {
  return (
    <section className="relative w-full flex items-center justify-center overflow-hidden">
      {/* Banner Image */}
      <img
        src={classesBanner}
        alt="Classes Banner"
        className="w-full h-auto object-cover max-h-[100vh] sm:max-h-[70vh] md:max-h-[60vh]"
      />

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
      

        
        {/* Call-to-action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        
         
        </div>
        
      </div>
      
    </section>
  );
};

export default HeroSection;
