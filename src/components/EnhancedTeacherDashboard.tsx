import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Download, Trash2, CheckCircle, XCircle, Users, Phone, Calendar } from "lucide-react";
import { toast } from "sonner";
import { StudentDetailsDialog } from "./StudentDetailsDialog";
import { EditStudentDialog } from "./EditStudentDialog";
import { generateStudentPDF } from "../utils/pdfGenerator";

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

export function EnhancedTeacherDashboard() {
  const [registrations, setRegistrations] = useState<RegistrationData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCourse, setFilterCourse] = useState('all');
  const [filterBatch, setFilterBatch] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    loadRegistrations();
  }, []);

  const loadRegistrations = () => {
    const savedRegistrations = localStorage.getItem('student-registrations');
    if (savedRegistrations) {
      setRegistrations(JSON.parse(savedRegistrations));
    }
  };

  const saveRegistrations = (updatedRegistrations: RegistrationData[]) => {
    localStorage.setItem('student-registrations', JSON.stringify(updatedRegistrations));
    setRegistrations(updatedRegistrations);
  };

  const handleDelete = (id: string) => {
    const updatedRegistrations = registrations.filter(reg => reg.id !== id);
    saveRegistrations(updatedRegistrations);
    toast.success("Registration deleted successfully!");
  };

  const handleMarkContacted = (id: string) => {
    const updatedRegistrations = registrations.map(reg =>
      reg.id === id ? { ...reg, contacted: !reg.contacted } : reg
    );
    saveRegistrations(updatedRegistrations);
    toast.success("Contact status updated!");
  };

  const handleUpdateStudent = (updatedStudent: RegistrationData) => {
    const updatedRegistrations = registrations.map(reg =>
      reg.id === updatedStudent.id ? updatedStudent : reg
    );
    saveRegistrations(updatedRegistrations);
  };

  const handleDownloadPDF = async (student: RegistrationData) => {
    try {
      await generateStudentPDF(student);
      toast.success("PDF downloaded successfully!");
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error("Failed to generate PDF. Please try again.");
    }
  };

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

  // Filter and search logic
  const filteredRegistrations = registrations.filter(reg => {
    const matchesSearch = reg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reg.phone.includes(searchTerm) ||
                         reg.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCourse = filterCourse === 'all' || reg.course === filterCourse;
    const matchesBatch = filterBatch === 'all' || reg.batch === filterBatch;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'contacted' && reg.contacted) ||
                         (filterStatus === 'pending' && !reg.contacted);

    return matchesSearch && matchesCourse && matchesBatch && matchesStatus;
  });

  const stats = {
    total: registrations.length,
    pending: registrations.filter(reg => !reg.contacted).length,
    contacted: registrations.filter(reg => reg.contacted).length,
    visitCount: localStorage.getItem('visit-count') || '0'
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Teacher Dashboard
          </h1>
          <p className="text-muted-foreground">Manage student registrations and track progress</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{stats.total}</div>
              <p className="text-sm text-muted-foreground">Total Students</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <XCircle className="h-8 w-8 text-destructive mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{stats.pending}</div>
              <p className="text-sm text-muted-foreground">Pending Contact</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{stats.contacted}</div>
              <p className="text-sm text-muted-foreground">Contacted</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Calendar className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{stats.visitCount}</div>
              <p className="text-sm text-muted-foreground">Site Visits</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardHeader>
            <CardTitle>Search & Filter</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="lg:col-span-2">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, phone, or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
              </div>
              
              <Select value={filterCourse} onValueChange={setFilterCourse}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Course" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Courses</SelectItem>
                  <SelectItem value="typing">Professional Typing</SelectItem>
                  <SelectItem value="shorthand">Shorthand Mastery</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={filterBatch} onValueChange={setFilterBatch}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Batch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Batches</SelectItem>
                  <SelectItem value="9am-11am">9:00 AM - 11:00 AM</SelectItem>
                  <SelectItem value="2pm-4pm">2:00 PM - 4:00 PM</SelectItem>
                  <SelectItem value="6pm-8pm">6:00 PM - 8:00 PM</SelectItem>
                  <SelectItem value="10am-12pm">10:00 AM - 12:00 PM</SelectItem>
                  <SelectItem value="3pm-5pm">3:00 PM - 5:00 PM</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="pending">Pending Contact</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Students Table */}
        <Card>
          <CardHeader>
            <CardTitle>Student Registrations ({filteredRegistrations.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredRegistrations.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                {registrations.length === 0 ? "No registrations yet" : "No students match your filters"}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead className="hidden md:table-cell">Email</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead className="hidden sm:table-cell">Batch</TableHead>
                      <TableHead className="hidden lg:table-cell">Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRegistrations.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">
                          <div>
                            <div className="font-semibold">{student.name}</div>
                            <div className="text-sm text-muted-foreground md:hidden">
                              <Phone className="h-3 w-3 inline mr-1" />
                              {student.phone}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          <div className="text-sm">
                            <div>{student.email}</div>
                            <div className="text-muted-foreground">{student.phone}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{getCourseFullName(student.course)}</div>
                            <div className="text-muted-foreground sm:hidden">{student.batch}</div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <div className="text-sm">{student.batch}</div>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                          <div className="text-sm">{formatDate(student.date)}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={student.contacted ? "secondary" : "destructive"}>
                            {student.contacted ? "Contacted" : "Pending"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            <StudentDetailsDialog student={student} />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDownloadPDF(student)}
                            >
                              <Download className="h-4 w-4 mr-1" />
                              PDF
                            </Button>
                            <EditStudentDialog 
                              student={student} 
                              onSave={handleUpdateStudent}
                            />
                            <Button
                              variant={student.contacted ? "secondary" : "default"}
                              size="sm"
                              onClick={() => handleMarkContacted(student.id)}
                            >
                              {student.contacted ? <XCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDelete(student.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}