-- Add RLS policies for the students table
CREATE POLICY "Anyone can view students" 
ON public.students 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can insert students" 
ON public.students 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can update students" 
ON public.students 
FOR UPDATE 
USING (true);