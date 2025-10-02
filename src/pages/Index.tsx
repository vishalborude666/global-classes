import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import TeacherSection from "@/components/TeacherSection";
import ClassesSection from "@/components/ClassesSection";
import GallerySection from "@/components/GallerySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import VisitCounter from "@/components/VisitCounter";
import { useAdminData } from "@/hooks/useAdminData";
import ClassesBanner from "@/components/classbanner";

const Index = () => {
  const { data } = useAdminData();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Teacher Access Button */}
      <div className="fixed top-4 right-4 z-40">
        <Button
          asChild
          variant="outline"
          size="sm"
          className="bg-card/90 backdrop-blur-sm border-border hover:bg-accent"
        >
          {/* <Link to="/teacher-dashboard">
            <GraduationCap className="w-4 h-4 mr-2" />
            Teacher
          </Link> */}
        </Button>
      </div>

      {/* Visit Counter */}
      <VisitCounter />

      {/* <HeroSection /> */}
      <TeacherSection data={data.teacher} />
    <ClassesBanner />
      <ClassesSection data={data.classes} />
      
      {/* Registration CTA Section */}
      <section className="py-16 px-4 bg-secondary/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Take the first step towards mastering typing and shorthand skills
          </p>
          <Button 
            onClick={() => navigate('/register')}
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-12 py-6 text-xl shadow-elegant"
          >
            Register Now
          </Button>
        </div>
      </section>
      
      <GallerySection data={data.gallery} />
      <ContactSection data={data.contact} />
      <Footer />
    </div>
  );
};

export default Index;
