import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface StudentRegistration {
  name: string;
  email: string;
  phone: string;
  course: string;
  batch: string;
  message?: string;
  photoUrl?: string;
}

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[+]?[\d\s\-\(\)]{10,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

const sendEmail = async (studentData: StudentRegistration) => {
  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  if (!resendApiKey) {
    console.log('RESEND_API_KEY not configured, skipping email');
    return;
  }

  const emailContent = `
    <h2>New Student Registration</h2>
    <p><strong>Name:</strong> ${studentData.name}</p>
    <p><strong>Email:</strong> ${studentData.email}</p>
    <p><strong>Phone:</strong> ${studentData.phone}</p>
    <p><strong>Course:</strong> ${studentData.course}</p>
    <p><strong>Batch:</strong> ${studentData.batch}</p>
    ${studentData.message ? `<p><strong>Message:</strong> ${studentData.message}</p>` : ''}
    <p><strong>Registration Time:</strong> ${new Date().toLocaleString()}</p>
  `;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Student Registration <onboarding@resend.dev>',
      to: ['vishalborude666@gmail.com'],
      subject: `New Student Registration - ${studentData.name}`,
      html: emailContent,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Email sending failed: ${error}`);
  }

  console.log('Email sent successfully to vishalborude666@gmail.com');
};

const sendSMS = async (studentData: StudentRegistration) => {
  const twilioSid = Deno.env.get('TWILIO_ACCOUNT_SID');
  const twilioToken = Deno.env.get('TWILIO_AUTH_TOKEN');
  const twilioFromNumber = Deno.env.get('TWILIO_FROM_NUMBER');
  const twilioToNumber = Deno.env.get('TWILIO_TO_NUMBER');
  
  if (!twilioSid || !twilioToken || !twilioFromNumber || !twilioToNumber) {
    console.log('Twilio credentials not fully configured, skipping SMS');
    return;
  }

  const message = `New student registration: ${studentData.name}, Phone: ${studentData.phone}`;
  
  const auth = btoa(`${twilioSid}:${twilioToken}`);
  
  const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      From: twilioFromNumber,
      To: twilioToNumber,
      Body: message,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`SMS sending failed: ${error}`);
  }

  console.log(`SMS sent successfully to ${twilioToNumber}`);
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response('Method not allowed', { 
      status: 405, 
      headers: corsHeaders 
    });
  }

  try {
    const studentData: StudentRegistration = await req.json();
    console.log('Received registration data:', { ...studentData, email: studentData.email?.substring(0, 3) + '***' });
    
    // Validate required fields
    if (!studentData.name || !studentData.email || !studentData.phone || !studentData.course || !studentData.batch) {
      console.error('Missing required fields');
      return new Response(
        JSON.stringify({ error: 'Missing required fields: name, email, phone, course, batch' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate email format
    if (!validateEmail(studentData.email)) {
      console.error('Invalid email format:', studentData.email);
      return new Response(
        JSON.stringify({ error: 'Invalid email format' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate phone format
    if (!validatePhone(studentData.phone)) {
      console.error('Invalid phone format:', studentData.phone);
      return new Response(
        JSON.stringify({ error: 'Invalid phone number format' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    console.log('Creating Supabase client with URL:', supabaseUrl);
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Check for duplicate email (optional)
    console.log('Checking for duplicate email...');
    const { data: existingStudent, error: checkError } = await supabase
      .from('students')
      .select('email')
      .eq('email', studentData.email)
      .maybeSingle();

    if (checkError) {
      console.error('Error checking for duplicate:', checkError);
    }

    if (existingStudent) {
      console.log('Email already registered');
      return new Response(
        JSON.stringify({ error: 'Email already registered' }),
        { status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Insert student data into database
    console.log('Inserting student data into database...');
    const { data: newStudent, error: dbError } = await supabase
      .from('students')
      .insert([{
        name: studentData.name,
        email: studentData.email,
        phone: studentData.phone,
        course: studentData.course,
        batch: studentData.batch,
        message: studentData.message || null,
        photo_url: studentData.photoUrl || null,
        created_at: new Date().toISOString(),
      }])
      .select()
      .single();

    if (dbError) {
      console.error('Database error:', dbError);
      console.error('Error details:', JSON.stringify(dbError, null, 2));
      return new Response(
        JSON.stringify({ 
          error: 'Failed to save student data',
          details: dbError.message 
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Student registered successfully:', newStudent);

    // Send notifications (run in parallel but don't wait for them)
    Promise.all([
      sendEmail(studentData).catch(err => console.error('Email error:', err)),
      sendSMS(studentData).catch(err => console.error('SMS error:', err))
    ]);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Student registered successfully',
        student: newStudent 
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Registration error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});