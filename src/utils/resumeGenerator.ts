import { jsPDF } from "jspdf";

export function generateResumePDF() {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "letter",
  });

  // Color Palette - Sleek Portfolio Navy and Violet Accent
  const primaryColor: [number, number, number] = [27, 42, 74]; // #1B2A4A (Dark Navy)
  const accentColor: [number, number, number] = [139, 92, 246]; // #8B5CF6 (Violet Theme Accent)
  const textColor: [number, number, number] = [51, 65, 85];      // Slate 700
  const mutedColor: [number, number, number] = [100, 116, 139];  // Slate 500
  const lightGray: [number, number, number] = [226, 232, 240];   // Divider lines

  const marginX = 14;
  const pageHeight = 279.4; // Letter height in mm
  const bottomMargin = 12;
  const maxWidth = 187.9;   // 215.9 - 28 margins
  let y = 12;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - bottomMargin) {
      doc.addPage();
      y = 14;
    }
  };

  const addHeader = () => {
    // Name
    doc.setFont("helvetica", "bold");
    doc.setFontSize(17);
    doc.setTextColor(...primaryColor);
    doc.text("ROTEM LUBOVITCH", marginX, y);

    // Subtle portfolio-version badge on the right
    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.5);
    doc.setTextColor(...accentColor);
    doc.text("Marketing Portfolio Version", marginX + maxWidth, y - 0.5, { align: "right" });
    y += 4.5;

    // Contact details line
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...textColor);
    doc.text(
      "Cupertino, CA  |  rotem.lubovitch@gmail.com  |  linkedin.com/in/rotem-lubovitch-019l",
      marginX,
      y
    );
    y += 3.8;

    // Clear disclaimer so visitors know this is not the formal resume
    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.2);
    doc.setTextColor(...mutedColor);
    doc.text(
      "Note: Styled marketing portfolio version for quick reference — not Rotem's formal resume.",
      marginX,
      y
    );
    y += 2.6;

    doc.setDrawColor(...lightGray);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, marginX + maxWidth, y);
    y += 4.2;
  };

  const addSectionHeader = (title: string) => {
    ensureSpace(12);
    y += 1.4;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    doc.setTextColor(...accentColor);
    doc.text(title, marginX, y);

    y += 1;
    doc.setDrawColor(...accentColor);
    doc.setLineWidth(0.45);
    doc.line(marginX, y, marginX + 16, y);
    y += 3.6;
  };

  const addBullet = (text: string) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.4);
    doc.setTextColor(...textColor);

    const lines = doc.splitTextToSize(text, maxWidth - 6);
    ensureSpace(lines.length * 3.0 + 0.6);

    doc.text("•", marginX + 2.2, y);
    doc.text(lines, marginX + 5, y);
    y += lines.length * 3.0 + 0.5;
  };

  const addExperienceHeader = (company: string, title: string, date: string) => {
    ensureSpace(10);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.3);
    doc.setTextColor(...primaryColor);
    doc.text(company, marginX, y);
    doc.text(date, marginX + maxWidth, y, { align: "right" });
    y += 3.2;

    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.4);
    doc.setTextColor(...mutedColor);
    doc.text(title, marginX, y);
    y += 3.4;
  };

  const addSkillRow = (label: string, value: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.6);
    doc.setTextColor(...primaryColor);
    const labelWidth = doc.getTextWidth(label);
    const valueX = marginX + labelWidth + 2.5;
    const valueMaxWidth = maxWidth - (labelWidth + 2.5);

    doc.setFont("helvetica", "normal");
    const lines = doc.splitTextToSize(value, valueMaxWidth);
    ensureSpace(lines.length * 3.2 + 1.2);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...primaryColor);
    doc.text(label, marginX, y);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...textColor);
    doc.text(lines, valueX, y);
    y += lines.length * 3.2 + 1.0;
  };

  // 1. HEADER
  addHeader();

  // 2. EDUCATION
  addSectionHeader("EDUCATION");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.3);
  doc.setTextColor(...primaryColor);
  doc.text("Homestead High School, Cupertino, CA", marginX, y);
  doc.text("Aug. 2023 - Jun. 2027", marginX + maxWidth, y, { align: "right" });
  y += 3.2;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.4);
  doc.setTextColor(...textColor);
  doc.text("GPA: 3.97/4.0  |  Coursework: AP Psychology, Accounting, Principles of Business, Law, Photography", marginX, y);
  y += 4.2;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.3);
  doc.setTextColor(...primaryColor);
  doc.text("De Anza College, Cupertino, CA", marginX, y);
  doc.text("Oct. - Dec. 2025", marginX + maxWidth, y, { align: "right" });
  y += 3.2;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.4);
  doc.setTextColor(...textColor);
  doc.text("Principles of Microeconomics (A- / 3.7)", marginX, y);
  y += 4.0;

  // 3. EXPERIENCE (All 9 roles, including FBLA x Allcove)
  addSectionHeader("EXPERIENCE");

  addExperienceHeader(
    "InnovateHERs",
    "Co-Vice President of Outreach & Prior Outreach Director",
    "May 2026 - Present"
  );
  addBullet("Developing a fireside chat series interviewing women in business and publishing their answers on the blog.");
  addBullet("Creating a personal branding course guiding students in building a resume and LinkedIn with a consistent message.");
  addBullet("Prior as Outreach Director: built a business plan course outline for the scholarship challenge and gave one-time Instagram color scheme feedback.");
  y += 1.2;

  addExperienceHeader(
    "Youth Biz Connect",
    "Co-Program Director (Sept. 2026 - Present) & Social Media Intern Co-Lead (May - Sept. 2026)",
    "May 2026 - Present"
  );
  addBullet("Trained 5 intern leads to delegate tasks and manage ~35 interns across 3 departments; launched a new finance department.");
  addBullet("Selected 20 international interns through a competitive written application process and guided them via online meetings.");
  y += 1.2;

  addExperienceHeader(
    "The Imperfectionist - StandOut Connect Program",
    "Marketing / Social Media Intern",
    "Feb. 2026 - Present"
  );
  addBullet("Developing short-form video concepts and eco-friendly storytelling carousels showcasing refillable cosmetics.");
  addBullet("Assisted with a new eyeshadow shade launch by helping choose the final color and designing new packaging.");
  y += 1.2;

  addExperienceHeader(
    "Sunnyvale Youth Services",
    "AI Marketing Intern",
    "May - Jul. 2026"
  );
  addBullet("Learned AI marketing tools from two instructors, including Google AI Studio, Pomelli, and ElevenLabs.");
  addBullet("Collaborated with a 5-person team to create and present an AI marketing workshop for local businesses.");
  y += 1.2;

  addExperienceHeader(
    "Rose Cart Florist",
    "Digital Marketing Intern",
    "Jan. - Apr. 2026"
  );
  addBullet("Instagram page engagement (views, likes, comments) grew by 2,317% without paid ads after Canva posts went live.");
  addBullet("Reframed email campaigns and created short-form video content to engage diverse and younger audiences.");
  y += 1.2;

  addExperienceHeader(
    "Graystar Design",
    "Event Planner Intern (Oct. 2025) & Pop-Up Shop Intern (Dec. 2024)",
    "Dec. 2024 & Oct. 2025"
  );
  addBullet("Assisted with a 300-attendee launch party, decorating 30 tables and organizing assorted platters.");
  addBullet("Collaborated with 6 team members at a pop-up shop to assist customers with product selection and details.");
  y += 1.2;

  addExperienceHeader(
    "Patrick Ahrens Campaign",
    "Political Canvasser",
    "Aug. - Nov. 2024"
  );
  addBullet("Engaged 250+ community members door-to-door and conducted 100+ phone banking conversations with voters.");
  y += 1.2;

  addExperienceHeader(
    "Wayground (previously Quizizz)",
    "Promotional Student Ambassador",
    "Jun. - Aug. 2024"
  );
  addBullet("Researched market trends and presented a brand positioning and market-reach strategy deck in Canva.");
  y += 1.2;

  addExperienceHeader(
    "Future Business Leaders of America (Allcove Project)",
    "Marketing Committee Member",
    "Feb. - Mar. 2024"
  );
  addBullet("Created Instagram posts in Canva for Allcove, a teen mental health center, following strict brand guidelines.");
  y += 1.8;

  // 4. LEADERSHIP & VOLUNTEERING (no FBLA)
  addSectionHeader("LEADERSHIP & VOLUNTEERING");

  addExperienceHeader(
    "Sunnyvale Library's Teen Advisory Board",
    "Board Member",
    "Sep. 2025 - Present"
  );
  addBullet("Leads monthly meetings with librarians and peers to share teen voices and organize community events.");
  y += 1.0;

  addExperienceHeader(
    "California Scholarship Federation (CSF)",
    "Volunteer Member",
    "Jan. 2025 - Present"
  );
  addBullet("Completed 25+ volunteer hours at local events, distributing ice cream to 35+ families, taking Polaroids for 45+ families, and caring for farm greenery.");
  y += 1.0;

  addExperienceHeader(
    "National Honor Society (NHS)",
    "Volunteer Member",
    "Sep. 2024 - Present"
  );
  addBullet("Completed 35+ volunteer hours sorting food at food banks, assisting kids with crafts, creating food-waste awareness infographics, and planting flowers along a local trail.");
  y += 1.8;

  // 5. SKILLS (dynamically spaced so labels never overlap values)
  addSectionHeader("SKILLS");
  addSkillRow("Social Media & Strategy:", "Instagram, TikTok, Short-Form Video, Carousel Design, Email Marketing, Brand Positioning");
  addSkillRow("Graphic Design & Tools:", "Canva, Adobe Illustrator, Wix, Google Sheets, PDI, Scratch");
  addSkillRow("AI Marketing Tools:", "Google AI Studio, Pomelli, ElevenLabs");

  // Save the PDF
  doc.save("Rotem_Lubovitch_Portfolio_Resume.pdf");
}
