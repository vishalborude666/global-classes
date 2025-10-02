-- First, add the missing columns to the students table
ALTER TABLE public.students 
ADD COLUMN name TEXT NOT NULL DEFAULT '',
ADD COLUMN email TEXT UNIQUE NOT NULL DEFAULT '',
ADD COLUMN phone TEXT NOT NULL DEFAULT '',
ADD COLUMN course TEXT NOT NULL DEFAULT '',
ADD COLUMN batch TEXT NOT NULL DEFAULT '',
ADD COLUMN message TEXT,
ADD COLUMN photo_url TEXT,
ADD COLUMN contacted BOOLEAN NOT NULL DEFAULT false;

-- Drop the overly permissive existing policies
DROP POLICY IF EXISTS "Anyone can insert students" ON public.students;
DROP POLICY IF EXISTS "Anyone can update students" ON public.students;  
DROP POLICY IF EXISTS "Anyone can view students" ON public.students;

-- Create proper restrictive RLS policies
-- Allow public registration (INSERT) - students can register themselves
CREATE POLICY "Allow public student registration" 
ON public.students 
FOR INSERT 
TO public
WITH CHECK (true);

-- Only authenticated users can view student records
CREATE POLICY "Authenticated users can view students" 
ON public.students 
FOR SELECT 
TO authenticated
USING (true);

-- Only authenticated users can update student records
CREATE POLICY "Authenticated users can update students" 
ON public.students 
FOR UPDATE 
TO authenticated
USING (true);

-- Only authenticated users can delete student records  
CREATE POLICY "Authenticated users can delete students" 
ON public.students 
FOR DELETE 
TO authenticated
USING (true);

-- Remove default values now that we've added the columns
ALTER TABLE public.students 
ALTER COLUMN name DROP DEFAULT,
ALTER COLUMN email DROP DEFAULT,
ALTER COLUMN phone DROP DEFAULT,
ALTER COLUMN course DROP DEFAULT,
ALTER COLUMN batch DROP DEFAULT;