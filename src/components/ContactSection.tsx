import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Mail, Clock } from "lucide-react";

interface ContactSectionProps {
  data?: {
    phone: string;
    email: string;
    address: string;
    hours: string;
  };
}

const ContactSection = ({ data }: ContactSectionProps) => {
  const contactData = data || {
    phone: "+91 888868351",
    email: "info.globaltyping@gmail.com", 
    address: " Mukhed Road Jamb BK TQ Mukhed Dist Nanded",
    hours: "Monday - Saturday: 9:00 AM - 8:00 PM"
  };

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone Number",
      info: contactData.phone,
      description: "Call us during business hours"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Location",
      info: contactData.address,
      description: "Easily accessible by public transport"
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      info: contactData.email,
      description: "We'll respond within 24 hours"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Class Hours",
      info: contactData.hours,
      description: "Flexible scheduling available"
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-primary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Ready to start your journey? Contact us today to learn more about our courses and enrollment process.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((contact, index) => (
            <Card key={index} className="border-0 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-accent">{contact.icon}</div>
                  <CardTitle className="text-lg text-white">{contact.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-white mb-1">{contact.info}</p>
                <p className="text-sm text-white/70">{contact.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
        
        </div>
      </div>
    </section>
  );
};

export default ContactSection;