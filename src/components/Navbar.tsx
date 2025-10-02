import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Settings, LogOut, Menu, X } from "lucide-react";

interface NavbarProps {
  showAdminButton?: boolean;
  onLogout?: () => void;
  onAdminClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ showAdminButton = false, onLogout, onAdminClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-primary text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          Global Computer Typing And Shorthand Institute
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="hover:text-gray-200">Home</Link>
          <Link to="/register" className="hover:text-gray-200">Register</Link>

          {/* Teacher Button */}
          <Link
            to="/teacher-dashboard"
            className="bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-gray-100 transition"
          >
            Teacher
          </Link>

          {/* Admin + Logout Buttons */}
          {showAdminButton && (
            <>
              <Button
                onClick={onAdminClick}
                variant="secondary"
                size="sm"
                className="bg-white/20 hover:bg-white/30 text-primary-foreground border-0"
              >
                <Settings className="h-4 w-4 mr-2" />
                Admin
              </Button>
              <Button
                onClick={onLogout}
                variant="secondary"
                size="sm"
                className="bg-white/20 hover:bg-white/30 text-primary-foreground border-0"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white p-2"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-primary px-6 pb-4 space-y-2">
          <Link to="/" className="block hover:text-gray-200">Home</Link>
          <Link to="/register" className="block hover:text-gray-200">Register</Link>
          <Link to="/about" className="block hover:text-gray-200">About</Link>
          <Link
            to="/teacher-dashboard"
            className="block bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-gray-100 transition"
          >
            Teacher
          </Link>

          {showAdminButton && (
            <>
              <Button
                onClick={onAdminClick}
                variant="secondary"
                size="sm"
                className="w-full bg-white/20 hover:bg-white/30 text-primary-foreground border-0"
              >
                <Settings className="h-4 w-4 mr-2" />
                Admin
              </Button>
              <Button
                onClick={onLogout}
                variant="secondary"
                size="sm"
                className="w-full bg-white/20 hover:bg-white/30 text-primary-foreground border-0"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
