import alfredImg from "@/assets/alfred-swai.jpg";
import carolineImg from "@/assets/caroline-ngailo.jpg";

export interface TeamMember {
  name: string;
  slug: string;
  role: string;
  image: string;
  specialties: string[];
  bio: string;
  fullBio: string[];
  education: { degree: string; institution: string; year?: string }[];
  barAdmissions: string[];
  languages: string[];
  email: string;
  phone: string;
}

export const team: TeamMember[] = [
  {
    name: "Alfred Lawrence Swai",
    slug: "alfred-lawrence-swai",
    role: "Managing Partner",
    image: alfredImg,
    specialties: ["Civil Litigation", "Corporate Law", "Land & Property"],
    bio: "Alfred is the founding partner of AFRCAR Advocates with extensive experience in civil litigation, corporate advisory, and property law.",
    fullBio: [
      "Alfred Lawrence Swai is the founding and managing partner of AFRCAR Advocates, bringing over 15 years of distinguished legal practice to the firm. His career spans a wide spectrum of civil litigation, corporate advisory, and property law matters across Tanzania.",
      "Alfred holds a Bachelor of Laws (LL.B) from St. Augustine University of Tanzania and a Postgraduate Diploma in Legal Practice from the Law School of Tanzania. His academic foundation, combined with years of hands-on courtroom and advisory experience, underpins his practical and strategic approach to complex legal matters.",
      "Throughout his career, Alfred has represented individuals, businesses, and government institutions in complex commercial disputes, land acquisition matters, and regulatory compliance issues. He is recognised for his strategic approach to litigation and his ability to deliver practical, results-oriented legal solutions.",
      "Alfred is deeply committed to advancing the rule of law in Tanzania and regularly contributes to legal discourse through seminars and professional engagements. His leadership has been instrumental in establishing AFRCAR Advocates as a trusted legal partner in Dar Es Salaam.",
    ],
    education: [
      { degree: "Bachelor of Laws (LL.B)", institution: "St. Augustine University of Tanzania" },
      { degree: "Postgraduate Diploma in Legal Practice", institution: "Law School of Tanzania" },
    ],
    barAdmissions: [
      "Advocate of the High Court of Tanzania and all subordinate courts",
      "Member, Tanganyika Law Society (TLS)",
    ],
    languages: ["English", "Swahili"],
    email: "info@Afrcaradvocates.com",
    phone: "0625 807 831",
  },
  {
    name: "Caroline Winfrid Ngailo",
    slug: "caroline-winfrid-ngailo",
    role: "Partner",
    image: carolineImg,
    specialties: ["Family Law", "Employment Law", "Criminal Defence"],
    bio: "Caroline is a distinguished advocate specialising in family law, employment disputes, criminal defence, and local content in the oil and gas sector.",
    fullBio: [
      "Caroline Winfrid Ngailo is a partner at AFRCAR Advocates, where she leads the firm's family law, employment, and criminal defence practice areas. Her passion for justice and unwavering dedication to her clients have earned her a reputation as one of the most diligent advocates in her field.",
      "Caroline has successfully represented clients in high-stakes family disputes, complex employment litigation, and serious criminal proceedings before the High Court and subordinate courts of Tanzania. She is known for her empathetic yet tenacious approach, ensuring that every client receives personalised and effective legal representation.",
      "Caroline is also recognised as an expert in local content within Tanzania's oil and gas sector. She advises energy sector clients, joint-venture partners, and service providers on local content compliance, procurement regulations, and stakeholder engagement strategies aligned with national legislation and international best practice.",
      "Beyond her practice, Caroline is an active advocate for women's rights and access to justice initiatives in Tanzania. She regularly participates in community legal aid programmes and mentors young lawyers entering the profession.",
    ],
    education: [
      { degree: "Bachelor of Laws (LL.B)", institution: "Mzumbe University" },
      { degree: "Postgraduate Diploma in Legal Practice", institution: "Law School of Tanzania" },
    ],
    barAdmissions: [
      "Advocate of the High Court of Tanzania and all subordinate courts",
      "Member, Tanganyika Law Society (TLS)",
    ],
    languages: ["English", "Swahili"],
    email: "carolinengailo90@gmail.com",
    phone: "+255 699 116 322",
  },
];