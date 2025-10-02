import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Save, Plus, X, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AdminPanelProps {
  onClose: () => void;
  onSave: (data: any) => void;
  currentData: {
    teacher: any;
    classes: any[];
    gallery: any[];
    contact: any;
  };
}

const AdminPanel = ({ onClose, onSave, currentData }: AdminPanelProps) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("teacher");
  
  // Teacher data state
  const [teacherData, setTeacherData] = useState({
    name: currentData.teacher?.name || "Ms. Sarah Johnson",
    bio: currentData.teacher?.bio || "A passionate educator dedicated to helping students master the essential skills of typing and shorthand.",
    photo: currentData.teacher?.photo || null,
    achievements: currentData.teacher?.achievements || [
      "Certified Professional Instructor",
      "15+ Years Experience", 
      "500+ Students Trained",
      "Excellence in Teaching Award"
    ],
    skills: currentData.teacher?.skills || ["Touch Typing", "Shorthand", "Stenography", "Speed Writing", "Document Formatting"]
  });

  // Gallery data state
  const [galleryData, setGalleryData] = useState(
    currentData.gallery || [
      { title: "Typing Class in Session", description: "Students practicing touch typing techniques", src: null },
      { title: "Shorthand Training", description: "Learning stenography and rapid note-taking", src: null }
    ]
  );

  // Contact data state
  const [contactData, setContactData] = useState({
    phone: currentData.contact?.phone || "+91 98765 43210",
    email: currentData.contact?.email || "info@typingacademy.com",
    address: currentData.contact?.address || "123 Education Street, Learning District, City - 123456",
    hours: currentData.contact?.hours || "Monday - Saturday: 9:00 AM - 6:00 PM"
  });

  // Classes data state
  const [classesData, setClassesData] = useState(
    currentData.classes || [
      {
        title: "Professional Typing",
        description: "Learn touch typing with speed and accuracy. Master all keyboard layouts and techniques.",
        features: ["Touch Typing", "Speed Building", "Accuracy Training", "Professional Documents"],
        duration: "3 Months",
        students: "15-20"
      },
      {
        title: "Shorthand Mastery", 
        description: "Master the art of stenography and rapid note-taking for professional environments.",
        features: ["Teeline Shorthand", "Pitman Method", "Speed Writing", "Professional Reporting"],
        duration: "6 Months",
        students: "10-15"
      }
    ]
  );

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, type: string, index?: number) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string;
      
      if (type === "teacher") {
        setTeacherData(prev => ({ ...prev, photo: imageUrl }));
      } else if (type === "gallery" && index !== undefined) {
        setGalleryData(prev => prev.map((item, i) => 
          i === index ? { ...item, src: imageUrl } : item
        ));
      }
    };
    reader.readAsDataURL(file);
  };

  const addGalleryItem = () => {
    setGalleryData(prev => [...prev, {
      title: "New Class Photo",
      description: "Add description here",
      src: null
    }]);
  };

  const removeGalleryItem = (index: number) => {
    setGalleryData(prev => prev.filter((_, i) => i !== index));
  };

  const addAchievement = () => {
    setTeacherData(prev => ({
      ...prev,
      achievements: [...prev.achievements, "New Achievement"]
    }));
  };

  const addSkill = () => {
    setTeacherData(prev => ({
      ...prev,
      skills: [...prev.skills, "New Skill"]
    }));
  };

  const handleSave = () => {
    const data = {
      teacher: teacherData,
      gallery: galleryData,
      contact: contactData,
      classes: classesData
    };
    
    onSave(data);
    toast({
      title: "Changes Saved!",
      description: "Your website content has been updated successfully.",
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-elegant max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold text-foreground">Website Admin Panel</h2>
          <div className="flex gap-2">
            <Button onClick={handleSave} className="bg-primary text-primary-foreground">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
            <Button variant="outline" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="teacher">Teacher Info</TabsTrigger>
              <TabsTrigger value="classes">Classes</TabsTrigger>
              <TabsTrigger value="gallery">Gallery</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
            </TabsList>

            <TabsContent value="teacher" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Teacher Information</CardTitle>
                  <CardDescription>Update teacher profile and details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="teacherName">Teacher Name</Label>
                      <Input
                        id="teacherName"
                        value={teacherData.name}
                        onChange={(e) => setTeacherData(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="teacherPhoto">Teacher Photo</Label>
                      <Input
                        id="teacherPhoto"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, "teacher")}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="teacherBio">Biography</Label>
                    <Textarea
                      id="teacherBio"
                      value={teacherData.bio}
                      onChange={(e) => setTeacherData(prev => ({ ...prev, bio: e.target.value }))}
                      rows={3}
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label>Achievements</Label>
                      <Button size="sm" onClick={addAchievement}>
                        <Plus className="w-4 h-4 mr-1" />
                        Add
                      </Button>
                    </div>
                    {teacherData.achievements.map((achievement, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <Input
                          value={achievement}
                          onChange={(e) => {
                            const newAchievements = [...teacherData.achievements];
                            newAchievements[index] = e.target.value;
                            setTeacherData(prev => ({ ...prev, achievements: newAchievements }));
                          }}
                        />
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => {
                            const newAchievements = teacherData.achievements.filter((_, i) => i !== index);
                            setTeacherData(prev => ({ ...prev, achievements: newAchievements }));
                          }}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label>Skills</Label>
                      <Button size="sm" onClick={addSkill}>
                        <Plus className="w-4 h-4 mr-1" />
                        Add
                      </Button>
                    </div>
                    {teacherData.skills.map((skill, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <Input
                          value={skill}
                          onChange={(e) => {
                            const newSkills = [...teacherData.skills];
                            newSkills[index] = e.target.value;
                            setTeacherData(prev => ({ ...prev, skills: newSkills }));
                          }}
                        />
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => {
                            const newSkills = teacherData.skills.filter((_, i) => i !== index);
                            setTeacherData(prev => ({ ...prev, skills: newSkills }));
                          }}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="gallery" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Class Gallery</CardTitle>
                      <CardDescription>Add, edit, or remove class photos</CardDescription>
                    </div>
                    <Button onClick={addGalleryItem}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Photo
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {galleryData.map((item, index) => (
                    <div key={index} className="border border-border rounded-lg p-4 space-y-4">
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium">Photo {index + 1}</h4>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => removeGalleryItem(index)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Title</Label>
                          <Input
                            value={item.title}
                            onChange={(e) => {
                              const newGallery = [...galleryData];
                              newGallery[index].title = e.target.value;
                              setGalleryData(newGallery);
                            }}
                          />
                        </div>
                        <div>
                          <Label>Upload Photo</Label>
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageUpload(e, "gallery", index)}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label>Description</Label>
                        <Input
                          value={item.description}
                          onChange={(e) => {
                            const newGallery = [...galleryData];
                            newGallery[index].description = e.target.value;
                            setGalleryData(newGallery);
                          }}
                        />
                      </div>
                      
                      {item.src && (
                        <div className="mt-2">
                          <img 
                            src={item.src} 
                            alt={item.title}
                            className="w-32 h-24 object-cover rounded border"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="contact" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>Update contact details and location</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={contactData.phone}
                        onChange={(e) => setContactData(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        value={contactData.email}
                        onChange={(e) => setContactData(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Textarea
                      id="address"
                      value={contactData.address}
                      onChange={(e) => setContactData(prev => ({ ...prev, address: e.target.value }))}
                      rows={2}
                    />
                  </div>

                  <div>
                    <Label htmlFor="hours">Operating Hours</Label>
                    <Input
                      id="hours"
                      value={contactData.hours}
                      onChange={(e) => setContactData(prev => ({ ...prev, hours: e.target.value }))}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="classes" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Class Information</CardTitle>
                  <CardDescription>Update course details and descriptions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {classesData.map((classItem, index) => (
                    <div key={index} className="border border-border rounded-lg p-4 space-y-4">
                      <h4 className="font-medium">Class {index + 1}</h4>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Class Title</Label>
                          <Input
                            value={classItem.title}
                            onChange={(e) => {
                              const newClasses = [...classesData];
                              newClasses[index].title = e.target.value;
                              setClassesData(newClasses);
                            }}
                          />
                        </div>
                        <div>
                          <Label>Duration</Label>
                          <Input
                            value={classItem.duration}
                            onChange={(e) => {
                              const newClasses = [...classesData];
                              newClasses[index].duration = e.target.value;
                              setClassesData(newClasses);
                            }}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label>Description</Label>
                        <Textarea
                          value={classItem.description}
                          onChange={(e) => {
                            const newClasses = [...classesData];
                            newClasses[index].description = e.target.value;
                            setClassesData(newClasses);
                          }}
                          rows={2}
                        />
                      </div>

                      <div>
                        <Label>Students</Label>
                        <Input
                          value={classItem.students}
                          onChange={(e) => {
                            const newClasses = [...classesData];
                            newClasses[index].students = e.target.value;
                            setClassesData(newClasses);
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;