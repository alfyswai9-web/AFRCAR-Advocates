import jsPDF from "jspdf";
import type { TeamMember } from "@/data/team";

export async function generateProfilePdf(member: TeamMember) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = 20;

  const navy = [30, 41, 59] as const; // primary
  const gold = [212, 175, 55] as const; // gold accent
  const gray = [100, 116, 139] as const; // muted text
  const black = [15, 23, 42] as const;

  // ── Header band ──
  doc.setFillColor(...navy);
  doc.rect(0, 0, pageWidth, 50, "F");

  doc.setFontSize(10);
  doc.setTextColor(...gold);
  doc.setFont("helvetica", "normal");
  doc.text("AFRCAR ADVOCATES", margin, 15);

  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text("Dar Es Salaam, Tanzania", margin, 22);

  // Name & role
  doc.setFontSize(22);
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.text(member.name, margin, 36);

  doc.setFontSize(11);
  doc.setTextColor(...gold);
  doc.setFont("helvetica", "normal");
  doc.text(member.role.toUpperCase(), margin, 44);

  y = 60;

  // ── Gold accent line ──
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.8);
  doc.line(margin, y, margin + 30, y);
  y += 8;

  // ── Specialties ──
  doc.setFontSize(9);
  doc.setTextColor(...gray);
  doc.setFont("helvetica", "normal");
  doc.text("Practice Areas: " + member.specialties.join("  |  "), margin, y);
  y += 10;

  // ── Biography ──
  doc.setFontSize(14);
  doc.setTextColor(...navy);
  doc.setFont("helvetica", "bold");
  doc.text("Biography", margin, y);
  y += 2;
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.5);
  doc.line(margin, y, margin + 20, y);
  y += 6;

  doc.setFontSize(10);
  doc.setTextColor(...black);
  doc.setFont("helvetica", "normal");

  for (const paragraph of member.fullBio) {
    const lines = doc.splitTextToSize(paragraph, contentWidth);
    if (y + lines.length * 5 > 270) {
      doc.addPage();
      y = 20;
    }
    doc.text(lines, margin, y);
    y += lines.length * 5 + 4;
  }

  y += 4;

  // ── Education ──
  if (y > 240) { doc.addPage(); y = 20; }
  doc.setFontSize(14);
  doc.setTextColor(...navy);
  doc.setFont("helvetica", "bold");
  doc.text("Education", margin, y);
  y += 2;
  doc.setDrawColor(...gold);
  doc.line(margin, y, margin + 20, y);
  y += 7;

  for (const edu of member.education) {
    doc.setFontSize(10);
    doc.setTextColor(...black);
    doc.setFont("helvetica", "bold");
    doc.text(edu.degree, margin + 4, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...gray);
    doc.text(edu.institution + (edu.year ? ` (${edu.year})` : ""), margin + 4, y);
    y += 8;
  }

  // ── Bar Admissions ──
  if (y > 240) { doc.addPage(); y = 20; }
  y += 2;
  doc.setFontSize(14);
  doc.setTextColor(...navy);
  doc.setFont("helvetica", "bold");
  doc.text("Bar Admissions", margin, y);
  y += 2;
  doc.setDrawColor(...gold);
  doc.line(margin, y, margin + 20, y);
  y += 7;

  doc.setFontSize(10);
  doc.setTextColor(...black);
  doc.setFont("helvetica", "normal");
  for (const admission of member.barAdmissions) {
    const lines = doc.splitTextToSize(`\u2022  ${admission}`, contentWidth - 4);
    doc.text(lines, margin + 4, y);
    y += lines.length * 5 + 3;
  }

  // ── Languages ──
  y += 4;
  if (y > 250) { doc.addPage(); y = 20; }
  doc.setFontSize(14);
  doc.setTextColor(...navy);
  doc.setFont("helvetica", "bold");
  doc.text("Languages", margin, y);
  y += 2;
  doc.setDrawColor(...gold);
  doc.line(margin, y, margin + 20, y);
  y += 7;

  doc.setFontSize(10);
  doc.setTextColor(...black);
  doc.setFont("helvetica", "normal");
  doc.text(member.languages.join("  \u2022  "), margin + 4, y);
  y += 10;

  // ── Contact footer ──
  if (y > 250) { doc.addPage(); y = 20; }
  y += 4;
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.3);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  doc.setFontSize(9);
  doc.setTextColor(...gray);
  doc.text(`Email: ${member.email}   |   Phone: ${member.phone}`, margin, y);
  y += 5;
  doc.text("AFRCAR Advocates  \u2022  Dar Es Salaam, Tanzania  \u2022  www.afrcar-advocates.lovable.app", margin, y);

  // Save
  const safeName = member.slug;
  doc.save(`${safeName}-profile.pdf`);
}