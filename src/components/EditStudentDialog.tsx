import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Edit } from "lucide-react";
import { toast } from "sonner";

interface RegistrationData {
  serialNo: string;
  registerNo: string;
  admissionDate: string;
  studentMobile: string;
  parentMobile: string;
  email: string;
  aadhaar: string;
  batch: string;

  firstName: string;
  middleName: string;
  lastName: string;

  dob: string;
  age: string;
  permanentAddress: string;
  permanentTq: string;
  permanentDist: string;
  residentialAddress: string;
  residentialTq: string;
  residentialDist: string;

  education: string;
  admissionSubjects: string[]; // ENGLISH / MARATHI / HINDI options
  specialSkill: string;

  preconditionYear: string;
  preconditionCenterCode: string;
  preconditionInstCode: string;
  subCodeNo: string;
  subject: string;
  seatNo: string;

  gender: "Male" | "Female";
  feesDetailPaid: "One Time" | "Two Time" | "Three Time";

  photoUrl?: string;
}

interface EditStudentDialogProps {
  student: RegistrationData;
  onSave: (updatedStudent: RegistrationData) => void;
}

export function EditStudentDialog({ student, onSave }: EditStudentDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: student.name,
    phone: student.phone,
    email: student.email,
    course: student.course,
    batch: student.batch,
  });

  const handleSave = () => {
    if (!formData.name || !formData.phone || !formData.email || !formData.course || !formData.batch) {
      toast.error("Please fill all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    
    if (!phoneRegex.test(formData.phone)) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }

    const updatedStudent: RegistrationData = {
      ...student,
      ...formData
    };

    onSave(updatedStudent);
    setIsOpen(false);
    toast.success("Student information updated successfully!");
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Edit className="h-4 w-4 mr-1" />
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Student Information</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Student Name"
            />
          </div>
          
          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="10-digit phone number"
            />
          </div>
          
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Email address"
            />
          </div>
          
          <div>
            <Label htmlFor="course">Course</Label>
            <Select value={formData.course} onValueChange={(value) => setFormData({...formData, course: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select Course" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="typing">Professional Typing</SelectItem>
                <SelectItem value="shorthand">Shorthand Mastery</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="batch">Batch Timing</Label>
            <Select value={formData.batch} onValueChange={(value) => setFormData({...formData, batch: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select Batch Timing" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="9am-11am">9:00 AM - 11:00 AM</SelectItem>
                <SelectItem value="2pm-4pm">2:00 PM - 4:00 PM</SelectItem>
                <SelectItem value="6pm-8pm">6:00 PM - 8:00 PM</SelectItem>
                <SelectItem value="10am-12pm">10:00 AM - 12:00 PM (Shorthand)</SelectItem>
                <SelectItem value="3pm-5pm">3:00 PM - 5:00 PM (Shorthand)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex-1">
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}