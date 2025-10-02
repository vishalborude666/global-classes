// pdfGenerator.ts
import jsPDF from "jspdf";

export interface RegistrationData {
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
  admissionSubjects: string[]; // ENGLISH / MARATHI / HINDI
  specialSkill: string;

  preconditionYear: string;
  preconditionCenterCode: string;
  preconditionInstCode: string;
  subCodeNo: string;
  subject: string;
  seatNo: string;

  gender: "Male" | "Female";
  feesDetailPaid: "One Time" | "Two Time" | "Three Time";

  // Prefer passing base64 Data URL to avoid CORS: e.g. "data:image/jpeg;base64,...."
  photoUrl?: string;
  photoDataUrl?: string;
}

/** Utility: load image element from URL (used only if data URL not provided) */
const loadImageElement = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(new Error("Failed to load image: " + String(e)));
    img.src = url;
  });

/** Convert HTMLImageElement to a JPEG data URL using a canvas (may fail if CORS blocked) */
const imageElementToDataUrl = (img: HTMLImageElement, quality = 0.9): string => {
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Unable to get canvas context");
  ctx.drawImage(img, 0, 0);
  return canvas.toDataURL("image/jpeg", quality);
};

export const generateStudentPDF = async (student: RegistrationData) => {
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.width;

  try {
    // HEADER
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.text("GLOBAL COMPUTER TYPING INSTITUTE", pageWidth / 2, 20, { align: "center" });

    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");
    pdf.text("To be filled in by the Authorized Learning Center only", pageWidth / 2, 26, { align: "center" });
    pdf.setFont("helvetica", "bold");
    pdf.text("ADMISSION FORM", pageWidth / 2, 34, { align: "center" });

    // PHOTO BOX area coords
    const photoX = pageWidth - 55;
    const photoY = 40;
    const photoW = 35;
    const photoH = 45;

    // draw photo box border
    pdf.setDrawColor(100);
    pdf.rect(photoX, photoY, photoW, photoH);
    pdf.setFontSize(8);
    pdf.text("PHOTO", photoX + photoW / 2, photoY + photoH / 2 + 3, { align: "center" });

    // Try adding image:
    let addedImage = false;

    // 1) If caller provided data URL (preferred) -> use it directly
    if (student.photoDataUrl) {
      try {
        pdf.addImage(student.photoDataUrl, "JPEG", photoX, photoY, photoW, photoH);
        addedImage = true;
      } catch (err) {
        console.warn("Failed to add photoDataUrl to PDF:", err);
      }
    }

    // 2) If no data URL but a photoUrl is present -> attempt to load, draw to canvas and add
    if (!addedImage && student.photoUrl) {
      try {
        const imgEl = await loadImageElement(student.photoUrl);
        // convert to data URL (may throw DOMException if CORS blocks it)
        const dataUrl = imageElementToDataUrl(imgEl);
        pdf.addImage(dataUrl, "JPEG", photoX, photoY, photoW, photoH);
        addedImage = true;
      } catch (err) {
        console.warn("Could not load remote image or convert to data URL (CORS issue?), using placeholder.", err);
        // Keep placeholder box already drawn; do NOT rethrow to allow pdf.save()
      }
    }

    // FIELDS
    let y = 50;
    const lineHeight = 7;

    const fields: [string, string][] = [
      ["1) Form Serial No.", student.serialNo || ""],
      ["2) General Register No.", student.registerNo || ""],
      ["3) Date of Admission", student.admissionDate || ""],
      ["4) Student Mobile No.", student.studentMobile || ""],
      ["5) Parents Mobile No.", student.parentMobile || ""],
      ["6) Email", student.email || ""],
      ["7) UID/Aadhaar No.", student.aadhaar || ""],
      ["8) Batch of Exam Admission", student.batch || ""],
      ["9) First Name", student.firstName || ""],
      ["10) Middle Name", student.middleName || ""],
      ["11) Last Name / Surname", student.lastName || ""],
      ["12) Date of Birth", student.dob || ""],
      ["13) Age", student.age || ""],
      ["14) Permanent Address", `${student.permanentAddress || ""}  TQ: ${student.permanentTq || ""}  DIST: ${student.permanentDist || ""}`],
      ["15) Residential Address", `${student.residentialAddress || ""}  TQ: ${student.residentialTq || ""}  DIST: ${student.residentialDist || ""}`],
      ["16) Education", student.education || ""],
      ["17) Regular / Repeater", ""],
      ["18) Admission Subject", (student.admissionSubjects || []).join(", ")],
      ["20) Special Skill in Computer", student.specialSkill || ""],
      ["21) Precondition Code", `Year: ${student.preconditionYear || ""}, Center: ${student.preconditionCenterCode || ""}, Inst: ${student.preconditionInstCode || ""}`],
      ["    Sub Code / Subject / Seat No", `${student.subCodeNo || ""} / ${student.subject || ""} / ${student.seatNo || ""}`],
      ["22) Gender", student.gender || ""],
      ["23) Fees Detail Paid", student.feesDetailPaid || ""],
    ];

    pdf.setFontSize(11);
    for (const [label, value] of fields) {
      pdf.setFont("helvetica", "bold");
      pdf.text(label, 20, y);
      pdf.setFont("helvetica", "normal");
      pdf.text(value || "_________________", 90, y);
      y += lineHeight;
      // if y approaches bottom, optionally add a new page (not strictly needed for this form)
    }

    // DECLARATION
    y += 10;
    pdf.setFont("helvetica", "bold");
    pdf.text("Declaration by Learner:", 20, y);
    y += 6;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.text(
      "I hereby declare that the information given above is true to my knowledge. I shall abide by the rules of the Institute and exam authorities.",
      20,
      y,
      { maxWidth: pageWidth - 40 }
    );

    // SIGNATURE LINES
    const footerY = pdf.internal.pageSize.height - 40;
    pdf.setFontSize(10);
    pdf.text("Applicant Sign", 40, footerY);
    pdf.line(20, footerY + 4, 90, footerY + 4);
    pdf.text("Principal", pageWidth - 60, footerY);
    pdf.line(pageWidth - 90, footerY + 4, pageWidth - 20, footerY + 4);

    // Save (trigger download)
    const safeFirst = (student.firstName || "student").replace(/\s+/g, "_");
    const safeLast = (student.lastName || "").replace(/\s+/g, "_");
    const fileName = `${safeFirst}_${safeLast}_AdmissionForm.pdf`;
    pdf.save(fileName);
  } catch (err) {
    console.error("Error while generating PDF:", err);
    // still attempt to create a minimal PDF with available info
    try {
      pdf.save("student_admission.pdf");
    } catch (saveErr) {
      console.error("Also failed to save fallback PDF:", saveErr);
    }
  }
};
