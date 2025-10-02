import { useState, useEffect } from "react";
import { EnhancedTeacherDashboard } from "../components/EnhancedTeacherDashboard";
import AdminPanel from "../components/AdminPanel";
import { useAdminData } from "../hooks/useAdminData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { 
  ArrowLeft, 
  Eye, 
  EyeOff, 
  Trash2, 
  CheckCircle, 
  Clock, 
  Users, 
  GraduationCap,
  LogOut,
  Settings
} from "lucide-react";

interface RegistrationData {
  id: string;
  name: string;
  phone: string;
  email: string;
  course: string;
  batch: string;
  date: string;
  contacted: boolean;
}

const TeacherDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const { toast } = useToast();
  const { data, saveData } = useAdminData();

  const TEACHER_PASSWORD = "teacher123"; // In a real app, this would be more secure

  useEffect(() => {
    // Check if already logged in
    const loggedIn = localStorage.getItem('teacher-logged-in') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password === TEACHER_PASSWORD) {
      setIsLoggedIn(true);
      localStorage.setItem('teacher-logged-in', 'true');
      toast({
        title: "Login Successful",
        description: "Welcome to the teacher dashboard!",
      });
    } else {
      toast({
        title: "Invalid Password",
        description: "Please check your password and try again.",
        variant: "destructive"
      });
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPassword("");
    localStorage.removeItem('teacher-logged-in');
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    });
  };

  const handleSaveAdmin = (newData: any) => {
    saveData(newData);
    setShowAdmin(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="w-full max-w-md shadow-elegant">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-foreground flex items-center justify-center gap-2">
              <GraduationCap className="h-6 w-6" />
              Teacher Login
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter teacher password"
                    className="pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-6 px-2"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90" size="lg">
                Login
              </Button>
              
              <div className="text-center">
                <Link to="/" className="text-sm text-muted-foreground hover:text-primary">
                  ← Back to Home
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
<div className="bg-transparent text-primary-foreground py-6 px-4">
  <div className="max-w-7xl mx-auto flex justify-between items-center">
    {/* Back arrow and title */}
    <div className="flex items-center gap-4">
      <Link to="/" className="text-primary-foreground hover:text-primary-foreground/80">
        <ArrowLeft className="h-6 w-6" />
      </Link>
    
    </div>

    {/* Admin and Logout Buttons */}
    <div className="flex gap-2">
      <Button 
        onClick={() => setShowAdmin(true)}
        variant="secondary" 
        size="sm"
        className="bg-black/10 hover:bg-black/20 text-black border-0"
      >
        <Settings className="h-4 w-4 mr-2" />
        Admin
      </Button>
      <Button 
        onClick={handleLogout} 
        variant="secondary" 
        size="sm"
        className="bg-black/10 hover:bg-black/20 text-black border-0"
      >
        <LogOut className="h-4 w-4 mr-2" />
        Logout
      </Button>
    </div>
  </div>
</div>


      <EnhancedTeacherDashboard />

      {showAdmin && (
        <AdminPanel
          onClose={() => setShowAdmin(false)}
          onSave={handleSaveAdmin}
          currentData={data}
        />
      )}
    </div>
  );
};

export default TeacherDashboard;