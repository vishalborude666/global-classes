import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, MessageCircle, Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
  const whatsappNumber = "+918888681351"; // Replace with actual WhatsApp number
  const whatsappMessage = "Hello! I'm interested in your typing and shorthand courses.";
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[+\s-]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;
  
  const googleMapsUrl = "https://maps.google.com?q=123+Education+Street,+Learning+District,+City"; // Replace with actual location

  return (
    <footer className="bg-primary text-primary-foreground py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                <span className="text-sm">info@typingacademy.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-1" />
                <span className="text-sm">123 Education Street, Learning District, City - 123456</span>
              </div>
            </div>
          </div>

          {/* Class Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Class Hours</h3>
            <div className="flex items-start gap-3">
              <Clock className="h-4 w-4 mt-1" />
              <div className="text-sm">
                <p>Monday - Saturday</p>
                <p>9:00 AM - 6:00 PM</p>
                <p className="mt-2 text-primary-foreground/70">Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Courses */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Courses</h3>
            <ul className="space-y-2 text-sm">
              <li>• Professional Typing</li>
              <li>• Shorthand Mastery</li>
              <li>• Speed Writing</li>
              <li>• Document Formatting</li>
            </ul>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
             
              
              <Button 
                asChild
                variant="secondary"
                size="sm"
                className="w-full bg-green-600 hover:bg-green-700 text-white border-0"
              >
                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/70">
              © 2024 Professional Typing & Shorthand Institute. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Button 
                asChild
                variant="ghost"
                size="sm"
                className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/10"
              >
                <a href="#about">About</a>
              </Button>
              <Button 
                asChild
                variant="ghost"
                size="sm"
                className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/10"
              >
                <a href="#courses">Courses</a>
              </Button>
              <Button 
                asChild
                variant="ghost"
                size="sm"
                className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/10"
              >
                <a href="#contact">Contact</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;