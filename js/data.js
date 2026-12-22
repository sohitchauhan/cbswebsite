/**
 * CBS College of Pharmacy & Technology - Core Data Store
 * Authentic data modeled from cbscolleges.in with rich metadata
 */

const CBS_DATA = {
  college: {
    name: "CBS College of Pharmacy & Technology",
    legalSociety: "Bhopal Singh Jankalyan Shiksha Samiti",
    tagline: "Excellence in Pharmaceutical Education, Research & Healthcare Innovation",
    established: "2014",
    pciCode: "PCI-299",
    hsbteCode: "128",
    affiliation: {
      bpharm: "Pt. B.D. Sharma University of Health Sciences, Rohtak",
      dpharm: "Haryana State Board of Technical Education (HSBTE), Panchkula",
      regulatory: "Pharmacy Council of India (PCI), New Delhi"
    },
    contact: {
      address: "Village Ã¢â‚¬â€œ Imamuddinpur, Darsanalaya Road, Faridabad, Haryana - 121101, India",
      landmark: "Near Ballabgarh / Delhi-Mathura Road corridor, Delhi NCR",
      phonePrimary: "+91 9910685202",
      phoneSecondary: "+91 9310123196",
      phoneTertiary: "+91 9311147611",
      whatsapp: "919310123196",
      email: "cbscollege2014@gmail.com",
      admissionsEmail: "admissions@cbscolleges.in",
      hours: "Mon Ã¢â‚¬â€œ Sat: 9:00 AM Ã¢â‚¬â€œ 5:00 PM (Sunday Closed)"
    },
    stats: [
      { number: "10+", label: "Years of Academic Legacy", icon: "award" },
      { number: "100%", label: "PCI & State Affiliated", icon: "shield-check" },
      { number: "15+", label: "Modern Research Laboratories", icon: "flask-conical" },
      { number: "1200+", label: "Successful Alumni Worldwide", icon: "users" },
      { number: "85%+", label: "Placement & Training Rate", icon: "trending-up" },
      { number: "50+", label: "Top Pharma Recruiter Ties", icon: "building" }
    ]
  },

  programs: [
    {
      id: "bpharm",
      title: "Bachelor of Pharmacy (B.Pharm)",
      badge: "PCI Approved Degree",
      level: "Undergraduate Degree",
      duration: "4 Years (8 Semesters)",
      seats: "60 Seats / Year",
      affiliation: "Pt. B.D. Sharma UHS Rohtak",
      approval: "Pharmacy Council of India (PCI-299)",
      image: "./assets/images/courses/course_bpharm.webp",
      summary: "Comprehensive 4-year degree preparing future formulation scientists, drug regulatory specialists, hospital clinicians, and pharma entrepreneurs with extensive laboratory exposure.",
      eligibility: "Candidate must have passed 10+2 (Senior Secondary) examination with Physics and Chemistry as compulsory subjects along with one of Mathematics or Biology, securing minimum 50% marks (45% for reserved category).",
      keyPillars: [
        "Hands-on Industrial Formulation & Nanotechnology",
        "Spectroscopic Analysis (UV-Vis, HPLC foundations)",
        "Pre-clinical Pharmacology & Pharmacovigilance",
        "Mandatory 150-Hour Industrial/Hospital Internship",
        "GPAT & NIPER Competitive Exam Mentorship"
      ],
      careerProspects: [
        "Formulation & Development (F&D) Scientist",
        "Drug Inspector / Assistant Drug Controller (Govt)",
        "Quality Assurance (QA) & Quality Control (QC) Officer",
        "Clinical Research Associate (CRA) & Medical Writer",
        "Product Executive in Global Pharma MNCs",
        "Higher Studies: M.Pharm, MBA (Pharma), MS Abroad"
      ],
      curriculumHighlights: [
        { sem: "Year 1", subjects: "Human Anatomy & Physiology, Pharmaceutics I, Pharmaceutical Inorganic Chemistry, Remedial Biology/Maths" },
        { sem: "Year 2", subjects: "Physical Pharmaceutics, Pharmaceutical Microbiology, Pharmacology I, Medicinal Chemistry I" },
        { sem: "Year 3", subjects: "Industrial Pharmacy, Medicinal Chemistry II, Pharmacology II, Herbal Drug Tech, Pharmacognosy" },
        { sem: "Year 4", subjects: "Instrumental Methods of Analysis, Biopharmaceutics, Pharmacy Practice, Regulatory Affairs, Project" }
      ]
    },
    {
      id: "dpharm",
      title: "Diploma in Pharmacy (D.Pharm)",
      badge: "PCI Recognized Diploma",
      level: "Diploma in Pharmacy",
      duration: "2 Years (Annual System)",
      seats: "60 Seats / Year",
      affiliation: "Haryana State Board of Technical Education (HSBTE), Panchkula",
      approval: "Pharmacy Council of India (PCI-299)",
      image: "./assets/images/courses/course_dpharm.jpg",
      summary: "Practice-driven 2-year diploma focused on medicine compounding, hospital drug dispensing, patient counseling, and retail pharmacy licensure.",
      eligibility: "Candidate must have passed 10+2 (Science Stream) examination with Physics, Chemistry and Biology/Mathematics from a recognized Education Board.",
      keyPillars: [
        "State Pharmacy Council Registration Eligibility (R.Ph)",
        "Hospital Drug Distribution & Inventory Management",
        "Community Pharmacy Practice & Patient Counseling",
        "500 Hours Practical Clinical Training in Govt Hospitals",
        "Retail & Wholesale Drug License Authority"
      ],
      careerProspects: [
        "Registered Pharmacist (R.Ph) with State Pharmacy Council",
        "Licensed Retail / Wholesale Pharmacy Owner & Chemist",
        "Hospital Pharmacist in Govt & Private Multispecialty Hospitals",
        "Medical Representative / Pharma Sales Officer",
        "Direct Lateral Entry into B.Pharm 2nd Year (3rd Sem)"
      ],
      curriculumHighlights: [
        { sem: "Year 1", subjects: "Pharmaceutics, Pharmaceutical Chemistry, Pharmacognosy, Human Anatomy & Physiology, Social Pharmacy" },
        { sem: "Year 2", subjects: "Pharmacology, Community Pharmacy & Management, Biochemistry & Clinical Pathology, Pharmacotherapeutics, Hospital & Clinical Pharmacy, Pharmacy Law & Ethics" }
      ]
    },
    {
      id: "other-courses",
      title: "Other Courses & Allied Programs (BCA, BBA, B.Ed, BMLT)",
      badge: "Group Campus Portal",
      level: "Professional & Degree Programs",
      duration: "2 - 3 Years",
      seats: "Admissions Open",
      affiliation: "Institute of Teacher's Education (IOTE) & Affiliated Universities",
      approval: "NCTE / UGC / Paramedical Recognized",
      image: "./assets/images/courses/course_other.jpg",
      externalUrl: "https://www.iote.in/",
      isExternal: true,
      summary: "Explore premier higher-education programs in Teacher Education (B.Ed, D.El.Ed), Computer Applications (BCA), Business Management (BBA), and Medical Laboratory Technology (BMLT) offered through our allied group institution portal.",
      eligibility: "10+2 / Graduation as per course norms (B.Ed, BCA, BBA, BMLT). Merit counseling & direct admission registrations open.",
      keyPillars: [
        "Bachelor of Computer Applications (BCA - 3 Years)",
        "Bachelor of Business Administration (BBA - 3 Years)",
        "Bachelor of Education (B.Ed - 2 Years) & D.El.Ed",
        "Bachelor of Medical Laboratory Technology (BMLT - 3 Years)",
        "State-of-the-Art Labs, ICT Classrooms & Placement Cell"
      ],
      careerProspects: [
        "Certified School Educator / TGT / PGT / CTET Qualified Teacher",
        "Software Engineer, Full-Stack Developer & IT Consultant",
        "Corporate Business Manager, Marketing & HR Executive",
        "Clinical Laboratory Technologist & Diagnostic Specialist"
      ],
      curriculumHighlights: [
        { sem: "Teacher Education", subjects: "B.Ed (NCTE Approved) & D.El.Ed Pedagogy, School Internships, Child Psychology, Smart ICT" },
        { sem: "IT & Computing", subjects: "BCA: Full-Stack Web Development, Python, Java, Database Management, Cloud Systems" },
        { sem: "Management", subjects: "BBA: Corporate Finance, Digital Marketing, HR Strategy, Entrepreneurship Incubation" },
        { sem: "Paramedical", subjects: "BMLT: Clinical Biochemistry, Pathology, Medical Microbiology, Diagnostic Hematology" }
      ]
    }
  ],

  departments: [
    {
      id: "pharmaceutics",
      name: "Department of Pharmaceutics",
      lead: "Ms. Meenakshi Sharma (M.Pharm)",
      icon: "pill",
      description: "Dedicated to the art and science of dosage form design, manufacturing technology, biopharmaceutics, and novel drug delivery systems (NDDS).",
      facilities: [
        "Heavy Machine Room with pilot plant equipment",
        "Single & Multi-punch rotary tablet punching machine",
        "Tablet coating pan & polishing apparatus",
        "USP dissolution test station & disintegration apparatus",
        "Ampoule washing, filling and sealing equipment"
      ]
    },
    {
      id: "chemistry",
      name: "Department of Pharmaceutical Chemistry",
      lead: "Ms. Pooja Yadav (M.Pharm)",
      icon: "flask-round",
      description: "Focuses on drug synthesis, molecular modeling, structural characterization, purity analysis, and QA/QC quality testing according to IP/BP/USP standards.",
      facilities: [
        "Double Beam UV-Visible Spectrophotometer lab",
        "Digital Polarimeter & Flame Photometer",
        "Fume extraction hoods with safety scrubbers",
        "Refractometers & Digital Melting Point Apparatus",
        "Precision analytical electronic balances (0.1 mg accuracy)"
      ]
    },
    {
      id: "pharmacology",
      name: "Department of Pharmacology & Human Anatomy",
      lead: "Mr. Rahul Verma (M.Pharm)",
      icon: "heart-pulse",
      description: "Studies drug actions, mechanisms, therapeutic efficacy, toxicology, and physiological systems using experimental and computerized simulation models.",
      facilities: [
        "Computer-Assisted Learning (CAL) software laboratory",
        "Student organ bath setups with kymographs",
        "Digital Plethysmometer & Rotarod Apparatus",
        "Elevated Plus Maze & Analgesiometer",
        "Advanced binocular research microscopes & anatomical models"
      ]
    },
    {
      id: "pharmacognosy",
      name: "Department of Pharmacognosy & Phytochemistry",
      lead: "Mr. Amit Kumar (M.Pharm)",
      icon: "leaf",
      description: "Explores the natural origin of drugs from plants, marine life, and minerals, active phytoconstituent extraction, and herbal standardization.",
      facilities: [
        "Soxhlet extraction batteries & Clevenger apparatus",
        "Botanical Herbarium containing 250+ preserved medicinal species",
        "Steam distillation units & column chromatography setup",
        "Lush on-campus Herbal Medicinal Garden with 150+ live herbs",
        "Thin Layer Chromatography (TLC) detection setups"
      ]
    },
    {
      id: "pharmacy-practice",
      name: "Department of Pharmacy Practice & Hospital Pharmacy",
      lead: "Ms. Neha Singh (M.Pharm)",
      icon: "hospital",
      description: "Trains students in prescription handling, patient counseling, adverse drug reaction (ADR) reporting, and hospital drug distribution systems.",
      facilities: [
        "Simulated Model Community Pharmacy counter",
        "Patient Counseling & Health Screening cubicle",
        "Hospital ward round & clinical case study archives",
        "Drug Information Center (DIC) database access",
        "Tie-ups with leading hospitals for clinical clerkship"
      ]
    }
  ],

  leadershipMessages: [
    {
      id: "chairman",
      role: "Chairman's Message",
      name: "Mr. Amit Bainsla",
      designation: "Chairman, CBS College of Pharmacy & Technology, Faridabad",
      qualification: "Mechanical Engineering Background",
      specialization: "Visionary Entrepreneur & Technocrat",
      experience: "Ex-HCL Technologies & Imperial Auto",
      tag: "CHAIRMAN'S DESK",
      tagColor: "#f59e0b",
      image: "./assets/images/leadership/chairman.webp",
      heading: "Empowering Healthcare Visionaries for Tomorrow's India",
      quote: "At CBS College of Pharmacy & Technology, our foundational mission is to democratize premier pharmaceutical education and build healthcare leaders with unflinching ethical integrity. Under Bhopal Singh Jankalyan Shiksha Samiti, we have fostered an ecosystem of high-tech laboratories, modern pilot plant machine rooms, and compassionate mentors so that every student who graduates from CBS becomes a beacon of innovation and healthcare leadership.",
      highlights: [
        "Mechanical Engineering Background with Experience in HCL Technologies & Imperial Auto",
        "Strengthening Academic Infrastructure, Modern Formulation Labs & Continuous Growth",
        "Empowering Young Minds through Practical Exposure, Skill Development & Industry Learning",
        "Centres of Excellence with Uncompromising Discipline, Innovation & Teamwork",
        "Nation-Building Vision: Nurturing Competent Professionals, Responsible Citizens & Leaders"
      ]
    },
    {
      id: "principal",
      role: "Principal's Message",
      name: "Dr. Tarun Virmani",
      designation: "Principal, CBS College of Pharmacy & Technology",
      qualification: "M.Pharm, PhD (Pharmaceutical Sciences)",
      specialization: "Pharmaceutics",
      experience: "20+ Years",
      scientistRank: {
        title: "Top 2% Scientists • 2026",
        subTitle: "Single-Year Data",
        globalRank: "398902",
        subFieldRank: "3583",
        image: "./assets/images/leadership/top_scientist_badge.webp"
      },
      researchProfiles: [
        {
          id: "scholar",
          title: "Google Scholar Profile",
          desc: "Citations, h-index & Publications",
          url: "https://scholar.google.com/citations?user=Z_S5XT4AAAAJ&hl=en",
          icon: "graduation-cap",
          badge: "Citations & Metrics"
        },
        {
          id: "scopus",
          title: "Scopus Author Profile",
          desc: "Elsevier Author ID: 57215013685",
          url: "https://www.scopus.com/authid/detail.uri?authorId=57215013685",
          icon: "book-open",
          badge: "Elsevier Indexed"
        }
      ],
      tag: "PRINCIPAL'S DESK",
      tagColor: "#3b82f6",
      image: "./assets/images/leadership/principal.webp",
      heading: "Fostering Scientific Temper, Research Rigor & Industry Readiness",
      quote: "Pharmaceutical sciences are the bedrock of global healthcare and life-saving discovery. As Principal, my commitment is to deliver an uncompromising standard of pedagogy combining analytical mastery with extensive hands-on laboratory experimentation. With 15+ specialized laboratories, corporate tie-ups with leading pharma MNCs, and rigorous curriculum affiliated to Pt. B.D. Sharma UHS Rohtak and HSBTE Panchkula, we nurture professionals primed for global excellence.",
      highlights: [
        "Industry-Standard Formulation Labs & Analytical HPLC Instrumentation",
        "Comprehensive Placement Drives with Sun Pharma, Cipla & Abbott",
        "Emphasis on Clinical Pharmacovigilance & Hospital Practical Exposure"
      ]
    }
  ],

  faculty: [
    {
      id: 1,
      name: "Ms. Neha Verma",
      designation: "Associate Professor",
      department: "Pharmacognosy",
      qualification: "M.Pharm",
      specialization: "Pharmacognosy",
      experience: "16 Years",
      expYears: 16,
      image: "./assets/images/faculty/fac_1.jpg"
    },
    {
      id: 3,
      name: "Ms. Preeti Arora",
      designation: "Associate Professor",
      department: "Pharmaceutical Chemistry",
      qualification: "M.Pharmacy",
      specialization: "Pharmaceutical Chemistry",
      experience: "11 Years",
      expYears: 11,
      image: "./assets/images/faculty/fac_3.jpg"
    },
    {
      id: 4,
      name: "Ms. Suruchi Yadav",
      designation: "Associate Professor",
      department: "Pharmaceutics",
      qualification: "M.Pharm (Pursuing Ph.D)",
      specialization: "Pharmaceutics",
      experience: "10 Years",
      expYears: 10,
      image: "./assets/images/faculty/fac_suruchi.jpg"
    },
    {
      id: 6,
      name: "Mr. Manish Kumar",
      designation: "Assistant Professor",
      department: "Pharmaceutics",
      qualification: "M.Pharmacy",
      specialization: "Pharmaceutics",
      experience: "5 Years",
      expYears: 5,
      image: "./assets/images/faculty/fac_manish.jpg"
    },
    {
      id: 7,
      name: "Ms. Neha Rao",
      designation: "Assistant Professor",
      department: "Pharmaceutics",
      qualification: "M.Pharmacy (Ph.D pursuing)",
      specialization: "Pharmaceutics",
      experience: "3 Years",
      expYears: 3,
      image: "./assets/images/faculty/fac_neha_rao.jpg"
    },
    {
      id: 8,
      name: "Ms. Richa Jain",
      designation: "Assistant Professor",
      department: "Pharmaceutical Chemistry",
      qualification: "M.Pharmacy",
      specialization: "Pharmaceutical Chemistry",
      experience: "3 Years",
      expYears: 3,
      image: "./assets/images/faculty/fac_20.jpg"
    },
    {
      id: 9,
      name: "Ms. Priya Kumari",
      designation: "Assistant Professor",
      department: "Pharmacology",
      qualification: "M.Pharm (Pharmacology) (Ph.D pursuing)",
      specialization: "Pharmacology",
      experience: "2.5 Years",
      expYears: 2.5,
      image: "./assets/images/faculty/fac_priya.jpg"
    },
    {
      id: 10,
      name: "Mr. Krishan Nagar",
      designation: "Assistant Professor",
      department: "Pharmaceutics",
      qualification: "M.Pharmacy",
      specialization: "Pharmaceutics",
      experience: "2 Years",
      expYears: 2,
      image: "./assets/images/faculty/fac_krishan.jpg"
    },
    {
      id: 11,
      name: "Mr. Parijat Bhardwaj",
      designation: "Assistant Professor",
      department: "Pharmaceutics",
      qualification: "M.Pharm (Pharmaceutics)",
      specialization: "Pharmaceutics",
      experience: "2 Years",
      expYears: 2,
      image: "./assets/images/faculty/fac_parijat.jpg"
    },
    {
      id: 12,
      name: "Ms. Komal",
      designation: "Assistant Professor",
      department: "Drug Regulatory Affairs",
      qualification: "M.Pharmacy (Pursuing Ph.D)",
      specialization: "Drug Regulatory Affairs",
      experience: "Fresher",
      expYears: 0,
      image: "./assets/images/faculty/fac_komal.jpg"
    },
    {
      id: 13,
      name: "Ms. Sonia",
      designation: "Lecturer",
      department: "Pharmacology",
      qualification: "B.Pharm (Pursuing M.Pharm)",
      specialization: "Pharmacology",
      experience: "Fresher",
      expYears: 0,
      image: "./assets/images/faculty/fac_sonia.jpg"
    },
    {
      id: 14,
      name: "Mr. Manoj Sharma",
      designation: "Assistant Professor",
      department: "Pharmacology",
      qualification: "M.Pharm",
      specialization: "Pharmacology",
      experience: "2.5 Years",
      expYears: 2.5,
      image: "./assets/images/faculty/fac_manoj_sharma.webp"
    },
    {
      id: 15,
      name: "Mr. Vikash Sehrawat",
      designation: "Assistant Professor",
      department: "Pharmaceutical Chemistry",
      qualification: "Master's in Pharmaceutical Chemistry",
      specialization: "Pharmaceutical Chemistry",
      experience: "1.6 Years",
      expYears: 1.6,
      image: "./assets/images/faculty/fac_vikash_sehrawat.webp"
    },
    {
      id: 16,
      name: "Ms. Nisha",
      designation: "Assistant Professor",
      department: "Quality Assurance",
      qualification: "M.Pharm",
      specialization: "Quality Assurance",
      experience: "Fresher",
      expYears: 0,
      image: "./assets/images/faculty/fac_nisha.webp"
    }
  ],

  infrastructure: [
    {
      id: "labs",
      title: "Hi-Tech Analytical Laboratories",
      category: "Academic",
      image: "./assets/images/pharma_lab.webp",
      description: "15+ modern laboratories with dedicated analytical instruments, digital precision balances, fume extractors, and automated dissolution rigs adhering to GLP standards."
    },
    {
      id: "library",
      title: "Automated Central Digital Library",
      category: "Resource",
      image: "./assets/images/modern_library.webp",
      description: "Over 8,500 physical reference volumes, 35+ national and international print journals, e-library terminals with DELNET, NDL, and ScienceDirect access."
    },
    {
      id: "campus",
      title: "CBS College Campus Main Entrance & Enclave",
      category: "Campus",
      image: "./assets/images/cbs_campus_gate.webp",
      description: "Official campus gate and lush green, pollution-free academic enclave situated along Darsanalaya Road in Faridabad with 24/7 power backup and CCTV surveillance."
    },
    {
      id: "herbal-garden",
      title: "Botanical Herbal Garden",
      category: "Specialized",
      image: "./assets/images/gallery/herbal_garden.webp",
      description: "Well-maintained botanical plot with 150+ identified medicinal plant species, drip irrigation, and classification signage for authentic pharmacognostic training."
    },
    {
      id: "classrooms",
      title: "Smart ICT-Enabled Classrooms",
      category: "Academic",
      image: "./assets/images/gallery/smart_classroom.webp",
      description: "Acoustically designed amphitheater-style lecture halls outfitted with interactive interactive flat panels, multimedia projection, and ergonomic executive seating."
    },
    {
      id: "transport",
      title: "Comprehensive Fleet Transport",
      category: "Campus",
      image: "./assets/images/infrastructure/cbs_college_bus_fleet.webp",
      description: "Dedicated GPS-tracked college bus service connecting Ballabgarh, Faridabad, Palwal, Badarpur, and South Delhi border points with certified safety escorts."
    }
  ],

  banners: [
    {
      id: "banner-01",
      title: "CBS College of Pharmacy & Technology - Visionary Leadership",
      image: "./assets/images/banners/cbs_banner_1.webp",
      category: "all"
    },
    {
      id: "banner-02",
      title: "CBS College of Pharmacy & Technology - Top 2% Scientists Recognition",
      image: "./assets/images/banners/cbs_banner_new.webp",
      category: "all"
    },
    {
      id: "banner-03",
      title: "D.Pharm Industrial Visit to Yakult Danone India - CBS College of Pharmacy & Technology",
      image: "./assets/images/banners/cbs_banner_yakult_visit.webp",
      category: "all"
    },
    {
      id: "banner-04",
      title: "One-Day Entrepreneurship Awareness Programme (EAP) - CBS College & NSIC",
      image: "./assets/images/banners/cbs_banner_eap_nsic.webp",
      category: "all"
    },
    {
      id: "banner-05",
      title: "MoU Signing Ceremony - Tabilac Pharmaceuticals & Sterile India Pvt Ltd",
      image: "./assets/images/banners/cbs_banner_mou_v2.webp",
      category: "all"
    },
    {
      id: "banner-06",
      title: "Research Incentive Policy - CBS College of Pharmacy & Technology",
      image: "./assets/images/banners/cbs_banner_5.webp",
      category: "all"
    },
    {
      id: "banner-07",
      title: "Expert Lecture on World Diabetes Day - CBS College of Pharmacy & Technology",
      image: "./assets/images/banners/cbs_banner_6.webp",
      category: "all"
    },
    {
      id: "banner-08",
      title: "Campus Placement Drive - Building Careers & Shaping Futures",
      image: "./assets/images/banners/cbs_banner_7.webp",
      category: "all"
    }
  ],
  circulars: [
    {
      id: "circ-uhsr-datesheet-nov2026",
      title: "Pt. B.D. Sharma UHS Rohtak - B.Pharmacy 2nd, 4th & 6th Sem Theory Date-Sheets (Nov-Dec 2026)",
      date: "November 13, 2026",
      category: "Examination",
      urgent: true,
      fileSize: "Official Date-Sheet PDF / Circular",
      image: "./assets/images/notices/uhsr_bpharm_datesheet_nov2026.jpg",
      summary: "Official Tentative Theory Date-Sheets released by Pt. B.D. Sharma University of Health Sciences, Rohtak for B.Pharmacy 2nd, 4th & 6th Semester examinations commencing from 23rd November 2026 (Time: 10:00 AM to 01:00 PM).",
      detailsHtml: `
        <div style="margin-bottom:0.75rem; padding:0.85rem 1rem; background:rgba(245,158,11,0.08); border-left:4px solid #f59e0b; border-radius:4px;">
          <div style="font-weight:700; color:#92400e; margin-bottom:0.35rem; font-size:0.9rem;">
            <i data-lucide="clock" style="width:14px;height:14px;display:inline-block;vertical-align:middle;margin-right:0.3rem;"></i>
            Key Examination Information:
          </div>
          <div style="font-size:0.85rem; color:#78350f; line-height:1.6;">
            • <strong>Time of Examination:</strong> 10:00 AM to 01:00 PM<br>
            • <strong>Centre of Examination:</strong> As per Roll No. Slip<br>
            • <strong>Commencement Date:</strong> 23rd November 2026 to 16th December 2026<br>
            • <strong>Applicable Batches:</strong> B. Pharmacy 2nd, 4th & 6th Semester (Pt. B.D. Sharma UHSR, Rohtak)
          </div>
        </div>
      `
    },
    {
      id: "circ-01",
      title: "Pharmacy Council of India (PCI) Approval Extension Letter for Academic Year 2026-27 & 2027-28",
      date: "October 10, 2026",
      category: "Approval",
      urgent: true,
      fileSize: "1.4 MB PDF",
      summary: "Extension of approval under Section 12 of the Pharmacy Act 1948 for B.Pharm & D.Pharm courses confirmed by PCI New Delhi."
    },
    {
      id: "circ-02",
      title: "Admissions Open 2027-28: Direct Counseling & Merit-Cum-Means Scholarship Schemes",
      date: "September 28, 2026",
      category: "Admissions",
      urgent: true,
      fileSize: "850 KB PDF",
      summary: "Notification regarding admission registration commencement for 4-Yr B.Pharm & 2-Yr D.Pharm batches with seat booking guidelines."
    },
    {
      id: "circ-03",
      title: "HSBTE Diploma in Pharmacy (D.Pharm) Annual Examinations Schedule & Admit Card Notice",
      date: "September 15, 2026",
      category: "Examination",
      urgent: false,
      fileSize: "520 KB PDF",
      summary: "Detailed date sheet for D.Pharm 1st & 2nd Year annual examinations along with lab practical viva schedules."
    },
    {
      id: "circ-04",
      title: "Pt. B.D. Sharma UHS Rohtak - B.Pharm Odd Semester Re-evaluation & Scrutiny Circular",
      date: "August 30, 2026",
      category: "Academic",
      urgent: false,
      fileSize: "680 KB PDF",
      summary: "Official university notification regarding submission of re-evaluation forms and scrutiny fees for B.Pharm students."
    },
    {
      id: "circ-05",
      title: "Annual National Pharmacy Week Celebration - Poster Competition & Guest Lecture Series",
      date: "August 18, 2026",
      category: "Events",
      urgent: false,
      fileSize: "1.1 MB PDF",
      summary: "Theme: 'Pharmacists Strengthening Health Systems' with inter-college paper presentation and cash prizes."
    },
    {
      id: "circ-06",
      title: "Campus Recruitment Drive by Mankind Pharma & Sun Pharma for 2027 Passing Out Batch",
      date: "August 05, 2026",
      category: "Placements",
      urgent: false,
      fileSize: "920 KB PDF",
      summary: "Pre-placement talk and written assessment scheduled for QA/QC and Production Trainee positions."
    },
    {
      id: "circ-07",
      title: "Constitution of Anti-Ragging Committee & Squad (Office Order Ref. No. CBS/26/5320 A)",
      date: "October 14, 2026",
      category: "Compliance",
      urgent: true,
      fileSize: "228 KB Official PDF",
      pdfUrl: "./assets/docs/committees/cbs_anti_ragging_committee_order.pdf",
      image: "./assets/docs/committees/cbs_anti_ragging_committee_order.jpg",
      summary: "Official Office Order Ref. CBS/26/5320 A issued by Dr. Tarun Virmani (Principal) constituting the Anti-Ragging Committee to enforce a zero-tolerance ragging-free campus environment.",
      detailsHtml: `
        <div style="margin-bottom:1rem; padding:0.9rem 1.1rem; background:rgba(239,68,68,0.06); border-left:4px solid #ef4444; border-radius:4px;">
          <div style="font-weight:700; color:#991b1b; margin-bottom:0.35rem; font-size:0.92rem; display:flex; align-items:center; gap:0.4rem;">
            <i data-lucide="shield-alert" style="width:16px;height:16px;"></i>
            Mandatory Statutory Compliance • Anti-Ragging Directive
          </div>
          <p style="font-size:0.85rem; color:#7f1d1d; line-height:1.6; margin:0;">
            In compliance with the directives of the policies to ensure a ragging-free environment in the institute, the <strong>Anti-Ragging Committee</strong> is hereby constituted with immediate effect under Ref. No. <strong>CBS/26/5320 A</strong> dated <strong>14-10-2026</strong>.
          </p>
        </div>

        <div style="overflow-x:auto; margin-bottom:1rem;">
          <table style="width:100%; border-collapse:collapse; font-size:0.85rem; background:#ffffff; border:1px solid #e2e8f0; border-radius:6px; overflow:hidden;">
            <thead>
              <tr style="background:#f8fafc; color:#1e293b; text-align:left; border-bottom:2px solid #e2e8f0;">
                <th style="padding:0.6rem 0.8rem; font-weight:700; width:60px;">S.No</th>
                <th style="padding:0.6rem 0.8rem; font-weight:700;">Name of Staff</th>
                <th style="padding:0.6rem 0.8rem; font-weight:700;">Designation</th>
                <th style="padding:0.6rem 0.8rem; font-weight:700;">Role</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #f1f5f9; background:#fffbeb;">
                <td style="padding:0.6rem 0.8rem; font-weight:700; color:#b45309;">1</td>
                <td style="padding:0.6rem 0.8rem; font-weight:700; color:#0f172a;">Dr. Tarun Virmani</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Principal</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#fef3c7; color:#92400e; padding:0.2rem 0.55rem; border-radius:4px; font-weight:700; font-size:0.75rem;">Chairperson</span></td>
              </tr>
              <tr style="border-bottom:1px solid #f1f5f9;">
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#64748b;">2</td>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#0f172a;">Ms. Preeti</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Assistant Professor</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#f1f5f9; color:#334155; padding:0.2rem 0.55rem; border-radius:4px; font-weight:600; font-size:0.75rem;">Member</span></td>
              </tr>
              <tr style="border-bottom:1px solid #f1f5f9;">
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#64748b;">3</td>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#0f172a;">Mr. Krishan</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Assistant Professor</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#f1f5f9; color:#334155; padding:0.2rem 0.55rem; border-radius:4px; font-weight:600; font-size:0.75rem;">Member</span></td>
              </tr>
              <tr>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#64748b;">4</td>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#0f172a;">Ms. Nisha</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Assistant Professor</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#ecfdf5; color:#047857; padding:0.2rem 0.55rem; border-radius:4px; font-weight:700; font-size:0.75rem;">Member Secretary</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:6px; padding:0.85rem 1rem; font-size:0.84rem; color:#475569; line-height:1.6; margin-bottom:1rem;">
          <strong style="color:#0f172a;">Mandate & Responsibilities:</strong> The committee shall function to prevent and address any incidents of ragging, ensure strict adherence to anti-ragging policies, and promote a safe and friendly campus environment in accordance with national UGC/PCI guidelines.<br>
          <span style="font-size:0.78rem; color:#64748b;">* This order shall remain in force until further notice (Signed by Dr. Tarun Virmani, Principal).</span>
        </div>
      `
    },
    {
      id: "circ-08",
      title: "Constitution of Gender Sensitization Committee (Office Order Ref. No. CBS/26/5321 A)",
      date: "October 14, 2026",
      category: "Compliance",
      urgent: false,
      fileSize: "210 KB Official PDF",
      pdfUrl: "./assets/docs/committees/cbs_gender_sensitization_committee_order.pdf",
      image: "./assets/docs/committees/cbs_gender_sensitization_committee_order.jpg",
      summary: "Official Office Order Ref. CBS/26/5321 A issued by Dr. Tarun Virmani (Principal) constituting the Committee against Gender Sensitization to ensure a safe, equitable, and inclusive environment.",
      detailsHtml: `
        <div style="margin-bottom:1rem; padding:0.9rem 1.1rem; background:rgba(147,51,234,0.06); border-left:4px solid #9333ea; border-radius:4px;">
          <div style="font-weight:700; color:#6b21a8; margin-bottom:0.35rem; font-size:0.92rem; display:flex; align-items:center; gap:0.4rem;">
            <i data-lucide="shield-check" style="width:16px;height:16px;"></i>
            Gender Equality & Sensitization Committee
          </div>
          <p style="font-size:0.85rem; color:#581c87; line-height:1.6; margin:0;">
            In accordance with institutional policies to promote gender equality, prevent gender-based discrimination, and create a safe and inclusive environment, the <strong>Committee against Gender Sensitization</strong> is constituted under Ref. No. <strong>CBS/26/5321 A</strong> dated <strong>14-10-2026</strong>.
          </p>
        </div>

        <div style="overflow-x:auto; margin-bottom:1rem;">
          <table style="width:100%; border-collapse:collapse; font-size:0.85rem; background:#ffffff; border:1px solid #e2e8f0; border-radius:6px; overflow:hidden;">
            <thead>
              <tr style="background:#f8fafc; color:#1e293b; text-align:left; border-bottom:2px solid #e2e8f0;">
                <th style="padding:0.6rem 0.8rem; font-weight:700; width:60px;">S.No</th>
                <th style="padding:0.6rem 0.8rem; font-weight:700;">Name of Staff</th>
                <th style="padding:0.6rem 0.8rem; font-weight:700;">Designation</th>
                <th style="padding:0.6rem 0.8rem; font-weight:700;">Role</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #f1f5f9; background:#fffbeb;">
                <td style="padding:0.6rem 0.8rem; font-weight:700; color:#b45309;">1</td>
                <td style="padding:0.6rem 0.8rem; font-weight:700; color:#0f172a;">Dr. Tarun Virmani</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Principal</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#fef3c7; color:#92400e; padding:0.2rem 0.55rem; border-radius:4px; font-weight:700; font-size:0.75rem;">Chairperson</span></td>
              </tr>
              <tr style="border-bottom:1px solid #f1f5f9;">
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#64748b;">2</td>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#0f172a;">Ms. Neha Verma</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Associate Professor</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#f3e8ff; color:#7e22ce; padding:0.2rem 0.55rem; border-radius:4px; font-weight:700; font-size:0.75rem;">Chairperson</span></td>
              </tr>
              <tr style="border-bottom:1px solid #f1f5f9;">
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#64748b;">3</td>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#0f172a;">Ms. Suruchi Yadav</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Associate Professor</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#f1f5f9; color:#334155; padding:0.2rem 0.55rem; border-radius:4px; font-weight:600; font-size:0.75rem;">Member</span></td>
              </tr>
              <tr>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#64748b;">4</td>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#0f172a;">Mr. Manish</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Assistant Professor</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#ecfdf5; color:#047857; padding:0.2rem 0.55rem; border-radius:4px; font-weight:700; font-size:0.75rem;">Member Secretary</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:6px; padding:0.85rem 1rem; font-size:0.84rem; color:#475569; line-height:1.6; margin-bottom:1rem;">
          <strong style="color:#0f172a;">Responsibilities:</strong> Responsible for creating awareness on gender equality, preventing gender-based discrimination, and addressing related grievances as per prescribed statutory norms.
        </div>
      `
    },
    {
      id: "circ-09",
      title: "Constitution of Anti-Discrimination Cell 2026-27 (Office Order Ref. No. CBS/26/5325 A)",
      date: "October 14, 2026",
      category: "Compliance",
      urgent: false,
      fileSize: "314 KB Official PDF",
      pdfUrl: "./assets/docs/committees/cbs_anti_discrimination_cell_order.pdf",
      image: "./assets/docs/committees/cbs_anti_discrimination_cell_order.jpg",
      summary: "Official Office Order Ref. CBS/26/5325 A constituting the Anti-Discrimination Cell to safeguard equality and prevent discrimination based on caste, creed, religion, language, or disability.",
      detailsHtml: `
        <div style="margin-bottom:1rem; padding:0.9rem 1.1rem; background:rgba(59,130,246,0.06); border-left:4px solid #3b82f6; border-radius:4px;">
          <div style="font-weight:700; color:#1d4ed8; margin-bottom:0.35rem; font-size:0.92rem; display:flex; align-items:center; gap:0.4rem;">
            <i data-lucide="scale" style="width:16px;height:16px;"></i>
            Anti-Discrimination & Inclusion Cell
          </div>
          <p style="font-size:0.85rem; color:#1e40af; line-height:1.6; margin:0;">
            In compliance with directives to ensure an environment free from discrimination based on caste, creed, religion, language, gender, or disability, the <strong>Anti-Discrimination Cell</strong> is constituted for the academic year 2026-27 under Ref. No. <strong>CBS/26/5325 A</strong> dated <strong>14-10-2026</strong>.
          </p>
        </div>

        <div style="overflow-x:auto; margin-bottom:1rem;">
          <table style="width:100%; border-collapse:collapse; font-size:0.85rem; background:#ffffff; border:1px solid #e2e8f0; border-radius:6px; overflow:hidden;">
            <thead>
              <tr style="background:#f8fafc; color:#1e293b; text-align:left; border-bottom:2px solid #e2e8f0;">
                <th style="padding:0.6rem 0.8rem; font-weight:700; width:60px;">S.No</th>
                <th style="padding:0.6rem 0.8rem; font-weight:700;">Name of Staff</th>
                <th style="padding:0.6rem 0.8rem; font-weight:700;">Designation</th>
                <th style="padding:0.6rem 0.8rem; font-weight:700;">Role</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #f1f5f9; background:#fffbeb;">
                <td style="padding:0.6rem 0.8rem; font-weight:700; color:#b45309;">1</td>
                <td style="padding:0.6rem 0.8rem; font-weight:700; color:#0f172a;">Dr. Tarun Virmani</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Principal</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#fef3c7; color:#92400e; padding:0.2rem 0.55rem; border-radius:4px; font-weight:700; font-size:0.75rem;">Chairperson</span></td>
              </tr>
              <tr style="border-bottom:1px solid #f1f5f9;">
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#64748b;">2</td>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#0f172a;">Ms. Neha Rao</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Assistant Professor</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#f1f5f9; color:#334155; padding:0.2rem 0.55rem; border-radius:4px; font-weight:600; font-size:0.75rem;">Member</span></td>
              </tr>
              <tr style="border-bottom:1px solid #f1f5f9;">
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#64748b;">3</td>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#0f172a;">Mr. Krishan Nagar</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Assistant Professor</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#ecfdf5; color:#047857; padding:0.2rem 0.55rem; border-radius:4px; font-weight:700; font-size:0.75rem;">Member Secretary</span></td>
              </tr>
              <tr>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#64748b;">4</td>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#0f172a;">Ms. Priya Jaiswal</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Assistant Professor</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#f1f5f9; color:#334155; padding:0.2rem 0.55rem; border-radius:4px; font-weight:600; font-size:0.75rem;">Member</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:6px; padding:0.85rem 1rem; font-size:0.84rem; color:#475569; line-height:1.6; margin-bottom:1rem;">
          <strong style="color:#0f172a;">Functions:</strong> The committee shall meet periodically to review cases, take preventive measures, monitor equality practices, and ensure institutional adherence to non-discrimination policies.
        </div>
      `
    },
    {
      id: "circ-10",
      title: "Constitution of Career Guidance & Placement Counseling Cell (Office Order Ref. No. CBS/26/5325 B)",
      date: "October 14, 2026",
      category: "Compliance",
      urgent: false,
      fileSize: "268 KB Official PDF",
      pdfUrl: "./assets/docs/committees/cbs_career_guidance_cell_order.pdf",
      image: "./assets/docs/committees/cbs_career_guidance_cell_order.jpg",
      summary: "Official Office Order Ref. CBS/26/5325 B constituting the Career Guidance Cell to facilitate counselling, skill development, industry seminars, and professional pathway planning.",
      detailsHtml: `
        <div style="margin-bottom:1rem; padding:0.9rem 1.1rem; background:rgba(16,185,129,0.06); border-left:4px solid #10b981; border-radius:4px;">
          <div style="font-weight:700; color:#065f46; margin-bottom:0.35rem; font-size:0.92rem; display:flex; align-items:center; gap:0.4rem;">
            <i data-lucide="compass" style="width:16px;height:16px;"></i>
            Career Guidance & Skill Development Cell
          </div>
          <p style="font-size:0.85rem; color:#047857; line-height:1.6; margin:0;">
            To facilitate career counselling, skill development, and guidance for students in planning their professional paths, the <strong>Career Guidance Cell</strong> is constituted under Ref. No. <strong>CBS/26/5325 B</strong> dated <strong>14-10-2026</strong>.
          </p>
        </div>

        <div style="overflow-x:auto; margin-bottom:1rem;">
          <table style="width:100%; border-collapse:collapse; font-size:0.85rem; background:#ffffff; border:1px solid #e2e8f0; border-radius:6px; overflow:hidden;">
            <thead>
              <tr style="background:#f8fafc; color:#1e293b; text-align:left; border-bottom:2px solid #e2e8f0;">
                <th style="padding:0.6rem 0.8rem; font-weight:700; width:60px;">S.No</th>
                <th style="padding:0.6rem 0.8rem; font-weight:700;">Name of Staff</th>
                <th style="padding:0.6rem 0.8rem; font-weight:700;">Designation</th>
                <th style="padding:0.6rem 0.8rem; font-weight:700;">Role</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #f1f5f9; background:#fffbeb;">
                <td style="padding:0.6rem 0.8rem; font-weight:700; color:#b45309;">1</td>
                <td style="padding:0.6rem 0.8rem; font-weight:700; color:#0f172a;">Dr. Tarun Virmani</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Principal</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#fef3c7; color:#92400e; padding:0.2rem 0.55rem; border-radius:4px; font-weight:700; font-size:0.75rem;">Chairperson</span></td>
              </tr>
              <tr style="border-bottom:1px solid #f1f5f9;">
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#64748b;">2</td>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#0f172a;">Ms. Priya Jaiswal</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Assistant Professor</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#f1f5f9; color:#334155; padding:0.2rem 0.55rem; border-radius:4px; font-weight:600; font-size:0.75rem;">Member</span></td>
              </tr>
              <tr style="border-bottom:1px solid #f1f5f9;">
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#64748b;">3</td>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#0f172a;">Ms. Neha Rao</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Assistant Professor</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#f1f5f9; color:#334155; padding:0.2rem 0.55rem; border-radius:4px; font-weight:600; font-size:0.75rem;">Member</span></td>
              </tr>
              <tr>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#64748b;">4</td>
                <td style="padding:0.6rem 0.8rem; font-weight:600; color:#0f172a;">Ms. Komal Nagar</td>
                <td style="padding:0.6rem 0.8rem; color:#475569;">Assistant Professor</td>
                <td style="padding:0.6rem 0.8rem;"><span style="background:#ecfdf5; color:#047857; padding:0.2rem 0.55rem; border-radius:4px; font-weight:700; font-size:0.75rem;">Member Secretary</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:6px; padding:0.85rem 1rem; font-size:0.84rem; color:#475569; line-height:1.6; margin-bottom:1rem;">
          <strong style="color:#0f172a;">Functions:</strong> Provides career-related information, organizes seminars/workshops, facilitates industry expert interactions, and guides students towards emerging opportunities in pharmaceutical R&D, clinical research, manufacturing, and hospital healthcare.
        </div>
      `
    }
  ],

  recruiters: [
    { name: "Sterile India Pvt Ltd", logo: "STERILE INDIA", type: "Sterile Formulations" },
    { name: "Sceptre Medical India", logo: "SCEPTRE MEDICAL INDIA", type: "Medical & Healthcare" },
    { name: "Sceptre Medical Devices", logo: "SCEPTRE MEDICAL DEVICES", type: "Medical Devices" },
    { name: "Tabilac Pharmaceuticals Pvt Ltd", logo: "TABILAC PHARMA", type: "Pharmaceuticals" },
    { name: "Sun Pharma", logo: "SUN PHARMA", type: "Top MNC" },
    { name: "Cipla", logo: "CIPLA", type: "Healthcare Giant" },
    { name: "Mankind Pharma", logo: "MANKIND", type: "Formulations" },
    { name: "Dr. Reddy's", logo: "DR. REDDY'S", type: "Global R&D" },
    { name: "Abbott Healthcare", logo: "ABBOTT", type: "Diagnostics & Pharma" },
    { name: "Apollo Pharmacy", logo: "APOLLO PHARMACY", type: "Retail Network" },
    { name: "Torrent Pharma", logo: "TORRENT", type: "Specialty Pharma" },
    { name: "Lupin Ltd", logo: "LUPIN", type: "Generic Formulations" },
    { name: "Fortis Healthcare", logo: "FORTIS", type: "Hospital Chains" },
    { name: "Zydus Lifesciences", logo: "ZYDUS", type: "Biosciences" }
  ],

  testimonials: [
    {
      name: "Priya Sharma",
      batch: "B.Pharm Batch of 2022",
      role: "Quality Assurance Specialist at Cipla Ltd",
      quote: "The hands-on instrumentation training in HPLC and UV-Vis spectrophotometry at CBS College of Pharmacy & Technology gave me a massive headstart during my industrial interview. The faculty is relentlessly supportive.",
      avatar: "./assets/images/gallery/avatar_priya.webp"
    },
    {
      name: "Amit Rawat",
      batch: "D.Pharm Batch of 2021",
      role: "Registered Pharmacist & Medical Store Chain Owner",
      quote: "Getting my registered pharmacist license right after my 2-year diploma enabled me to start my own retail pharmacy enterprise in Faridabad. CBS College of Pharmacy & Technology shaped my drug law and ethics foundations perfectly.",
      avatar: "./assets/images/gallery/avatar_amit.webp"
    },
    {
      name: "Divya Tanwar",
      batch: "B.Pharm Batch of 2023",
      role: "Clinical Data Analyst at Abbott Healthcare",
      quote: "From mock GPAT examinations to hospital clinical rounds, CBS College of Pharmacy & Technology provided an environment of uncompromising academic rigor. I am proud to be a CBSian!",
      avatar: "./assets/images/gallery/avatar_divya.webp"
    }
  ],

  approvalsList: [
    {
      body: "Pharmacy Council of India (PCI)",
      type: "Statutory Apex Regulatory Body",
      scope: "Approval of B.Pharm and D.Pharm courses under Section 12 of Pharmacy Act",
      status: "Approved & Active (Session 2026-27 & 2027-28)",
      code: "PCI-299",
      certificateUrl: "#circ-01"
    },
    {
      body: "Pt. B.D. Sharma University of Health Sciences, Rohtak",
      type: "State Medical University (Affiliating Body)",
      scope: "Affiliation for Bachelor of Pharmacy (B.Pharm 4-Year Degree)",
      status: "Affiliated & Regulated",
      code: "UHSR/Pharma/CBS",
      certificateUrl: "#circ-04"
    },
    {
      body: "Haryana State Board of Technical Education (HSBTE)",
      type: "State Technical Board (Affiliating Body)",
      scope: "Affiliation for Diploma in Pharmacy (D.Pharm 2-Year Program)",
      status: "Affiliated & Active",
      code: "HSBTE/Inst-128",
      certificateUrl: "#circ-03"
    },
    {
      body: "Bhopal Singh Jankalyan Shiksha Samiti",
      type: "Registered Educational Society",
      scope: "Promoting & Governing Body of CBS Educational Institutions",
      status: "Govt. Registered Trust",
      code: "Reg. No. 182/2013-14",
      certificateUrl: "#about"
    }
  ],

  faqs: [
    {
      q: "What is the admission procedure for B.Pharm and D.Pharm at CBS College of Pharmacy & Technology?",
      a: "Admissions are conducted through Haryana State Technical Education Society (HSTES) counseling as well as direct institutional quota on merit basis. Candidates can apply online via our Enquiry Portal or visit our Faridabad campus with their 10+2 mark sheets, transfer certificates, and category documents."
    },
    {
      q: "Is CBS College of Pharmacy & Technology approved by the Pharmacy Council of India (PCI)?",
      a: "Yes, 100%. All our pharmaceutical programs (both B.Pharm and D.Pharm) are formally approved by the Pharmacy Council of India (PCI), New Delhi under Section 12 of the Pharmacy Act, 1948. Students are fully eligible for state pharmacist registration upon graduation."
    },
    {
      q: "Which universities and boards are the programs affiliated with?",
      a: "The B.Pharm degree is affiliated to Pt. B.D. Sharma University of Health Sciences, Rohtak (Haryana's premier medical university), and the D.Pharm program is affiliated to the Haryana State Board of Technical Education (HSBTE), Panchkula."
    },
    {
      q: "Does the college provide bus transport facilities?",
      a: "Yes. CBS College of Pharmacy & Technology operates a dedicated fleet of college buses covering extensive routes across Faridabad (NIT, Old Faridabad, Sector 15/16/21), Ballabgarh, Palwal, Badarpur Border, and adjoining NCR regions with GPS monitoring and safety staff."
    },
    {
      q: "Are scholarships available for meritorious and reserved category students?",
      a: "Yes, eligible candidates from SC/ST/OBC/EWS categories can avail government Post-Matric and PMS scholarships through the Haryana government portal. In addition, CBS offers merit-based fee concessions for top rankers in 10+2 examinations."
    },
    {
      q: "What training and placement support does the college offer?",
      a: "The Training & Placement Cell provides soft skills workshops, industrial visits to pharmaceutical manufacturing hubs in Baddi and Gurugram, hospital internship placements, and on-campus placement drives with leading pharma firms like Sun Pharma, Mankind, and Cipla."
    }
  ],

  eventsAndActivities: [
    {
      id: "event-world-aids-day-2026",
      category: "events",
      typeLabel: "Community Health Drive",
      title: "World AIDS Day 2026 — HIV Awareness Rally & Nukkad Natak",
      date: "1 December 2026",
      badgeColor: "#dc2626",
      image: "./assets/images/gallery/events/aids_day_2026_1.webp",
      location: "Government Hospital Tigaon & CBS College Campus, Faridabad",
      summary: "CBS College of Pharmacy & Technology students and faculty organized a public HIV/AIDS prevention awareness rally, Red Ribbon campaign, and live Nukkad Natak (street play) at Government Hospital Tigaon, Faridabad.",
      highlights: [
        "Public HIV Prevention Awareness Rally & Red Ribbon Campaign",
        "Live Nukkad Natak (Street Play) for Patients & Citizens at Govt. Hospital Tigaon",
        "Educational Outreach on Safe Healthcare Practices & Testing Awareness",
        "Active participation by B.Pharm & D.Pharm student volunteers and faculty mentors"
      ]
    },
    {
      id: "event-diwali",
      category: "events",
      typeLabel: "Campus Cultural Event",
      title: "Campus Deepotsav & Diwali Mahotsav Celebration",
      date: "Festive Season",
      badgeColor: "#f59e0b",
      image: "./assets/images/events/event_diwali.webp",
      location: "CBS Campus Central Courtyard",
      summary: "Vibrant campus Diwali celebration with traditional diya lighting, inter-departmental Rangoli competitions, traditional festive sweets, and cultural musical performances by students and faculty.",
      highlights: [
        "Traditional Diya Lighting & Eco-Friendly Campus Celebrations",
        "Inter-Department Rangoli & Floral Art Designing Contest",
        "Faculty & Student Cultural Singing and Dance Performances",
        "Festive Address & Best Rangoli Awards by Chairman & Principal"
      ]
    },
    {
      id: "event-dandiya",
      category: "events",
      typeLabel: "Festive Celebration",
      title: "Navratri Dandiya Raas & Garba Night Extravaganza",
      date: "Navratri Festival",
      badgeColor: "#ec4899",
      image: "./assets/images/events/event_dandiya.webp",
      location: "CBS College of Pharmacy & Technology Open-Air Arena",
      summary: "Grand festive Dandiya Raas and Garba night featuring traditional folk music rhythms, colourful ethnic Gujarati & Rajasthani attire, prizes for best dancers, and joyful campus harmony.",
      highlights: [
        "Live Folk Beats, Dhol Tasha & Traditional Garba Circles",
        "Prizes for Best Traditional Attire & Dandiya King/Queen",
        "Enthusiastic participation from B.Pharm & D.Pharm students across batches",
        "Authentic food stalls, refreshments, and festive photo booths"
      ]
    },
    {
      id: "activity-seminar",
      category: "activities",
      typeLabel: "National Academic Activity",
      title: "National Academic Seminar & Expert Guest Lecture Series",
      date: "Academic Calendar",
      badgeColor: "#2563eb",
      image: "./assets/images/events/activity_seminar.jpg",
      location: "CBS Main Auditorium & Conference Hall",
      summary: "Eminent pharmaceutical scientists, clinical directors, and tech executives deliver specialized masterclasses on Novel Drug Delivery, AI in Computing, and Regulatory Affairs.",
      highlights: [
        "Keynote Addresses by Senior Pharma Industry Directors & Researchers",
        "Interactive Q&A Session on Industrial Formulations & Clinical Trials",
        "GPAT & Competitive Exam Guidance by Subject Experts",
        "Official Certificate of Participation for Registered Attendees"
      ]
    },
    {
      id: "activity-presentation",
      category: "activities",
      typeLabel: "Student Research Activity",
      title: "Scientific Poster & Live Project Research Presentations",
      date: "Quarterly Symposium",
      badgeColor: "#059669",
      image: "./assets/images/events/activity_presentation.jpg",
      location: "Academic Block Exhibition Suite",
      summary: "Students exhibit innovative capstone research projects, pharmaceutical formulation prototypes, software web applications, and scientific research posters before expert jury panels.",
      highlights: [
        "Rigorous Evaluation by University Professors & Industry Scholars",
        "Awards & Certificates of Excellence for Top Innovative Research",
        "Hands-on demonstration of working laboratory models",
        "Abstract publication in CBS Annual Student Research Compendium"
      ]
    },
    {
      id: "event-annual-fest",
      category: "events",
      typeLabel: "Annual College Fest",
      title: "'Spandan' Annual Cultural, Arts & Talent Festival",
      date: "Annual Fest",
      badgeColor: "#7c3aed",
      image: "./assets/images/events/event_annual_fest.webp",
      location: "CBS Campus Auditorium & Stage",
      summary: "Celebrated 3-day annual campus festival featuring inter-college music battles, theatrical street plays, literary debates, sports tournaments, and annual academic merit felicitations.",
      highlights: [
        "Inter-College Dance, Drama & Musical Band Competitions",
        "Star Celebrity Night with Live Musical Concert",
        "Annual Academic Excellence & Gold Medal Awards Ceremony",
        "Over 1,200+ students and alumni attending from Delhi NCR"
      ]
    },
    {
      id: "activity-workshop",
      category: "activities",
      typeLabel: "Technical Lab Activity",
      title: "Analytical Instrumentation & Machine Room Workshop",
      date: "Monthly Practical Session",
      badgeColor: "#0891b2",
      image: "./assets/images/events/activity_workshop.jpg",
      location: "Advanced Central Analytical Lab",
      summary: "Intensive hands-on practical training workshops on HPLC chromatography, UV-Vis Spectrophotometer, Tablet Punching machines, and modern pathology automated diagnostic analyzers.",
      highlights: [
        "100% Practical hands-on machine calibration and sample testing",
        "Good Laboratory Practice (GLP) & Quality Control protocols",
        "Standard Operating Procedures (SOP) documentation training",
        "One-on-one mentorship by senior Ph.D. formulation scholars"
      ]
    }
  ],

  // Academic Semester Toppers & University Rank Holders (B.Pharm & D.Pharm)
  toppers: [
    // --- 1st Semester Toppers (Batch 2025–2029) ---
    {
      id: 1,
      name: "Anju Kaushik",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy",
      semester: "1st Sem",
      semCode: "sem-1",
      batch: "Batch 2025–2029",
      rank: 1,
      rankLabel: "1st Rank",
      percentage: "82.89%",
      sgpa: "9.56",
      marks: "622 / 750",
      image: "./assets/images/toppers/topper_anju_kaushik.jpg",
      session: "Academic Session 2025–26",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      award: "1st Rank",
      awardColor: "#f59e0b",
      topSubjects: "Human Anatomy & Physiology, Pharmaceutical Analysis, Pharmaceutics"
    },
    {
      id: 2,
      name: "Kartik Sharma",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy",
      semester: "1st Sem",
      semCode: "sem-1",
      batch: "Batch 2025–2029",
      rank: 2,
      rankLabel: "2nd Rank",
      percentage: "77.06%",
      sgpa: "9.22",
      marks: "578 / 750",
      image: "./assets/images/toppers/topper_kartik_sharma.jpg",
      session: "Academic Session 2025–26",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      award: "2nd Rank",
      awardColor: "#0284c7",
      topSubjects: "Human Anatomy & Physiology, Pharmaceutical Inorganic Chemistry, Pharmaceutics"
    },
    {
      id: 3,
      name: "Shafaq",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy",
      semester: "1st Sem",
      semCode: "sem-1",
      batch: "Batch 2025–2029",
      rank: 3,
      rankLabel: "3rd Rank",
      percentage: "76%",
      sgpa: "9.10",
      marks: "570 / 750",
      image: "./assets/images/toppers/topper_shafaq.jpg",
      session: "Academic Session 2025–26",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      award: "3rd Rank",
      awardColor: "#ea580c",
      topSubjects: "Pharmaceutical Analysis, Pharmaceutics, Communication Skills"
    },

    // --- 2nd Semester Toppers (Batch 2024–2028) ---
    {
      id: 10,
      name: "Anjali",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy",
      semester: "2nd Sem",
      semCode: "sem-2",
      batch: "Batch 2024–2028",
      rank: 1,
      rankLabel: "1st Rank",
      percentage: "81.9%",
      image: "./assets/images/toppers/topper_anjali.webp",
      session: "Academic Session 2024–25",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      award: "1st Rank",
      awardColor: "#f59e0b"
    },
    {
      id: 11,
      name: "Shivam",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy",
      semester: "2nd Sem",
      semCode: "sem-2",
      batch: "Batch 2024–2028",
      rank: 2,
      rankLabel: "2nd Rank",
      percentage: "81.65%",
      image: "./assets/images/toppers/topper_shivam.webp",
      session: "Academic Session 2024–25",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      award: "2nd Rank",
      awardColor: "#0284c7"
    },
    {
      id: 12,
      name: "Faizen",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy",
      semester: "2nd Sem",
      semCode: "sem-2",
      batch: "Batch 2024–2028",
      rank: 3,
      rankLabel: "3rd Rank",
      percentage: "77.9%",
      image: "./assets/images/toppers/topper_faizen.webp",
      session: "Academic Session 2024–25",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      award: "3rd Rank",
      awardColor: "#ea580c"
    },

    // --- 4th Semester Toppers (Batch 2023–2027) ---
    {
      id: 4,
      name: "Manvi",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy",
      semester: "4th Sem",
      semCode: "sem-4",
      batch: "Batch 2023–2027",
      rank: 1,
      rankLabel: "1st Rank",
      percentage: "79.5%",
      sgpa: "9.42",
      marks: "706 / 750",
      image: "./assets/images/toppers/topper_manvi.jpg",
      session: "Academic Session 2024–25",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      award: "1st Rank",
      awardColor: "#f59e0b",
      topSubjects: "Pharmaceutics, Pharmacology, Pharmacognosy"
    },
    {
      id: 5,
      name: "Arju",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy",
      semester: "4th Sem",
      semCode: "sem-4",
      batch: "Batch 2023–2027",
      rank: 2,
      rankLabel: "2nd Rank",
      percentage: "77.4%",
      sgpa: "9.16",
      marks: "687 / 750",
      image: "./assets/images/toppers/topper_arju.jpeg",
      session: "Academic Session 2024–25",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      award: "2nd Rank",
      awardColor: "#0284c7",
      topSubjects: "Pharmaceutics, Pharmaceutical Chemistry, Pharmacology"
    },
    {
      id: 6,
      name: "Neha",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy",
      semester: "4th Sem",
      semCode: "sem-4",
      batch: "Batch 2023–2027",
      rank: 3,
      rankLabel: "3rd Rank",
      percentage: "74.0%",
      sgpa: "9.02",
      marks: "676 / 750",
      image: "./assets/images/toppers/topper_neha.jpg",
      session: "Academic Session 2024–25",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      award: "3rd Rank",
      awardColor: "#ea580c",
      topSubjects: "Pharmaceutics, Pharmaceutical Chemistry, Pharmacology"
    },

    // --- D.Pharm 1st Year Toppers (Batch 2025–2027) ---
    {
      id: 7,
      name: "Priyanka",
      course: "D.Pharm",
      courseFull: "Diploma in Pharmacy (Annual Program)",
      semester: "1st Year",
      semCode: "year-1",
      batch: "Batch 2025–2027",
      rank: 1,
      rankLabel: "1st Rank",
      percentage: "83.6%",
      sgpa: "9.60",
      marks: "836 / 1000",
      image: "./assets/images/toppers/topper_priyanka.jpg",
      session: "Annual Academic Session 2025–26",
      board: "HSBTE Panchkula (Institution Code: 128)",
      award: "1st Rank",
      awardColor: "#f59e0b",
      topSubjects: "Pharmaceutics-I, Pharmaceutical Chemistry-I, Pharmacognosy"
    },
    {
      id: 8,
      name: "Soni Kumari",
      course: "D.Pharm",
      courseFull: "Diploma in Pharmacy (Annual Program)",
      semester: "1st Year",
      semCode: "year-1",
      batch: "Batch 2025–2027",
      rank: 2,
      rankLabel: "2nd Rank",
      percentage: "82.6%",
      sgpa: "9.50",
      marks: "826 / 1000",
      image: "./assets/images/toppers/topper_soni_kumari.jpg",
      session: "Annual Academic Session 2025–26",
      board: "HSBTE Panchkula (Institution Code: 128)",
      award: "2nd Rank",
      awardColor: "#0284c7",
      topSubjects: "Human Anatomy & Physiology, Social Pharmacy, Biochemistry"
    },
    {
      id: 9,
      name: "Sanchit",
      course: "D.Pharm",
      courseFull: "Diploma in Pharmacy (Annual Program)",
      semester: "1st Year",
      semCode: "year-1",
      batch: "Batch 2025–2027",
      rank: 3,
      rankLabel: "3rd Rank",
      percentage: "82.5%",
      sgpa: "9.48",
      marks: "825 / 1000",
      image: "./assets/images/toppers/topper_sanchit.jpg",
      session: "Annual Academic Session 2025–26",
      board: "HSBTE Panchkula (Institution Code: 128)",
      award: "3rd Rank",
      awardColor: "#ea580c",
      topSubjects: "Pharmaceutics-I, Pharmaceutical Chemistry-I, Community Pharmacy"
    }
  ],

  // Official University Examination Results & Gazettes (B.Pharm & D.Pharm)
  examResults: [
    {
      id: "res-bpharm-sem1-2025-2029",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy (4 Years)",
      semester: "1st Sem",
      semesterFull: "1st Semester",
      semCode: "sem-1",
      batch: "Batch 2025–2029",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      title: "B.Pharm 1st Semester University Examination Result Gazette",
      pdfUrl: "./assets/docs/results/cbs_university_exam_result_dummy.pdf",
      fileSize: "408 KB PDF",
      session: "Academic Session 2025–26",
      declaredDate: "October 2026",
      status: "Official Verified Result",
      topScore: "Highest Score: 82.89% (Anju Kaushik)",
      badgeClass: "bpharm"
    },
    {
      id: "res-bpharm-sem4-2023-2027",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy (4 Years)",
      semester: "4th Sem",
      semesterFull: "4th Semester",
      semCode: "sem-4",
      batch: "Batch 2023–2027",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      title: "B.Pharm 4th Semester University Examination Result Gazette",
      pdfUrl: "./assets/docs/results/cbs_university_exam_result_dummy.pdf",
      fileSize: "408 KB PDF",
      session: "Academic Session 2024–25",
      declaredDate: "August 2026",
      status: "Official Verified Result",
      topScore: "Highest Score: 79.5% (Manvi)",
      badgeClass: "bpharm"
    },
    {
      id: "res-bpharm-sem2-2024-2028",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy (4 Years)",
      semester: "2nd Sem",
      semesterFull: "2nd Semester",
      semCode: "sem-2",
      batch: "Batch 2024–2028",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      title: "B.Pharm 2nd Semester University Examination Result Gazette",
      pdfUrl: "./assets/docs/results/cbs_university_exam_result_dummy.pdf",
      fileSize: "408 KB PDF",
      session: "Academic Session 2024–25",
      declaredDate: "July 2026",
      status: "Official Verified Result",
      topScore: "Pt. BD Sharma UHSR Merit Distinction List",
      badgeClass: "bpharm"
    },
    {
      id: "res-bpharm-sem3-2023-2027",
      course: "B.Pharm",
      courseFull: "Bachelor of Pharmacy (4 Years)",
      semester: "3rd Sem",
      semesterFull: "3rd Semester",
      semCode: "sem-3",
      batch: "Batch 2023–2027",
      board: "Pt. B.D. Sharma UHSR, Rohtak",
      title: "B.Pharm 3rd Semester University Examination Result Gazette",
      pdfUrl: "./assets/docs/results/cbs_university_exam_result_dummy.pdf",
      fileSize: "408 KB PDF",
      session: "Academic Session 2024–25",
      declaredDate: "March 2026",
      status: "Official Verified Result",
      topScore: "University Verified Marks & Sessional Grades",
      badgeClass: "bpharm"
    },
    {
      id: "res-dpharm-year1-2025-2027",
      course: "D.Pharm",
      courseFull: "Diploma in Pharmacy (2 Years Annual Program)",
      semester: "1st Year",
      semesterFull: "1st Year Annual Examination",
      semCode: "year-1",
      batch: "Batch 2025–2027",
      board: "HSBTE Panchkula (Institution Code: 128)",
      title: "D.Pharm 1st Year Annual Examination Result Gazette",
      pdfUrl: "./assets/docs/results/cbs_university_exam_result_dummy.pdf",
      fileSize: "408 KB PDF",
      session: "Annual Session 2025–26",
      declaredDate: "October 2026",
      status: "Official Board Result",
      topScore: "Highest Score: 83.6% (Priyanka)",
      badgeClass: "dpharm"
    },
    {
      id: "res-dpharm-year2-2023-2025",
      course: "D.Pharm",
      courseFull: "Diploma in Pharmacy (2 Years Annual Program)",
      semester: "2nd Year",
      semesterFull: "2nd Year Final Annual Examination",
      semCode: "year-2",
      batch: "Batch 2023–2025",
      board: "HSBTE Panchkula (Institution Code: 128)",
      title: "D.Pharm 2nd Year Final Annual Examination Result Gazette",
      pdfUrl: "./assets/docs/results/cbs_university_exam_result_dummy.pdf",
      fileSize: "408 KB PDF",
      session: "Annual Session 2024–25",
      declaredDate: "August 2026",
      status: "Official Board Result",
      topScore: "Final Diploma Examination Board Awardees",
      badgeClass: "dpharm"
    }
  ]
};

// Export to window
if (typeof window !== "undefined") {
  window.CBS_DATA = CBS_DATA;
}
