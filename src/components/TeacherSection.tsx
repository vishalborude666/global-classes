import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, BookOpen, Users, Star } from "lucide-react";
import teacherPhoto from "@/assets/teacher-photo.jpg";

interface TeacherSectionProps {
  data?: {
    name: string;
    bio: string;
    photo: string | null;
    achievements: string[];
    skills: string[];
  };
}

const TeacherSection = ({ data }: TeacherSectionProps) => {
  const teacherData = data || {
    name: "Ms. Sarah Johnson",
    bio: "A passionate educator dedicated to helping students master the essential skills of typing and shorthand. With over 15 years of experience, she has successfully trained hundreds of students to achieve professional proficiency in both typing speed and shorthand accuracy.",
    photo: null,
    achievements: ["Certified Professional Instructor", "15+ Years Experience", "500+ Students Trained", "Excellence in Teaching Award"],
    skills: ["Touch Typing", "Shorthand", "Stenography", "Speed Writing", "Document Formatting"]
  };

  const achievementIcons = [
    <Award className="h-5 w-5" />,
    <BookOpen className="h-5 w-5" />,
    <Users className="h-5 w-5" />,
    <Star className="h-5 w-5" />
  ];

  const achievements = teacherData.achievements.map((text, index) => ({
    icon: achievementIcons[index] || <Award className="h-5 w-5" />,
    text
  }));

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Meet Your <span className="bg-gradient-primary bg-clip-text text-transparent">Expert Instructor</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Learn from a certified professional with years of experience in typing and shorthand training.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <Card className="shadow-elegant border-0 bg-gradient-primary p-1">
              <div className="bg-card rounded-lg p-8">
                <h3 className="text-3xl font-bold text-foreground mb-4">{teacherData.name}</h3>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  {teacherData.bio}
                </p>

                <div className="space-y-4 mb-6">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-3 text-foreground">
                      <div className="text-primary">{achievement.icon}</div>
                      <span className="font-medium">{achievement.text}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground mb-3">Specializations:</h4>
                  <div className="flex flex-wrap gap-2">
                    {teacherData.skills.map((skill, index) => (
                      <Badge key={index} className="bg-secondary text-secondary-foreground">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-2xl opacity-30 scale-110"></div>
              <img 
                src={teacherData.photo || teacherPhoto} 
                alt={`${teacherData.name} - Professional Typing and Shorthand Instructor`}
                className="relative z-10 w-80 h-80 rounded-full object-cover shadow-elegant border-4 border-white"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeacherSection;