import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { User, Phone, BookOpen, Camera } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface RegistrationData {
  id: string;
  [key: string]: any;
}

// ✅ Initial form state
const initialFormData = {
  serialNo: "",
  registerNo: "",
  admissionDate: "",
  name: "",
  fatherPhone: "",
  phone: "",
  email: "",
  aadhaar: "",
  dob: "",
  age: "",
  permanentAddress: "",
  residentialAddress: "",
  education: "",
  admissionSubject: "",
  computerSkill: "",
  gender: "",
  feesPaid: "",
  course: "",
  batch: ""
};

const RegistrationForm = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  // ✅ Photo selection
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select a photo under 5MB.",
          variant: "destructive"
        });
        return;
      }

      if (!file.type.startsWith("image/")) {
        toast({
          title: "Invalid file type",
          description: "Please select an image file.",
          variant: "destructive"
        });
        return;
      }

      setSelectedPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  // ✅ Upload photo to Supabase
  const uploadPhoto = async (): Promise<string | null> => {
    if (!selectedPhoto) return null;

    try {
      const fileExt = selectedPhoto.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("student-photos")
        .upload(filePath, selectedPhoto);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("student-photos")
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (error) {
      toast({
        title: "Photo upload failed",
        description: "Please try uploading your photo again.",
        variant: "destructive"
      });
      return null;
    }
  };

  // ✅ Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.email || !formData.course || !formData.batch) {
      toast({
        title: "Missing fields",
        description: "Please fill all required fields.",
        variant: "destructive"
      });
      return;
    }

    if (!selectedPhoto) {
      toast({
        title: "Photo required",
        description: "Please upload your photo for registration.",
        variant: "destructive"
      });
      return;
    }

    setIsUploading(true);

    try {
      const photoUrl = await uploadPhoto();
      if (!photoUrl) {
        setIsUploading(false);
        return;
      }

      // Save in Supabase Edge Function
      const { data, error } = await supabase.functions.invoke("student-registration", {
        body: { ...formData, photoUrl }
      });

      if (error) throw new Error(error.message);

      // Save in localStorage for teacher dashboard
      const registrationData: RegistrationData = {
        id: Date.now().toString(),
        ...formData,
        date: new Date().toISOString(),
        contacted: false,
        photoUrl
      };

      const existing = JSON.parse(localStorage.getItem("student-registrations") || "[]");
      localStorage.setItem("student-registrations", JSON.stringify([...existing, registrationData]));

      toast({
        title: "Registration Successful!",
        description: "Thank you for registering. Notification sent to institute."
      });

      // ✅ Reset form
      setFormData(initialFormData);
      setSelectedPhoto(null);
      setPhotoPreview(null);
      const fileInput = document.getElementById("photo") as HTMLInputElement;
      if (fileInput) fileInput.value = "";
    } catch (error) {
      toast({
        title: "Registration Failed",
        description: error instanceof Error ? error.message : "Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <section className="py-16 px-4 bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            GLOBAL COMPUTER TYPING INSTITUTE
          </h2>
          <p className="text-lg text-muted-foreground">
            Student Admission Form
          </p>
        </div>

        <Card className="shadow-elegant border-0 bg-card">
          <CardHeader>
            <CardTitle className="text-xl text-center text-foreground">
              Admission Registration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* SERIAL NO + REGISTER NO */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Form Serial No.</Label>
                  <Input value={formData.serialNo} onChange={(e) => setFormData({ ...formData, serialNo: e.target.value })} />
                </div>
                <div>
                  <Label>General Register No.</Label>
                  <Input value={formData.registerNo} onChange={(e) => setFormData({ ...formData, registerNo: e.target.value })} />
                </div>
              </div>

              {/* DATE OF ADMISSION */}
              <div>
                <Label>Date of Admission</Label>
                <Input type="date" value={formData.admissionDate} onChange={(e) => setFormData({ ...formData, admissionDate: e.target.value })} />
              </div>

              {/* NAME */}
              <div>
                <Label>Full Name</Label>
                <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>

              {/* CONTACT NUMBERS */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Student Mobile No.</Label>
                  <Input value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                </div>
                <div>
                  <Label>Parent Mobile No.</Label>
                  <Input value={formData.fatherPhone} onChange={(e) => setFormData({ ...formData, fatherPhone: e.target.value })} />
                </div>
              </div>

              {/* EMAIL + AADHAAR */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Email</Label>
                  <Input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div>
                  <Label>UID / Aadhaar No.</Label>
                  <Input type="number" value={formData.aadhaar} onChange={(e) => setFormData({ ...formData, aadhaar: e.target.value })} />
                </div>
              </div>

              {/* DOB + AGE */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Date of Birth</Label>
                  <Input type="date" value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })} />
                </div>
                <div>
                  <Label>Age (Years)</Label>
                  <Input type="number" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })} />
                </div>
              </div>

              {/* ADDRESSES */}
              <div>
                <Label>Permanent Address</Label>
                <Input value={formData.permanentAddress} onChange={(e) => setFormData({ ...formData, permanentAddress: e.target.value })} />
              </div>
              <div>
                <Label>Residential Address</Label>
                <Input value={formData.residentialAddress} onChange={(e) => setFormData({ ...formData, residentialAddress: e.target.value })} />
              </div>

              {/* EDUCATION */}
              <div>
                <Label>Education</Label>
                <Input value={formData.education} onChange={(e) => setFormData({ ...formData, education: e.target.value })} />
              </div>

              {/* ADMISSION SUBJECT */}
              <div>
                <Label>Admission Subject</Label>
                <Select value={formData.admissionSubject} onValueChange={(value) => setFormData({ ...formData, admissionSubject: value })}>
                  <SelectTrigger><SelectValue placeholder="Choose Subject" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="marathi">Marathi</SelectItem>
                    <SelectItem value="hindi">Hindi</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* COMPUTER SKILL */}
              <div>
                <Label>Special Skill in Computer</Label>
                <Input value={formData.computerSkill} onChange={(e) => setFormData({ ...formData, computerSkill: e.target.value })} />
              </div>

              {/* GENDER */}
              <div>
                <Label>Gender</Label>
                <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                  <SelectTrigger><SelectValue placeholder="Select Gender" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* FEES */}
              <div>
                <Label>Fees Detail Paid</Label>
                <Input value={formData.feesPaid} onChange={(e) => setFormData({ ...formData, feesPaid: e.target.value })} />
              </div>

              {/* PHOTO */}
              <div>
                <Label>Student Photo</Label>
                <Input id="photo" type="file" accept="image/*" onChange={handlePhotoChange} />
                {photoPreview && (
                  <img src={photoPreview} alt="Preview" className="w-32 h-32 mt-2 object-cover rounded-lg border" />
                )}
              </div>

              {/* COURSE */}
              <div>
                <Label>Select Course</Label>
                <Select value={formData.course} onValueChange={(value) => setFormData({ ...formData, course: value })}>
                  <SelectTrigger><SelectValue placeholder="Choose Course" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="typing">Professional Typing</SelectItem>
                    <SelectItem value="shorthand">Shorthand Mastery</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* BATCH */}
              <div>
                <Label>Select Batch Timing</Label>
                <Select value={formData.batch} onValueChange={(value) => setFormData({ ...formData, batch: value })}>
                  <SelectTrigger><SelectValue placeholder="Choose Batch" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="9am-11am">9:00 AM - 11:00 AM</SelectItem>
                    <SelectItem value="2pm-4pm">2:00 PM - 4:00 PM</SelectItem>
                    <SelectItem value="6pm-8pm">6:00 PM - 8:00 PM</SelectItem>
                    <SelectItem value="10am-12pm">10:00 AM - 12:00 PM (Shorthand)</SelectItem>
                    <SelectItem value="3pm-5pm">3:00 PM - 5:00 PM (Shorthand)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* SUBMIT */}
              <Button type="submit" disabled={isUploading} className="w-full bg-primary hover:bg-primary/90">
                {isUploading ? "Uploading..." : "Register Now"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default RegistrationForm;
