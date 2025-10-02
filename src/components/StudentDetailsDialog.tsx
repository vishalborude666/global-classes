import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Eye, Phone, Mail, Calendar, Clock, BookOpen } from "lucide-react";

interface RegistrationData {
  id: string;
  name: string;
  phone: string;
  email: string;
  course: string;
  batch: string;
  date: string;
  contacted: boolean;
  photoUrl?: string;
}

interface StudentDetailsDialogProps {
  student: RegistrationData;
}

const getCourseFullName = (course: string) => {
  return course === 'typing' ? 'Professional Typing' : 'Shorthand Mastery';
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', { 
    day: '2-digit', 
    month: 'short', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export function StudentDetailsDialog({ student }: StudentDetailsDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Eye className="h-4 w-4 mr-1" />
          View
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Student Details
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {student.photoUrl && (
            <div className="text-center">
              <img 
                src={student.photoUrl} 
                alt={`${student.name}'s photo`}
                className="w-24 h-24 object-cover rounded-full mx-auto border-2 border-primary/20"
              />
            </div>
          )}
          
          <div className="text-center">
            <h3 className="font-semibold text-lg">{student.name}</h3>
            <Badge variant={student.contacted ? "secondary" : "destructive"}>
              {student.contacted ? "Contacted" : "Pending Contact"}
            </Badge>
          </div>
          
          <Separator />
          
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{student.phone}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{student.email}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{getCourseFullName(student.course)}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{student.batch}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Registered: {formatDate(student.date)}</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}