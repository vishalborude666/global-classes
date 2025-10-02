import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Keyboard, PenTool, Clock, Users, IndianRupee, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

interface ClassesSectionProps {
  data?: Array<{
    title: string;
    description: string;
    features: string[];
    duration: string;
    students: string;
    fees?: string;
    timings?: string[];
  }>;
}

const ClassesSection = ({ data }: ClassesSectionProps) => {
  const defaultClasses = [
    {
      title: "Professional Typing",
      description: "Learn touch typing with speed and accuracy. Master all keyboard layouts and techniques.",
      features: ["Touch Typing", "Speed Building", "Accuracy Training", "Professional Documents"],
      duration: "3 Months",
      students: "15-20",
      fees: "₹3,500",
      timings: ["9:00 AM - 11:00 AM", "2:00 PM - 4:00 PM", "6:00 PM - 8:00 PM"]
    },
    {
      title: "Shorthand Mastery",
      description: "Master the art of stenography and rapid note-taking for professional environments.",
      features: ["Teeline Shorthand", "Pitman Method", "Speed Writing", "Professional Reporting"],
      duration: "6 Months",
      students: "10-15",
      fees: "₹5,500",
      timings: ["10:00 AM - 12:00 PM", "3:00 PM - 5:00 PM"]
    }
  ];

  const classes = data?.map((classItem, index) => ({
    ...classItem,
    icon: index === 0 ? 
      <Keyboard className="h-8 w-8 text-primary" /> : 
      <PenTool className="h-8 w-8 text-primary" />
  })) || defaultClasses.map((classItem, index) => ({
    ...classItem,
    icon: index === 0 ? 
      <Keyboard className="h-8 w-8 text-primary" /> : 
      <PenTool className="h-8 w-8 text-primary" />
  }));

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="bg-gradient-primary bg-clip-text text-transparent">Classes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive courses designed to build professional skills with hands-on training and expert guidance.
          </p>
        </div>

        <div className="space-y-12">
          {classes.map((classItem, index) => (
            <Card key={index} className="shadow-soft hover:shadow-elegant transition-all duration-300 border-0 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <div className="flex items-start gap-4 mb-4">
                      {classItem.icon}
                      <div>
                        <CardTitle className="text-3xl font-bold text-foreground mb-2">
                          {classItem.title}
                        </CardTitle>
                        <CardDescription className="text-lg text-muted-foreground">
                          {classItem.description}
                        </CardDescription>
                      </div>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-3 mb-6">
                      {classItem.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="text-sm font-medium text-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Batch Timings */}
                    {classItem.timings && (
                      <div className="mb-6">
                        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          Available Batch Timings:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {classItem.timings.map((timing, timingIndex) => (
                            <Badge key={timingIndex} variant="outline" className="text-sm">
                              {timing}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    <Card className="border-2 border-primary/20 bg-primary/5">
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 text-foreground">
                            <Clock className="h-5 w-5 text-primary" />
                            <div>
                              <span className="font-semibold">Duration: </span>
                              <span>{classItem.duration}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3 text-foreground">
                            <Users className="h-5 w-5 text-primary" />
                            <div>
                              <span className="font-semibold">Batch Size: </span>
                              <span>{classItem.students} students</span>
                            </div>
                          </div>

                          {classItem.fees && (
                            <div className="flex items-center gap-3 text-foreground">
                              <IndianRupee className="h-5 w-5 text-primary" />
                              <div>
                                <span className="font-semibold">Course Fee: </span>
                                <span className="text-lg font-bold text-primary">{classItem.fees}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Button 
                      asChild 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 shadow-elegant"
                      size="lg"
                    >
                      <Link to="/register">
                        Register for {classItem.title}
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClassesSection;