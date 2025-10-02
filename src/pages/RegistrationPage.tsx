import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import RegistrationForm from "@/components/RegistrationForm";

const RegistrationPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header with back button */}
      <div className="bg-primary text-primary-foreground py-6 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link to="/" className="text-primary-foreground hover:text-primary-foreground/80">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <h1 className="text-2xl font-bold">Student Registration</h1>
        </div>
      </div>

      {/* Registration Form */}
      <RegistrationForm />
    </div>
  );
};

export default RegistrationPage;