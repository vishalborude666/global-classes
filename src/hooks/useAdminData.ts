import { useState, useEffect } from 'react';

interface TeacherData {
  name: string;
  bio: string;
  photo: string | null;
  achievements: string[];
  skills: string[];
}

interface GalleryItem {
  title: string;
  description: string;
  src: string | null;
  alt?: string;
}

interface ContactData {
  phone: string;
  email: string;
  address: string;
  hours: string;
}

interface ClassData {
  title: string;
  description: string;
  features: string[];
  duration: string;
  students: string;
  fees?: string;
  timings?: string[];
}

interface AdminData {
  teacher: TeacherData;
  gallery: GalleryItem[];
  contact: ContactData;
  classes: ClassData[];
}

const defaultData: AdminData = {
  teacher: {
    name: "Ms. Sarah Johnson",
    bio: "A passionate educator dedicated to helping students master the essential skills of typing and shorthand. With over 15 years of experience, she has successfully trained hundreds of students to achieve professional proficiency in both typing speed and shorthand accuracy.",
    photo: null,
    achievements: [
      "Certified Professional Instructor",
      "15+ Years Experience",
      "500+ Students Trained",
      "Excellence in Teaching Award"
    ],
    skills: ["Touch Typing", "Shorthand", "Stenography", "Speed Writing", "Document Formatting"]
  },
  gallery: [
    {
      title: "Typing Class in Session",
      description: "Students practicing touch typing techniques",
      src: null,
      alt: "Students learning professional typing skills in modern computer lab"
    },
    {
      title: "Shorthand Training",
      description: "Learning stenography and rapid note-taking",
      src: null,
      alt: "Shorthand and stenography training with professional instruction"
    }
  ],
  contact: {
    phone: "+91 98765 43210",
    email: "info@typingacademy.com",
    address: "123 Education Street, Learning District, City - 123456",
    hours: "Monday - Saturday: 9:00 AM - 6:00 PM"
  },
  classes: [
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
  ]
};

export const useAdminData = () => {
  const [data, setData] = useState<AdminData>(() => {
    const savedData = localStorage.getItem('typing-academy-admin-data');
    return savedData ? JSON.parse(savedData) : defaultData;
  });

  const saveData = (newData: AdminData) => {
    setData(newData);
    localStorage.setItem('typing-academy-admin-data', JSON.stringify(newData));
  };

  const resetToDefault = () => {
    setData(defaultData);
    localStorage.removeItem('typing-academy-admin-data');
  };

  return {
    data,
    saveData,
    resetToDefault
  };
};