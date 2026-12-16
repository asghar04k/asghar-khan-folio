/**
 * Single source of truth for all portfolio content.
 * Update copy here — never in layout components.
 */

export const profile = {
  name: "Asghar Khan",
  tagline: "Master of Medical Sciences Candidate, Western University",
  location: "London, Ontario",
  shortBio:
    "Clinical ethics, patient support, and health services research, at Western's Schulich School of Medicine & Dentistry.",
  bio: "I'm a Master of Medical Sciences candidate at Western University's Schulich School of Medicine & Dentistry, following an Honours Specialization in Health Sciences (final two-year GPA of 3.97/4.0) and the 2026 recipient of the BHSc Award of Recognition. My work sits at the intersection of clinical ethics, patient support, and health services research: spanning a clinical ethics practicum at the Western Centre for Bioethics and London Health Sciences Centre, a research assistantship in the Down Syndrome Clinic at The Hospital for Sick Children, and applied AI research in geriatric medicine. I'm also the founder and president of the Western Undergraduate Research Students' Association (URSA), which I grew into a 2,000+ member research community in its first year.",
  email: "akha228@uwo.ca",
  linkedin: "https://www.linkedin.com/in/asghark/",
  // Private command center (Claude artifact, opens only for the owner).
  atlas: { label: "Atlas", href: "https://claude.ai/artifact/DkRrD8mGscY6Am37Takmvo" },
  headshot: "/images/profile/headshot.jpg",
};

export const education = [
  {
    degree: "MSc, Master of Medical Sciences (Candidate)",
    school: "Western University, Schulich School of Medicine & Dentistry",
    dates: "May 2026 – May 2027",
    note: "",
  },
  {
    degree: "BHSc, Honours Specialization in Health Sciences",
    school: "University of Western Ontario",
    dates: "Sep 2022 – Apr 2026",
    note: "Final two-year GPA: 3.97/4.0 · 2026 BHSc Award of Recognition",
  },
];

export type Role = {
  title: string;
  org: string;
  location?: string;
  dates: string;
  year: string;
  description: string;
};

export const employment: Role[] = [
  {
    title: "Patient Support: Clinical Ethics Practicum",
    org: "London Health Sciences Centre & Western Centre for Bioethics",
    location: "London, ON",
    dates: "Dec 2025 – Apr 2026",
    year: "2025–26",
    description:
      "Coordinated hospital-based ethics consultations across multiple units, managing case discussions and supporting real-time clinical decision-making involving patient care, discharge planning, and LTC/Rehab decision-making.",
  },
  {
    title: "Founder & President",
    org: "Western Undergraduate Research Students' Association",
    location: "London, ON",
    dates: "Oct 2025 – Apr 2026",
    year: "2025–26",
    description:
      "Coordinated operations, planning, scheduling, and communications across a 30+ member team, managing event logistics and ensuring efficient program delivery for a student community of over 2,000 students.",
  },
  {
    title: "Summer Research Student (SSuRe), Division of Paediatric Medicine",
    org: "The Hospital for Sick Children (SickKids)",
    location: "Toronto, ON",
    dates: "May 2025 – Aug 2025",
    year: "2025",
    description:
      "Worked within the Down Syndrome Clinic to support families following a new diagnosis through patient support initiatives, and evaluated and improved patient education and resource materials, increasing understandability by 55% and actionability by 40%. Participated in outpatient clinics and collaborated with physicians and staff.",
  },
  {
    title: "Patient/Customer Support Clerk",
    org: "Macomb Pain Management Clinic",
    location: "Shelby Township, MI",
    dates: "May 2024 – Aug 2024",
    year: "2024",
    description:
      "Managed patient intake workflows in a high-volume clinic. Supported consultations and procedural preparation, and facilitated patient communication, including with high-profile patients and professional athletes.",
  },
  {
    title: "Research Trainee",
    org: "Temerty Centre for AI Research and Education in Medicine (T-CAIREM), University of Toronto",
    location: "Toronto, ON",
    dates: "May 2023 – Nov 2025",
    year: "2023–25",
    description:
      "Contributed to a scoping review on applied AI in geriatric medicine, engaging with researchers, clinicians, and industry across the T-CAIREM community at the University of Toronto.",
  },
  {
    title: "Research Assistant",
    org: "North York General Hospital",
    location: "Toronto, ON",
    dates: "May 2023 – Aug 2025",
    year: "2023–25",
    description:
      "Conducted a comprehensive scoping review on the application and risks of artificial intelligence in the care of older adults. Collaborated with the Provincial Geriatrics Leadership of Ontario, and with NYGH and University of Toronto librarians, on the review, and engaged with healthcare startups to inform their strategic decisions using insights from the review.",
  },
  {
    title: "Marketing Specialist",
    org: "KDIT Solutions Inc.",
    location: "Alberta, Canada (Remote)",
    dates: "Jun 2023 – Sep 2023",
    year: "2023",
    description:
      "Spearheaded digital marketing initiatives, including website optimization and landing page creation for IBM Maximo software, enhancing online visibility, user engagement, and client acquisition.",
  },
  {
    title: "Retail Sales Representative",
    org: "uBreakiFix",
    location: "Ontario, Canada",
    dates: "Sep 2022 – Jan 2023",
    year: "2022–23",
    description: "Customer-facing sales and service role in a device repair retail environment.",
  },
  {
    title: "Junior Developer Assistant",
    org: "FAHM Technology Partners",
    location: "Richmond Hill, ON (Hybrid)",
    dates: "Jun 2022 – Aug 2022",
    year: "2022",
    description: "Supported development work as an early technical role prior to university.",
  },
];

export const practicum = {
  title: "Undergraduate Practicum, Western Centre for Bioethics",
  dates: "Winter 2026",
  badge: "First Undergraduate Practicum Student at the Centre",
  body: "Hospital-based ethics work in partnership with London Health Sciences Centre: clinical ethics discussions on patient autonomy, capacity, consent, and institutional decision-making across long-term care, adult mental health, and child/adolescent mental health units, alongside a research component exploring the ethics of healthcare delivery in space environments, informed by Western's Institute for Earth & Space Exploration and the Canadian Space Agency.",
  link: "https://bioethics.uwo.ca/initiatives/practicum.html",
  linkLabel: "Official practicum profile: bioethics.uwo.ca",
  reflection:
    "One of my biggest takeaways is that ethics in healthcare is not merely abstract or theoretical. It is constant, dynamic, and embedded in everyday clinical decisions.",
};

export const ursa = {
  title: "Founder & President",
  org: "Western Undergraduate Research Students' Association (URSA)",
  website: "https://www.westernursa.ca/",
  instagram: "https://www.instagram.com/westernursa/",
  narrative: [
    "I founded the Western Undergraduate Research Students' Association because I saw a gap. A lot of students were interested in research, but didn't know where to start, who to reach out to, or how to actually get involved.",
    "We built a team of 30+ executives, received 90+ applications in our first recruitment cycle, and grew a community of over 2,000 students across disciplines and faculties.",
    "Our Discovering Research & Networking Symposium was a big moment. We also hosted an Indigenous Health & Research Talking Circle, which was one of the most meaningful experiences for me personally.",
  ],
  thanks:
    "Special shoutout to my Vice Presidents: Anita Severin, Sofia Tomassini, Fiona Zhou, Lily Carson, Jenna Pavlovic, Porousha Shokoofeh, Jibraan Dhirani, and Ali Ajwani, and all the directors.",
  stats: [
    { value: "2,000+", label: "student community" },
    { value: "30+", label: "executive team" },
    { value: "90+", label: "first-cycle applications" },
  ],
  images: [
    {
      src: "/images/leadership/ursa-symposium-banner.jpg",
      alt: "Asghar Khan next to the URSA banner at the Research & Innovation Symposium",
    },
    {
      src: "/images/leadership/ursa-symposium-audience.jpg",
      alt: "Audience at the URSA Research & Innovation Symposium",
    },
  ],
};

export const leadershipRoles = [
  { title: "Executive Director", org: "Western Student Research Conference" },
  { title: "Executive Director", org: "Health Occupations Students of America (HOSA)" },
  { title: "Director, Events", org: "Dan Management Students' Association" },
  { title: "Vice President", org: "Thaqalayn Muslim Association (TMA) at Western" },
  { title: "Vice President", org: "Butterfly Effect UWO" },
  {
    title: "Team Captain",
    org: "Intramural Ball Hockey & Basketball (4+ seasons, multiple championships)",
  },
];

export const volunteering = [
  {
    title: "Client Support Volunteer",
    org: "Southwest Ontario Aboriginal Health Access Centre (SOAHAC)",
    location: "London, ON",
    dates: "Sep 2025 – Present",
    year: "2025–",
    description:
      "Direct client support: check-in, resource preparation and distribution, and coordinating weekly nutritious food boxes for 100+ families. This is also the site of the community immersion behind my Independent Study thesis.",
    crossLink: { label: "See the Independent Study thesis", to: "/research" },
    images: [
      {
        src: "/images/volunteering/soahac-ifsp-banner.jpg",
        alt: "SOAHAC's Indigenous Food Sovereignty Program banner",
        caption: "SOAHAC's Indigenous Food Sovereignty Program",
      },
      {
        src: "/images/volunteering/soahac-food-box-distribution.jpg",
        alt: "Asghar Khan among rows of crated produce ahead of weekly food box distribution",
        caption: "Prepping weekly food boxes for distribution",
      },
      {
        src: "/images/volunteering/soahac-crate-rows.jpg",
        alt: "Rows of crates full of fresh produce ready for distribution",
        caption: "Produce sorted into crates for the week's food boxes",
      },
      {
        src: "/images/volunteering/soahac-prep-room.jpg",
        alt: "The food prep and storage room ahead of a distribution day",
        caption: "The prep room ahead of a distribution day",
      },
      {
        src: "/images/volunteering/soahac-seed-sorting.jpg",
        alt: "Sorting traditional seeds by hand",
        caption: "Sorting traditional seeds",
      },
      {
        src: "/images/volunteering/soahac-community-meal.jpg",
        alt: "A community meal being served as part of the program's food gatherings",
        caption: "A community meal, part of the program's food gatherings",
      },
    ],
  },
  {
    title: "Ortho Inpatient Clinic Volunteer",
    org: "London Health Sciences Centre",
    location: "London, ON",
    dates: "Aug 2025 – Present",
    year: "2025–",
    description:
      "Weekly patient visits on the orthopaedic inpatient unit: talking with patients and building friendships through regular visits, plus a hands-on visit to CSTAR (Canadian Surgical Technologies & Advanced Robotics): practicing realistic CPR on a high-fidelity simulation mannequin capable of simulating bleeding, learning from researchers how the automated systems work, and seeing the da Vinci surgical robot in motion.",
    images: [
      {
        src: "/images/volunteering/lhsc-volunteer-vest.jpg",
        alt: "Asghar Khan in LHSC volunteer uniform at the volunteer station",
        caption: "Volunteering in the orthopaedic inpatient unit",
      },
      {
        src: "/images/volunteering/cstar-cpr-mannequin.jpg",
        alt: "A high-fidelity CPR simulation mannequin at CSTAR",
        caption: "Practicing CPR on CSTAR's high-fidelity simulation mannequin",
      },
      {
        src: "/images/volunteering/cstar-davinci-robot.jpg",
        alt: "The da Vinci surgical robot system at CSTAR",
        caption: "The da Vinci surgical robot",
      },
      {
        src: "/images/volunteering/cstar-or-room.jpg",
        alt: "A CSTAR simulation operating room",
        caption: "A CSTAR simulation operating room",
      },
    ],
  },
  {
    title: "Palliative Care Volunteer",
    org: "London Health Sciences Centre",
    location: "London, ON",
    dates: "Jul 2025 – Aug 2025",
    year: "2025",
    description: "Patient support in palliative care through regular visits.",
  },
  {
    title: "Lab Test Student Volunteer",
    org: "London Health Sciences Centre",
    location: "London, ON",
    dates: "Jun 2025 – Jul 2025",
    year: "2025",
    description: "Supported lab testing unit workflow and patient flow.",
  },
  {
    title: "Ortho Outpatient Student Volunteer",
    org: "London Health Sciences Centre",
    location: "London, ON",
    dates: "May 2025 – Jun 2025",
    year: "2025",
    description: "Patient navigation and clinic flow support in orthopaedic outpatient units.",
  },
];

export const otherVolunteering = [
  "Volunteer Notetaker, Accessibility Services, Western University (Feb–Apr 2025): took notes for students with accommodations in Dr. Jacob Shelley's Health Law 3101A course",
  "Fundraising Volunteer, Vaughan Food Bank (Sep 2018–Present, 8+ yrs): biweekly food package delivery and distribution for low-income families",
  "Fundraising Volunteer, The Corsage Project, in partnership with Children's Aid Foundation of Canada (Feb–Mar 2020): spoke to YRDSB students and staff and helped raise funds and scholarships for young women in financial difficulty",
  "Youth Volunteer, Jaffari Community Centre",
  "Volunteer, Babul Hawaij Relief Foundation",
];

export type Project = {
  title: string;
  org: string;
  year: string;
  summary: string;
  details?: string[];
  links?: { label: string; href: string }[];
  images?: { src: string; alt: string }[];
};

export const research: Project[] = [
  {
    title:
      "Chasing Clinical Utility: Clinician Challenges Evaluating the Use of Artificial Intelligence in Everyday Practice in Older Adult Care",
    org: "AGE-WELL 2026 Annual Conference, Ottawa · with Provincial Geriatrics Leadership Ontario",
    year: "2026",
    summary:
      "A poster at a national aging-and-technology conference. A scoping review that maps the evidence on AI for older adults across five clinical areas: dementia, falls, frailty, polypharmacy and home care. The bottom line: AI research is accelerating faster than clinicians can assess its real-world clinical usefulness.",
    details: [
      "Authors: Kelly A. Kay, PhD · Justin Kim, MD, CCFP · Asghar Khan, BHSc · Daniel Yacoub, MD, CCFP · Sai-Amrit Maharaj, MHSc · Nihal Haque, MD, FRCPC. Affiliations: Provincial Geriatrics Leadership Ontario, Ontario Tech University, University of Toronto, Western University, McMaster University, Scarborough Health Network.",
      "Role: co-author and presenter. Presented Nov 3, 2026.",
      "Method: searched Ovid MEDLINE, CINAHL, PsycINFO and EMBASE for studies from 2020 to August 2023 in adults aged 55 and over. 1,816 records identified, 97 studies included.",
      "I can now present a scoping review's findings to clinicians and policy audiences in one page and a few minutes of conversation.",
      "This is the next output of my earlier work on AI in geriatric medicine (see the scoping review below).",
    ],
    links: [{ label: "View the poster (PDF)", href: "/documents/agewell-2026-poster.pdf" }],
    images: [
      {
        src: "/images/research/agewell-2026-presenting-2.jpg",
        alt: "Asghar Khan standing beside his poster at the AGE-WELL 2026 conference",
      },
      {
        src: "/images/research/agewell-2026-poster-board.jpg",
        alt: "The Chasing Clinical Utility poster on its board at the AGE-WELL 2026 conference",
      },
      {
        src: "/images/research/agewell-2026-badge.jpg",
        alt: "AGE-WELL 2026 annual conference name badge",
      },
    ],
  },
  {
    title:
      "Applying a QI Framework to Improve Developmental Service Navigation in Down Syndrome Care",
    org: "The Hospital for Sick Children (SickKids)",
    year: "2025",
    summary:
      "Quality-improvement study within the Down Syndrome Clinic, evaluating and redesigning patient education and navigation resources for families after a new diagnosis.",
    details: [
      "Conference abstract and poster presented at the SSuRe Summer Research Symposium.",
      "Improved resource understandability by 55% and actionability by 40%.",
    ],
    images: [
      {
        src: "/images/research/sickkids-poster-photo.jpg",
        alt: "Asghar Khan presenting the SickKids Down Syndrome QI poster at the SSuRe Summer Research Symposium",
      },
      {
        src: "/images/research/sickkids-poster-detail.jpg",
        alt: "Full detail of the SickKids Down Syndrome QI research poster",
      },
    ],
  },
  {
    title:
      "Practical Applications of Artificial Intelligence in Geriatric Medicine: A Scoping Review",
    org: "North York General Hospital",
    year: "2025",
    summary:
      "Scoping review of applied AI in geriatric care, completed alongside the AI research assistantship at North York General Hospital.",
    details: [
      "Presented at WUHRC 2025, and as an oral talk plus poster at T-CAIREM (Temerty Centre for AI Research and Education in Medicine, University of Toronto) 2025.",
      "Co-presented with Sai-Amrit Maharaj, MHSc, CSPHP, B.Sc(hon).",
      "Supervised and mentored by Dr. Nihal Haque, MD FRCPC (Geriatrician, North York General Hospital) and Dr. Kelly Kay (Executive Director, Provincial Geriatrics Leadership Ontario).",
    ],
    images: [
      {
        src: "/images/research/wuhrc-poster-photo.jpg",
        alt: "Asghar Khan at his AI in Geriatric Medicine poster at WUHRC 2025",
      },
      {
        src: "/images/research/wuhrc-presenting.jpg",
        alt: "Asghar Khan discussing his poster with attendees at WUHRC 2025",
      },
      {
        src: "/images/research/tcairem-poster-photo.jpg",
        alt: "Asghar Khan at his poster at the T-CAIREM 2025 conference",
      },
      {
        src: "/images/research/tcairem-badge.jpg",
        alt: "T-CAIREM 2025 conference badge and program",
      },
      {
        src: "/images/research/ai-geriatrics-poster-detail.jpg",
        alt: "Full detail of the AI in Geriatric Medicine scoping review poster",
      },
    ],
  },
  {
    title: "AI-Powered Wearable Sensors for Fall Detection in Older Adults",
    org: "STEM Fellowship, National Inter-University Health Data and AI Inquiry Program, University of Toronto",
    year: "2025",
    summary:
      "A systematic review examining the reliability of AI-enabled wearable technologies for detecting falls in older adults: sensor types, algorithms, and validation methods across the literature, identifying strengths, limitations, and opportunities for innovation.",
    details: [
      "Presented as an oral talk at the 2025 National Inter-University Health Data and AI Inquiry Program (Hart House, University of Toronto), hosted by STEM Fellowship.",
      "Team: Jenna Pavlovic, Ameera Khwaja, Maria Tassopoulos, Emma Massaro, and Asghar Khan.",
    ],
    images: [
      {
        src: "/images/research/stem-fellowship-presenting.jpg",
        alt: "Asghar Khan presenting the AI fall-detection wearables review at Hart House, University of Toronto",
      },
      {
        src: "/images/research/stem-fellowship-venue.jpg",
        alt: "Asghar Khan presenting at the podium at Hart House for the STEM Fellowship program",
      },
      {
        src: "/images/research/stem-fellowship-team.jpg",
        alt: "The AI fall-detection wearables review team at the University of Toronto",
      },
    ],
  },
  {
    title: "Space Medicine Scoping Review",
    org: "Western Centre for Bioethics",
    year: "2026",
    summary:
      "Healthcare delivery and ethical responsibility in space environments, informed by Western's Institute for Earth & Space Exploration and the Canadian Space Agency. Completed as the research component of the bioethics practicum.",
    links: [
      { label: "Practicum profile", href: "https://bioethics.uwo.ca/initiatives/practicum.html" },
    ],
  },
];

export const thesis = {
  title:
    "Informed Consent & Decision-Making for Indigenous Peoples Living with Disabilities in Canada: A Scoping Review",
  subtitle: "Independent Study / 4th-year thesis",
  supervisor: "Supervised by Dr. Jacob Shelley, Faculty of Health Sciences, Western University",
  presented: "Presented December 2025",
  landAcknowledgement:
    "Presented on the traditional lands of the Anishinaabe, Haudenosaunee, and Lūnaapéewak peoples (including the Chippewas of the Thames First Nation, the Oneida Nation of the Thames, and the Munsee-Delaware Nation), with respectful acknowledgement of Walpole Island First Nation (Bkejwanong Territory) for welcoming participation in traditional food and hunting practices.",
  overview:
    "A scoping review examining consent as a structural barrier at the intersection of disability and Indigeneity in Canada. It maps existing literature, identifies legal, ethical, and policy frameworks, examines Indigenous perspectives on health, healing, and relational care, and highlights systemic gaps, including family burden in navigating services and transition gaps between childhood and adult care systems.",
  objectives: [
    "Map the existing literature.",
    "Identify legal, ethical, and policy frameworks.",
    "Examine Indigenous perspectives on health, healing, and relational care.",
    "Highlight systemic gaps, including service navigation and childhood-to-adult transitions.",
  ],
  community:
    "Rooted in ongoing volunteering with SOAHAC's Indigenous Food Sovereignty Program, informed by conversations with SOAHAC's team, plus insight from SickKids' ABILITY Program and Developmental Services Ontario.",
  acknowledgements: [
    "Dr. Jacob Shelley (supervisor)",
    "SOAHAC's Indigenous Food Sovereignty Program Coordinator, Indigenous Dietitian, Indigenous Chef, Developmental Services Worker, and Social Worker",
    "Liz Wemigwans, Traditional Healer",
    "Western Libraries (search strategy support)",
  ],
  whyICare:
    "This research started from personal experience, not just academic interest. Watching a family member navigate the healthcare system while in hospital made it clear that barriers to care are rarely just medical. They're rooted in language, culture, power, and assumptions about whose needs are treated as straightforward and whose aren't. Being present for that, and seeing how much depended on who happened to be advocating in the room, became the foundation for my interest in disability, consent, and advocacy-focused research.",
};

export const awards = [
  {
    title: "BHSc Award of Recognition",
    year: "2026",
    note: "Awarded annually to one BHSc student for academic achievement, leadership, character, and community commitment.",
    image: "/images/awards/bhsc-award-diploma.jpg",
  },
  {
    title: "Conference Travel Award",
    year: "2026",
    note: "Approximately $1,500 for conference registration, travel, and accommodation to attend the 2026 AGE-WELL Annual Conference in Ottawa, awarded after our research abstract was accepted for poster presentation. I was selected as the graduate student to represent Provincial Geriatrics Leadership Ontario and present our work evaluating the clinical utility of AI in older-adult care.",
  },
  { title: "Western Scholarship of Distinction", year: "2022", note: "$3,500" },
  { title: "Health Innovation Award", year: "", note: "" },
  { title: "Dean's Honour List", year: "", note: "" },
  {
    title: "Top Student Recognition: Physics I & II",
    year: "",
    note: "99% (Physics I) and 103% (Physics II)",
  },
  { title: "Department of Physics/Astronomy In-Course Distinction", year: "", note: "" },
  { title: "Youth Excellence Award", year: "", note: "" },
];

export type CliftonStrength = { rank: number; name: string; description: string };

export const cliftonStrengths: CliftonStrength[] = [
  {
    rank: 1,
    name: "Futuristic",
    description:
      "You are inspired by the future and what could be. You energize others with your visions of the future.",
  },
  {
    rank: 2,
    name: "Competition",
    description:
      "You measure your progress against others' performance. You strive to win first place and revel in contests.",
  },
  {
    rank: 3,
    name: "Ideation",
    description:
      "You are fascinated by ideas. You are able to find connections between seemingly disparate phenomena.",
  },
  {
    rank: 4,
    name: "Activator",
    description:
      "You can make things happen by turning thoughts into action. You want to do things now rather than simply talk about them.",
  },
  {
    rank: 5,
    name: "Positivity",
    description:
      "You have contagious enthusiasm. You are upbeat and can get others excited about what they are going to do.",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  certNumber?: string;
  pdf: string;
  summary: string;
  reflection: string;
};

// Completed as part of the summer seminar series (Interdisciplinary Skill Development), duplicated
// here as short entries; the full certificate and reflection live on the Seminars page.
export const certifications: Certification[] = [
  {
    title: "TCPS 2: CORE 2022",
    issuer: "Panel on Research Ethics",
    date: "May 20, 2023",
    certNumber: "0000930733",
    pdf: "/documents/tcps2-core-2022-certificate.pdf",
    summary:
      "Course on Research Ethics, based on the Tri-Council Policy Statement: Ethical Conduct for Research Involving Humans.",
    reflection:
      "Required training before conducting any human-subjects research in Canada: consent, privacy, and participant risk.",
  },
  {
    title: "Building Inclusivity through Anti-Racism",
    issuer: "Office of Equity, Diversity & Inclusion, Western University",
    date: "",
    pdf: "/documents/anti-racism-certificate.pdf",
    summary: "Completed through Western's Office of Equity, Diversity & Inclusion.",
    reflection:
      "How racism operates structurally, not just interpersonally, and what building real inclusion actually takes.",
  },
  {
    title: "Western Required Training",
    issuer: "Western Human Resources (LMS)",
    date: "Issued May 25, 2026",
    pdf: "/documents/western-required-training-summary.pdf",
    summary:
      "Biosafety, laboratory safety, WHMIS, accessibility, and health and safety awareness training required for lab and campus roles.",
    reflection:
      "The safety and compliance training required before any hands-on lab work: biosafety, lab safety, and WHMIS.",
  },
];

export const hobbies = [
  {
    title: "Ball Hockey",
    body: "Team captain, intramural league.",
  },
  {
    title: "Ice Hockey",
    body: "Playing since I was 5 years old.",
    image: "/images/hobbies/ice-hockey-bench.jpg",
  },
  {
    title: "Basketball",
    body: "Team captain, intramural league.",
  },
  {
    title: "Golf",
    body: "Playing since I was 12, and recently got back into it.",
    image: "/images/hobbies/golf.jpg",
  },
  {
    title: "Hunting",
    body: "Time outdoors and traditional food and hunting practices, including with Walpole Island First Nation (Bkejwanong Territory).",
    image: "/images/hobbies/hunting.jpg",
  },
];

export const ventures = {
  garden: [
    {
      title: "Investing",
      status: "Active",
      body: "An ongoing interest in markets and early-stage healthcare ideas. Details kept intentionally brief.",
    },
  ],
  graveyard: [
    {
      title: "Luxe Detailing",
      logo: "/images/ventures/luxe-logo.jpg",
      dates: "Grade 12 – 2nd year of university",
      epitaph: "Rest in soap suds. A few hundred cars later, homework won.",
      body: "A mobile auto detailing business: interior, exterior, and ceramic coating. Detailed a couple hundred cars over the run before shutting it down once it became too time-consuming to keep up with alongside school.",
    },
    {
      title: "Safety Stuff Plus",
      logo: "/images/ventures/safety-stuff-plus-logo.jpg",
      dates: "Spring 2020 (high school)",
      epitaph: "Flattened the curve, then flattened itself.",
      body: "Launched at the very start of COVID-19 to supply businesses with PPE in wholesale quantities: face shields, masks, gloves, sneeze guards, point-of-sale safety guards, and social distancing floor stickers. Generated roughly $20,000 in sales.",
      images: [
        {
          src: "/images/ventures/safety-stuff-plus-stickers.jpg",
          alt: "Safety Stuff Plus social distancing floor stickers",
        },
        {
          src: "/images/ventures/safety-stuff-plus-flyer.jpg",
          alt: "Safety Stuff Plus point-of-sale safety guard product flyer",
        },
      ],
      links: [
        { label: "Product flyer (PDF)", href: "/images/ventures/safety-stuff-plus-flyer.pdf" },
      ],
    },
    {
      title: "Drip Apparel",
      logo: "/images/ventures/drip-apparel-logo.jpg",
      dates: "High school – end of 1st year of university",
      epitaph: "Retired the throwback shorts, kept the receipts.",
      body: "A throwback sports apparel brand: retro jerseys and shorts sourced through a manufacturer in China. Generated roughly $8,000 in sales before winding down.",
      images: [
        {
          src: "/images/ventures/drip-apparel-inventory-1.jpg",
          alt: "Drip Apparel inventory: retro jerseys",
        },
        {
          src: "/images/ventures/drip-apparel-inventory-2.jpg",
          alt: "Drip Apparel inventory: throwback shorts",
        },
        {
          src: "/images/ventures/drip-apparel-inventory-3.jpg",
          alt: "Drip Apparel inventory: throwback shorts",
        },
      ],
    },
    {
      title: "Mustang Tutors",
      logo: "/images/ventures/mustang-tutors-logo.png",
      dates: "2nd year of university",
      epitaph: "Taught a lesson in trust, the hard way.",
      body: "A peer-tutoring venture at Western. Shut down after tutors started booking private sessions directly with students, bypassing the platform, and the overhead of managing the team became too much to sustain.",
    },
  ],
};

export const posts = [
  {
    title: "Accepting my MMS offer",
    date: "June 2026",
    body: "I'm excited to share that I have accepted my offer to Western University's Master of Medical Sciences (MSc) program through the Schulich School of Medicine & Dentistry. I'm grateful for the opportunity to continue my education at Western and to build on the foundation that my undergraduate experience has given me.",
  },
  {
    title: "BHSc Award of Recognition",
    date: "July 2026",
    body: "As I reflect on convocation and the completion of my BHSc at Western University, I'm grateful to have been selected as the 2026 recipient of the BHSc Award of Recognition, presented annually to a single BHSc student who demonstrates academic achievement, leadership, character, and a commitment to the School of Health Studies.",
  },
];

export const mmsCourses = [
  // Active courses first so they group together visually on the courses grid,
  // ahead of the greyed-out "coming soon" ones.
  {
    slug: "communicating-science",
    title: "Communicating Science in the 21st Century",
    description: "Translating research for public, clinical, and policy audiences.",
    active: true,
  },
  {
    slug: "academic-integrity-professionalism",
    title: "Academic Integrity and Professionalism",
    description: "Professional conduct and integrity across research settings.",
    active: true,
  },
  {
    slug: "science-policy",
    title: "Science Policy",
    description: "How evidence moves into policy and practice.",
    active: true,
  },
  {
    slug: "ethical-research-practices",
    title: "Ethical Research Practices",
    description: "Research ethics frameworks and their application in practice.",
    active: true,
  },
  {
    slug: "designing-analyzing-research",
    title: "Designing, Analyzing & Interpreting Medical Science Research",
    description: "Study design, analysis, and critical interpretation of medical science research.",
    active: true,
  },
  {
    slug: "data-science",
    title: "Data Science",
    description: "Applied data handling and analysis for health research.",
    active: true,
  },
  {
    slug: "research-excellence-diversity",
    title: "Research Excellence Through Diversity",
    description: "Equity, diversity, and inclusion as drivers of research quality.",
    active: false,
  },
  {
    slug: "ip-implementation-commercialization",
    title: "Intellectual Property, Implementation & Commercialization",
    description: "From discovery to implementation and commercialization pathways.",
    active: false,
  },
];

export type SelectedWorkItem = {
  title: string;
  task: string;
  actions: string;
  results: string;
  documents?: { src: string; label: string }[];
  references?: { src: string; alt: string; caption: string; href?: string }[];
  heroImage?: { src: string; alt: string; caption?: string; href?: string };
  audio?: { src: string; podcastName: string; description: string };
  links?: { label: string; href: string }[];
  video?: { src: string; poster?: string; caption: string };
  table?: { caption: string; columns: string[]; rows: string[][]; note?: string };
};

export type CourseDetail = {
  /** Original intro, shown under the page title (courses presented before the Dec 2026 update). */
  intro?: string;
  /** 2 to 3 sentences, shown first on newer course pages as "What this course was about". */
  summary?: string;
  selectedWork: SelectedWorkItem[];
  alsoInThisCourse: { intro: string; topics: string[] };
  reflection: string[];
};

export const courseDetails: Record<string, CourseDetail> = {
  "communicating-science": {
    intro:
      "This course was about making science understandable to everyone, not just other scientists. It covered microteach presentations, a group lay summary, a SciComm grant proposal with peer review and response letters, predatory publishing and preprints, storytelling with visiting author Dr. Adrian Owen, and a closing debate on open science, alongside nine weekly LinkedIn posts translating each class into a public reflection for a professional audience.",
    selectedWork: [
      {
        title: 'SciComm Outreach Proposal, "From Research to Reality"',
        task: "Write a science communication outreach proposal, building on our earlier Layman Summary of Dr. Adrian Owen's consciousness research, which is what first connected me to his work.",
        actions:
          "Designed Western Research in Action, an event hosted by URSA (the research organization I founded and lead), built around storytelling over technical findings, drawing on Dr. Owen's approach in Into the Gray Zone. Grounded it in URSA's real numbers (100+ attendees, 18 speakers, 2,000+ student community) and wrote out the full grant proposal: need, rationale, implementation, evaluation.",
        results:
          "I can now turn a research question into a fundable, audience-first pitch instead of just a summary. A complete proposal I actually want to bring to life through URSA, not just a class exercise.",
        documents: [{ src: "/documents/scicomm-outreach-proposal.pdf", label: "Proposal" }],
        references: [
          {
            src: "/images/mms-courses/into-the-gray-zone-cover.jpg",
            alt: "Into the Gray Zone by Dr. Adrian Owen",
            caption: "Into the Gray Zone, Dr. Adrian Owen",
            href: "https://www.amazon.com/dp/150113521X",
          },
          {
            src: "/images/mms-courses/ursa-logo.png",
            alt: "Western URSA logo",
            caption: "Western URSA",
            href: "https://www.westernursa.ca/",
          },
        ],
      },
      {
        title: "Peer Review & Response Letter",
        task: "Complete the course's peer-review cycle from both sides: review a classmate's proposal, then respond to the feedback I received on my own.",
        actions:
          "As reviewer, I evaluated a classmate's \"MedTok Mythbusters\" proposal, a TikTok initiative countering health misinformation, praising its practicality while pushing for a clearer objective and a more realistic impact plan. As author, I responded to my own feedback by agreeing to add a risk-mitigation section, cite real URSA data for credibility, and tighten the proposal's framing.",
        results:
          "I can now give specific, actionable feedback as a reviewer, and respond to critique with actual changes instead of just accepting or dismissing it.",
        documents: [
          { src: "/documents/peer-review.pdf", label: "Peer Review" },
          { src: "/documents/response-letter.pdf", label: "Response Letter" },
        ],
      },
      {
        title: '"Beyond the Abstract" Podcast',
        task: 'Create a 10-minute episode for "Beyond the Abstract," a fictional science communication podcast, breaking down a recent peer-reviewed research article for a general audience: the question it asked, why it matters, what it found, and its limitations. Covered a 2025 Nature Genetics study, "Decomposition of phenotypic heterogeneity in autism reveals underlying genetic programs," examining how distinct autism profiles may correspond to different genetic patterns and developmental pathways.',
        actions:
          "Built a scripted panel-style conversation, a host plus a few expert voices, to walk a general audience through the study step by step: why the researchers set out to test whether autism represents one condition or several biologically distinct ones, how a generative mixture modeling approach on phenotype data from over 5,000 children identified four distinct autism subtypes, how those subtypes lined up with different genetic signatures and different windows of brain development, and where the study's limitations are, from parent-reported data to a lack of diversity in the sample.",
        results:
          "I can now take a dense, statistically heavy paper and find the actual narrative in it: a question, a method, a finding, a limitation, without flattening the nuance that makes the science honest. Structuring that as a conversation instead of a lecture also pushed me to translate real statistical machinery, like mixture modeling and latent classes, into something a non-scientist could follow without ever hearing that jargon out loud. That's a skill I want to keep using anywhere I have to explain research to someone outside the field, from patients to policymakers.",
        audio: {
          src: "/audio/beyond-the-abstract-episode.mp3",
          podcastName: "Beyond the Abstract",
          description: "A Nature Genetics study on the genetics behind different autism profiles.",
        },
        links: [
          {
            label: "Read the study on PubMed",
            href: "https://pubmed.ncbi.nlm.nih.gov/40634707/",
          },
        ],
      },
    ],
    alsoInThisCourse: {
      intro: "Beyond the proposal and peer-review cycle, this course also included:",
      topics: [
        "Microteach presentations",
        "Group Layman Summary",
        "Predatory publishing & preprints",
        "Storytelling with Dr. Adrian Owen",
        "Closing debate on open science",
        "9 weekly LinkedIn reflections",
      ],
    },
    reflection: [
      "This course built my ability to communicate science to different audiences, starting with the Microteach presentations (which had nothing to do with science but got everyone comfortable speaking to an unfamiliar audience), through the Layman Summary, and the SciComm Proposal, Peer Review, and Response Letter sequence, which walked through grant writing and publication as if it were a real project. My weekly LinkedIn posts extended that practice by translating each class for a professional network every week.",
      "The part that pushed me the most was our closing debate, where I was assigned to argue a position I didn't initially agree with. I'd avoided debate-style classes since elementary school, so choosing to represent my team as one of the speakers, and having our own research change my mind on the issue, ended up being the most valuable part of the course for me.",
      "This course gave me the confidence to communicate my ideas, and I want to carry that into more difficult conversations around ethics and professionalism in the next course: getting better at analyzing situations from multiple perspectives and connecting my clinical ethics experience at LHSC to our case discussions.",
    ],
  },
  "academic-integrity-professionalism": {
    intro:
      "A case-based course on ethics and professionalism in research, clinical work, and industry: real cases of misconduct and retraction, plus sessions on professional values, teamwork, and AI ethics.",
    selectedWork: [
      {
        title: "Obokata Case Brief: The STAP Stem Cell Controversy",
        task: "Analyze the STAP stem cell scandal: Dr. Haruko Obokata's celebrated Nature papers on reprogramming cells into stem cells were retracted after manipulated images and irreproducible results came to light.",
        actions:
          "Broke down what made the science so exciting, then the misconduct itself and the human pressures behind it: a new lab at 30, a decade-long rival hypothesis, and a culture that rewards novelty over careful replication.",
        results:
          "The assignment itself was small, but what it taught me wasn't. Misconduct rarely comes from one bad decision; it builds from pressure, incentives, and good intentions left unchecked. I can now break down a case like this by its root causes, not just its facts, a skill that applies well beyond research, to any academic or professional setting where pressure to deliver can tempt people to cut corners.",
        heroImage: {
          src: "/images/mms-courses/obokata-guardian-lab.jpg",
          alt: "The Guardian article 'What pushes scientists to lie? The disturbing but familiar story of Haruko Obokata', showing Obokata working in her laboratory in Kobe",
          caption: "Source: The Guardian, Photograph: Jiji Press/AFP/Getty Images",
          href: "https://www.theguardian.com/science/2015/feb/18/haruko-obokata-stap-cells-controversy-scientists-lie",
        },
      },
      {
        title: "Retraction Story Assignment",
        task: "Choose a real retracted paper from Retraction Watch and dig into why it was retracted, whether misconduct was involved, and what could have prevented it.",
        actions:
          "Chose the TOGETHER trial's metformin-for-COVID-19 study, retracted after its own authors discovered a miscount in primary outcome events that had stopped the trial early on faulty grounds. Traced how the mistake happened, argued it showed no intentional misconduct since the authors caught and self-reported it, and proposed stronger data-verification procedures. Used the case as an example of a retraction handled with integrity: transparency over self-protection.",
        results:
          "I can now tell an honest, self-reported error apart from real misconduct, and I picked up a concrete data-verification habit I plan to apply to my own research, and to any professional setting where getting it right matters more than covering a mistake.",
        links: [
          {
            label: "Retraction Watch: the TOGETHER trial retraction",
            href: "https://retractionwatch.com/2025/11/20/lancet-journal-retracts-covid-19-metformin-paper-nearly-2-years-after-authors-request-correction/",
          },
        ],
        heroImage: {
          src: "/images/mms-courses/retraction-watch-metformin.jpg",
          alt: "The retracted TOGETHER trial metformin paper, stamped RETRACTED",
          caption: "Source: Retraction Watch",
          href: "https://retractionwatch.com/2025/11/20/lancet-journal-retracts-covid-19-metformin-paper-nearly-2-years-after-authors-request-correction/",
        },
      },
      {
        title: "AI Misconduct and Prevention",
        task: "Design a plausible, hard-to-detect way AI could be misused to commit research misconduct, then propose a real countermeasure, an assignment built to make the risks concrete.",
        actions:
          "Proposed an AI-assisted literature-search model that would quietly adjust search terms until it retrieved evidence supporting a predetermined conclusion, grounded in my own experience running a large scoping review where I saw how many ordinary decisions go into a search strategy. Argued this would be hard to catch since the final search would still pass a basic reproducibility check. Proposed extending the existing PRESS guideline to require researchers to justify their search decisions and declare AI wasn't used to steer the outcome.",
        results:
          "I can now spot how AI tools can quietly bias a search while it still looks methodologically sound, a risk I hadn't considered in my own scoping review until this assignment, and I can turn a risk like that into an actual policy fix. That's not just a research skill: anywhere AI supports a decision, from clinical practice to industry, someone needs to be able to catch that kind of hidden bias.",
        heroImage: {
          src: "/images/mms-courses/ai-misconduct-flowchart.jpg",
          alt: "Flowchart of a hidden, iterative AI search-manipulation strategy, showing how a reproducible search can still be biased",
        },
      },
    ],
    alsoInThisCourse: {
      intro: "Beyond these three assignments, this course also covered:",
      topics: [
        "Academic integrity",
        "Lab professionalism",
        "Professional values",
        "Effective teamwork",
        "Clinical professional conduct",
        "Professionalism case studies",
        "AI ethics",
        "Ethical Dilemmas assignment",
        "Final group presentations",
      ],
    },
    reflection: [
      "These three assignments pushed me to think about research misconduct less as a single bad decision and more as something that builds up through career pressure, institutional incentives, and good intentions gone unchecked. The Obokata case made that clear: none of the individual pressures she was under justified what happened, but understanding them changed how I think about prevention. It's not enough to tell people not to falsify data; the systems around researchers need to make honesty the easier path.",
      "The AI Misconduct assignment hit closest to home, since I built the scenario directly out of my own experience running a large scoping review. It was uncomfortable to realize how easily a legitimate-looking search strategy could hide bias.",
      "Going into my next course, I want to carry that same scrutiny into my own research practices: being more deliberate about documenting and justifying methodological decisions as I make them, not just when someone asks.",
    ],
  },
  "science-policy": {
    intro: `A month-long policy simulation where four of us worked as a federal "policy team" tackling a real health policy issue end to end: from literature review and stakeholder mapping through to a proposed regulatory solution, alongside sessions on how government works, risk and change management, and performance measurement. The three entries below trace that same project, our team's file on Sex- and Gender-Based Analysis Plus (SGBA+) in drug development, from research to a proposed solution.`,
    selectedWork: [
      {
        title: "Literature Review & Environmental Scan: SGBA+ in Drug Development",
        task: "As a four-person policy team, build the literature review and environmental scan that would ground a month-long federal policy simulation: identifying why Sex- and Gender-Based Analysis Plus (SGBA+) still isn't fully integrated into Canadian drug development, and what's already been tried elsewhere.",
        actions: `Individually wrote the paper's introduction and its section on underrepresentation of women in cardiovascular research, grounding the whole team's paper in the FDA's history of formally excluding women from early-phase trials from 1977 to 1993, and in concrete consequences like 8 of the 10 prescription drugs withdrawn from the U.S. market between 1997 and 2001 posing greater risk to women. Combined that with teammates' sections on biological sex mechanisms, clinical presentation differences, and intersectional gaps to produce the full team paper, then helped translate the findings into our "Overview of Challenges" presentation to open the policy simulation.`,
        results:
          "A literature base solid enough to carry the rest of the month's work: establishing that the real problem wasn't just underrepresentation in trials, but that even the sex data that is collected often isn't properly analyzed.",
        documents: [{ src: "/documents/sgba-literature-review.pdf", label: "Literature Review" }],
      },
      {
        title: "Interest-Holder Engagement Strategy",
        task: "Map the full stakeholder landscape for a proposed federal SGBA+ regulatory change, from Health Canada and Cabinet to international regulators, funders, industry, and patient advocacy groups, and build a real engagement plan for each.",
        actions:
          "Worked with the team to profile each stakeholder using a RACI framework (Responsible, Accountable, Consulted, Informed): Health Canada and the Governor in Council, international regulators like the FDA, EMA, and ICH, funders CIHR and NIH, pharmaceutical manufacturers including Apotex and Sanofi Pasteur, and patient advocacy groups like the Society for Women's Health Research and the Centre of Excellence for Women's Health, assessing each one's priority, power, likely reaction, and a concrete engagement plan.",
        results:
          "A full interest-holder engagement strategy spanning government, international regulators, funders, industry, and patient groups: the kind of document a real federal policy team would need in hand before proposing a regulatory change.",
        heroImage: {
          src: "/images/mms-courses/sgba-health-canada-raci.jpg",
          alt: "Slide from the team's Interest-Holder Engagement Strategy profiling Health Canada: importance, RACI role, engagement goals, likely reaction, and engagement plan",
        },
        documents: [
          { src: "/documents/sgba-engagement-strategy.pdf", label: "Engagement Strategy" },
        ],
        links: [
          { label: "Health Canada", href: "https://www.canada.ca/en/health-canada.html" },
          { label: "CIHR", href: "https://cihr-irsc.gc.ca/" },
          { label: "FDA", href: "https://www.fda.gov/" },
          { label: "EMA", href: "https://www.ema.europa.eu/" },
          { label: "ICH", href: "https://www.ich.org/" },
          { label: "NIH", href: "https://www.nih.gov/" },
        ],
      },
      {
        title: "Developing the Solution: Closing the Gaps",
        task: `Turn the team's research into an actual two-part policy solution, and defend it against the specific barriers that had stalled SGBA+ adoption for years. My piece: writing the "Challenges to be Addressed" section.`,
        actions: `Authored the section explaining why past SGBA+ policy hadn't worked: a "minimal-compliance culture" where researchers checked the sex-inclusion box without conducting real disaggregated analysis, and the fact that most existing mandates apply to human trials but not the earlier preclinical animal studies that shape them. Argued that our team's two-part solution closed both gaps directly: strengthening CIHR funding requirements to mandate sex-disaggregated preclinical data, feeding into a Health Canada regulatory amendment once that evidence base existed. Helped bring the full solution into our closing Mini-Strategy Presentation to the class.`,
        results:
          "A defensible two-part federal policy solution built on real regulatory levers, CIHR funding conditions and a Food and Drug Regulations amendment, rather than just a recommendation with no mechanism behind it.",
        documents: [{ src: "/documents/sgba-solutions.pdf", label: "Solution" }],
      },
    ],
    alsoInThisCourse: {
      intro: "Beyond the SGBA+ policy file itself, this course also covered:",
      topics: [
        "How government works",
        "Government policy levers",
        "Risk management",
        "Project & change management",
        "Performance measurement",
        "Careers in government",
        "Government cover letter",
        "Final presentations to a guest evaluator",
      ],
    },
    reflection: [
      "This course made policy work feel real in a way that's hard to get from a lecture. Carrying one file, SGBA+ in drug development, through an entire month, from the literature review all the way to a defensible regulatory solution, showed me how much groundwork sits underneath a single policy recommendation: the evidence has to hold up, the stakeholders have to be mapped honestly, and the solution has to name a real lever, not just a good idea.",
      `Writing the "Challenges to be Addressed" section pushed me to think harder about why well-intentioned policy sometimes doesn't work, not because people disagree with it, but because it isn't specific enough to close the actual gap. That's a lesson I want to carry beyond this course: a recommendation is only as strong as the mechanism behind it.`,
    ],
  },
  "ethical-research-practices": {
    summary:
      "This course asked when research is justified, not just how to make it safer. We wrote about animal research, toured an animal facility, worked through a community research case, and drafted and reviewed a research ethics board application as a group.",
    selectedWork: [
      {
        title: 'Animal Investigation Blog: "Can a lab animal have dignity?"',
        task: "Write a short blog post on whether a lab animal can have dignity.",
        actions:
          "Argued that sentience, not intelligence or usefulness, is what makes an animal's interests matter, drawing on Canada's 2026 animal ethics principles and reporting guidelines for animal studies.",
        results:
          "I can now take a clear, defended position for a public audience, and I now check length and add an AI-use statement before I submit.",
        documents: [{ src: "/documents/animal-investigation-blog.pdf", label: "Blog post" }],
      },
      {
        title: "Community Research Ethics Case Study",
        task: "Analyze a proposed study with a community food-support program for risks to consent and confidentiality.",
        actions:
          "Flagged three risks: staff recruiting clients at food pickup, a gift card that depended on taking part, and sharing client-level data with the agency. Proposed independent recruitment, aggregate-only reporting and accessible formats.",
        results:
          "I can now spot where power imbalances undermine voluntary consent, and I will carry that into my community rotation.",
        documents: [
          {
            src: "/documents/community-research-ethics-case-study.pdf",
            label: "Case study",
          },
        ],
      },
      {
        title: "Three-Minute Video: the 3Rs in a Real Lab",
        task: "Explain replace, reduce and refine (the 3Rs) in a three-minute video with one slide, using a real published experiment.",
        actions:
          "Applied the 3Rs to a published Khokhar Lab experiment on how a high dose of edible THC affects brain activity and behaviour in rats, and whether the effects differ by sex.",
        results:
          "I can now explain an ethics framework in three minutes and tie it to a real lab's work, which helped when I later joined that lab for my basic science rotation.",
        video: {
          src: "/video/3rs-video.mp4",
          poster: "/images/mms-courses/3rs-video-slide.jpg",
          caption: "Applying the 3Rs to an edible cannabis experiment (3 min)",
        },
      },
    ],
    alsoInThisCourse: {
      intro: "Beyond these three pieces, this course also included:",
      topics: [
        "Animal research regulations",
        "Transparent reporting of animal studies",
        "Foundations of human research ethics",
        "A group case-study exercise",
        "A tour of an animal research facility",
        "A group research ethics board application and mock review",
        "An opinion paper on animal ethics",
      ],
    },
    reflection: [
      "I went in treating the 3Rs as the core of animal ethics. Writing about whether a lab animal can have dignity changed that: the 3Rs mostly answer how to reduce harm, not whether causing it is justified. Touring an animal facility and seeing well-cared-for animals showed me that good care and justified use are separate questions.",
      "The human research sessions changed how I think about consent. Frameworks are written in response to harm and can still miss people, so I now look harder at who holds power in a study, like a client who feels grateful to a food-support program.",
      "The research ethics board simulation showed me a habit to fix. My group ranked studies by instinct, then looked for a principle that fit. In my next course I will write down who is affected, the risks and benefits, and what the literature says before we decide.",
    ],
  },
  "designing-analyzing-research": {
    summary:
      "This course was about what makes a research result trustworthy: study design, controls, replication and choosing the right method for the question. Using ALS as a running example, we compared model organisms, critiqued original papers, summarized clinical trials and wrote about how to fix the reproducibility crisis.",
    selectedWork: [
      {
        title: "Clinical Trial Summaries",
        task: "Summarize two published clinical trials: one on preventing RSV in healthy infants, and one on a drug for ALS.",
        actions:
          "Checked each summary line by line against the original paper, and kept to what each trial showed, not later news such as the ALS drug's later withdrawal from the market. I chose the RSV trial because of my work at SickKids.",
        results: "I can now read a trial for what it shows rather than what is said about it.",
        documents: [{ src: "/documents/clinical-trial-summaries.pdf", label: "Trial summaries" }],
      },
      {
        title: "Research Paper Critique: Structured Abstract",
        task: "Write a structured abstract (Background, Methods, Results, Conclusions) for a published ALS study.",
        actions:
          "Condensed a 2022 JAMA Neurology study into about 295 words. It tested whether a protein called TDP-43 building up in nerve bundles within muscle could help diagnose ALS during life. I tied each limitation to what the results could and could not support, using feedback from my first critique.",
        results:
          "I can now condense a dense paper into what a busy reader needs and judge whether a marker is useful for diagnosis.",
        documents: [{ src: "/documents/research-paper-abstract.pdf", label: "Abstract" }],
      },
      {
        title: "Model Organism Team Presentation: Yeast",
        task: "With a randomly assigned team, present yeast as a model organism for ALS research (15 minutes plus a one-page handout).",
        actions:
          "Covered yeast's background and history, and replaced secondary web sources with primary journal and database citations in our shared reference library.",
        results:
          "I can now learn an unfamiliar model system quickly and cite primary sources. Yeast has no nervous system, yet it folds and clears proteins much as human cells do, so a model does not have to look like humans to be useful.",
        documents: [{ src: "/documents/yeast-background-history-slides.pdf", label: "My slides" }],
      },
    ],
    alsoInThisCourse: {
      intro: "Beyond these three pieces, this course also included:",
      topics: [
        "Fields of biomedical research at Western",
        "Clinical versus basic research",
        "The reproducibility crisis (two short essays)",
        "Qualitative research",
        "Modern research methods",
      ],
    },
    reflection: [
      "I learned to judge a finding by whether it would hold up when repeated. CENTAUR, a small trial where a new drug slowed decline in ALS, was approved and later withdrawn when a larger trial failed to confirm it. The reproducibility sessions showed me the same problem in lab research, where vague methods and unpublished negative results make work hard to repeat.",
      "My thinking was challenged on writing. I considered it a strength, but feedback on my essays said my sentence structure made my arguments hard to follow. My abstract, with its tight structure and word limit, was praised for clarity, which taught me that I focus on the ideas I want to get across and overlook how someone else will read them.",
      "Going forward I check claims against the original paper, plan the statistics before collecting data, and read my writing aloud and ask a peer to review it before I submit.",
    ],
  },
  "data-science": {
    summary:
      "This course taught me to analyze health data in R and to be sceptical of numbers before believing them. We learned why a summary statistic can hide the story, what a p-value can and can't tell you, and how to work out whether a positive test result is really positive.",
    selectedWork: [
      {
        title: "Assignment: Critiquing a Cancer-Microbiome Paper and Its Replication",
        task: "Critique a well-known cancer-microbiome paper and its independent replication, using R.",
        actions:
          "Looked at the hypothesis, confounders, expected effect size, and why the replication found a much smaller effect. The original reported an average 415-fold increase, but the median was only 3.15, so a few large values were likely pulling the average up.",
        results:
          "I can now read a headline number critically: check the mean against the median, the sample size, and how many comparisons were made.",
        documents: [{ src: "/documents/microbiome-paper-critique.pdf", label: "Report" }],
        links: [
          {
            label: "Open the R Markdown report",
            href: "/documents/microbiome-paper-critique.html",
          },
        ],
      },
      {
        title: "Does a Positive Rapid Test Mean You Have COVID?",
        task: "Work out what a positive or negative rapid COVID test really tells you at different levels of prevalence.",
        actions:
          "Started with one million people in each scenario and counted true and false positives. At 1% prevalence, 5,000 of 10,000 cases are caught, but 4,950 healthy people also test positive, so a positive result is right only about half the time.",
        results:
          "I can now explain why a test's accuracy depends on who is being tested, which matters to any clinical or policy audience.",
        table: {
          caption: "Chance of having COVID after a test (assumes the test catches half of cases)",
          columns: ["Scenario", "If positive", "If negative"],
          rows: [
            ["1% prevalence, no symptoms", "50.25%", "0.51%"],
            ["1% prevalence, symptoms", "84.03%", "2.58%"],
            ["10% prevalence, no symptoms", "91.74%", "5.29%"],
            ["10% prevalence, symptoms", "99.01%", "33.44%"],
          ],
          note: "Specificity set at 99.5%, as in my R code.",
        },
      },
      {
        title: "Learning R and the Oral R Test",
        task: "Learn the basics of R and reason through code in a one-on-one oral test (5 to 7 minutes, pencil and paper, reasoning valued over exact syntax).",
        actions: "Details to be added.",
        results: "Details to be added.",
      },
    ],
    alsoInThisCourse: {
      intro: "Beyond these three pieces, this course also included:",
      topics: [
        "R basics",
        "Anscombe's quartet",
        "P-values and their limits",
        "Conditional probability and Bayes",
        "Power and sample size",
        "Multiple testing",
        "Clustering and principal component analysis",
        "Compositional data",
      ],
    },
    reflection: [
      "The piece that stuck with me compared the same data from two studies. The original reported an average 415-fold increase, but the median was only 3.15, and the replication found an average of about 5. Same data, two different stories.",
      "It taught me to plot the data and ask who a number describes before I believe it. The test-accuracy exercise showed the same thing: a positive result means very different things depending on who was tested.",
    ],
  },
};

export type RotationDeliverable = {
  title: string;
  body: string;
  image?: { src: string; alt: string };
  link?: { label: string; href: string };
  pairs?: { src: string; alt: string; caption: string }[];
  steps?: { label: string; text: string }[];
  stats?: { value: string; label: string }[];
};

export type MmsRotation = {
  slug: string;
  title: string;
  description: string;
  partner?: string;
  /** Short badge shown on the card and the page, for example "Starting January 2027". */
  status?: string;
  summary: string;
  doingHeading: string;
  doing: string[];
  learning?: string;
  deliverables: RotationDeliverable[];
  photos?: { src: string; alt: string; caption: string }[];
  note?: string;
  certifications?: { title: string; pdf: string }[];
  reflection: string[];
  comingNote?: string;
};

export const mmsRotations: MmsRotation[] = [
  {
    slug: "basic-science",
    title: "Basic Science Rotation",
    description:
      "A placement in the Khokhar Lab at Western, which studies why addiction and serious mental illness so often occur together.",
    partner: "Khokhar Lab, Western University",
    summary:
      "I joined the Khokhar Lab with my capstone team. The lab studies why addiction and serious mental illness so often occur together, and how substance use changes brain function and behaviour. We learned how brain tissue is prepared for study, took part in the steps that follow perfusion, sat in on lab meetings, and I rebuilt the lab's public website.",
    doingHeading: "What I did",
    doing: [
      "Started with a needs assessment with Dr. Jibran Khokhar and his lab manager, which set our deliverable: a full rebuild of the lab's public website.",
      "Observed perfusion, then, under the supervision of a lab member, helped move fixed brains into a sucrose solution and freeze them on dry ice for storage at -80°C.",
      "Sat in on lab meetings, including a practice talk on how repeated cannabis vapour exposure affects movement and body temperature in rats, and saw the 3D-printed equipment the lab builds for its own experiments.",
      "Rebuilt the lab's public website, whose news and publications had not been updated since 2024, and delivered it on December 7.",
      "Handed the site over to the lab's own GitHub and hosting accounts, with a guide so Dr. Khokhar can request changes in plain language. He has already started using it.",
      "Presented the rotation to the program with my team as \"Caught in the Midbrain\".",
    ],
    deliverables: [
      {
        title: "The new lab website",
        body: "A full refresh of an old Google Site: a plain-language research question, profile cards for the team, every paper in one place, and paths for students who want to join.",
        image: {
          src: "/images/mms-rotations/khokhar-website-home.jpg",
          alt: "Home page of the new Khokhar Lab website, with a one-line mission and lab statistics",
        },
        link: { label: "Visit khokharlab.com", href: "https://khokharlab.com" },
        stats: [
          { value: "89", label: "papers listed, newest first" },
          { value: "28", label: "current members featured" },
          { value: "25", label: "alumni added" },
        ],
      },
      {
        title: "Before and after",
        body: "What changed, page by page. I can now take a dense, outdated site and rebuild it so a non-specialist can follow the science.",
        pairs: [
          {
            src: "/images/mms-rotations/khokhar-website-before-after-1-home.jpg",
            alt: "Home page before and after",
            caption:
              "Home: static banner and blocks of text became a video header, a one-line mission and lab stats.",
          },
          {
            src: "/images/mms-rotations/khokhar-website-before-after-2-research.jpg",
            alt: "Research page before and after",
            caption:
              "Research: one dense paragraph of jargon became a plain-language question and featured papers.",
          },
          {
            src: "/images/mms-rotations/khokhar-website-before-after-3-team.jpg",
            alt: "Team page before and after",
            caption:
              "Team: a long bio in a single text block became profile cards with roles, links and expandable details.",
          },
          {
            src: "/images/mms-rotations/khokhar-website-before-after-4-publications.jpg",
            alt: "Publications page before and after",
            caption:
              "Publications: a plain list that stopped in 2024 became all 89 papers with featured cards.",
          },
          {
            src: "/images/mms-rotations/khokhar-website-before-after-5-news.jpg",
            alt: "News page before and after",
            caption:
              "News: a feed whose latest post was June 2024 became an up-to-date list tagged by type and filterable by year.",
          },
          {
            src: "/images/mms-rotations/khokhar-website-before-after-6-gallery.jpg",
            alt: "Gallery page before and after",
            caption: 'Gallery: a single "click here" link became photos and videos on the page.',
          },
          {
            src: "/images/mms-rotations/khokhar-website-before-after-7-join-us.jpg",
            alt: "Join us page before and after",
            caption:
              "Join us: one line with an email address became clear paths for undergraduates, graduate students and postdocs.",
          },
        ],
      },
      {
        title: "Preparing brain tissue: what we saw and did",
        body: "Four steps that turn a brain into something you can examine under a microscope. Perfusion is done by trained lab members; our team helped with the steps after it under supervision.",
        steps: [
          {
            label: "Preserve (observed)",
            text: "Blood is replaced with a fixative that keeps the brain intact.",
          },
          {
            label: "Protect (hands-on)",
            text: "We moved the fixed brains into a sugar solution that protects them from ice damage.",
          },
          {
            label: "Store (hands-on)",
            text: "We froze the brains on dry ice, wrapped them and stored them at -80°C.",
          },
          {
            label: "Examine (next step)",
            text: "The brain is sliced into thin sections to check that a fluorescent sensor sits in the right region before any data are analysed.",
          },
        ],
      },
      {
        title: "What the lab's data looks like",
        body: "Two examples of what this preparation makes possible.",
        pairs: [
          {
            src: "/images/mms-rotations/khokhar-brain-section.jpg",
            alt: "A thin brain section glowing green under a fluorescence microscope",
            caption:
              "A brain section under the microscope. The green signal shows where a fluorescent calcium sensor is expressed, which the lab checks before analysing any recordings.",
          },
          {
            src: "/images/mms-rotations/khokhar-cluster-plot.jpg",
            alt: "A colourful cluster plot with groups of points labelled 0 to 31",
            caption:
              "A cluster plot from the lab's analysis work, grouping cells with similar profiles so patterns across thousands of cells can be seen at once.",
          },
        ],
      },
    ],
    photos: [
      {
        src: "/images/mms-rotations/khokhar-team-at-bench.jpg",
        alt: "My capstone team smiling at a lab bench in the Khokhar Lab",
        caption: "My team at the bench during tissue preparation.",
      },
      {
        src: "/images/mms-rotations/khokhar-asghar-at-bench.jpg",
        alt: "Me working at a lab bench in the Khokhar Lab",
        caption: "Getting hands-on with the steps after perfusion.",
      },
      {
        src: "/images/mms-rotations/khokhar-teammate-freezing-step.jpg",
        alt: "A teammate in gloves holding a foil-wrapped sample at the bench",
        caption: "Wrapping a frozen sample in foil before storage.",
      },
      {
        src: "/images/mms-rotations/khokhar-dry-ice-freezing.jpg",
        alt: "Labelled tubes standing in a box of dry ice",
        caption: "Freezing on dry ice, before storage at -80°C.",
      },
      {
        src: "/images/mms-rotations/khokhar-cryostat.jpg",
        alt: "A cryostat used to cut frozen tissue into thin sections",
        caption: "The cryostat that cuts frozen tissue into thin sections.",
      },
      {
        src: "/images/mms-rotations/khokhar-slides.jpg",
        alt: "A tray of labelled microscope slides with stained tissue sections",
        caption: "Sections mounted on slides, ready for staining and imaging.",
      },
      {
        src: "/images/mms-rotations/khokhar-microscope.jpg",
        alt: "A microscope with a slide on the stage",
        caption: "The microscope used to image the sections.",
      },
      {
        src: "/images/mms-rotations/khokhar-lab-run.jpg",
        alt: "Lab members in a circle on the grass after a group run, with the run's route and stats overlaid",
        caption: "A lab outing: the neuroscience grad run.",
      },
      {
        src: "/images/mms-rotations/khokhar-lab-coat-drawing.jpg",
        alt: "Markers next to a hand-drawn rat face on a white lab coat",
        caption: "Decorating the lab coat, one rat at a time.",
      },
      {
        src: "/images/mms-rotations/khokhar-lab-coat.jpg",
        alt: "A white lab coat covered in handwritten notes and drawings, with a large Khokhar Lab logo on the back",
        caption: "A lab coat signed and decorated by the lab.",
      },
    ],
    reflection: [
      "I saw how much planning goes into one result you can trust, which connects directly to what I learned in my research design course.",
      "The website was my way of making the lab's science easier for the public to follow, which matches my goal of getting evidence to the people who need it.",
      "At a lab meeting, Dr. Khokhar and the team pushed a presenter to explain why the findings matter beyond the lab and to walk the audience through one result at a time. It was the same lesson I was applying to the website: research only reaches people if they can follow it.",
      "Next, our team hopes to try hands-on sectioning under supervision. Dr. Khokhar also suggested we write up our rotation and what it meant to us, so we are each brainstorming ideas over the break to bring to him in January.",
    ],
  },
  {
    slug: "community-engaged-learning",
    title: "Community Engaged Learning Rotation",
    description:
      "A placement with Merrymount, a family support and crisis centre in London and St. Thomas.",
    partner: "Merrymount",
    summary:
      "Merrymount is a family support and crisis centre that has served children and families in London and St. Thomas, Ontario, for over 150 years. With my capstone team, I helped design a resource for parents and started projects to help the agency grow its programs.",
    doingHeading: "What I did",
    doing: [
      "Designed an infographic that shows parents how Merrymount's parenting programs connect. It is finished and in use.",
      "Started an environmental scan of attachment-focused programs around the world for children aged 0 to 6.",
      "Started an anti-racism resource to help staff talk with children and parents about racism.",
      "Toured the London and St. Thomas sites, including day treatment and an overnight unit for children.",
      "Presented the rotation to the program on December 11.",
    ],
    deliverables: [
      {
        title: "Secure Roots program flow infographic",
        body: "The agency wanted families to see at a glance how its attachment-based parenting programs connect. We showed five design options, then revised the chosen one with our agency supervisor: rewording the descriptions, renaming the first program so the flow reads in order, moving the registration code and adding the logo as a watermark. The supervisor shared it with a colleague who found it very helpful, and mentioned we might make another.",
        image: {
          src: "/images/mms-rotations/merrymount-secure-roots-infographic.jpg",
          alt: "Secure Roots Program Flow infographic showing three connected parenting programs",
        },
      },
      {
        title: "Mid-year presentation",
        body: "On December 11, our team presented the rotation to the program, including the Secure Roots infographic and the projects we will continue with the agency in the winter term.",
      },
    ],
    photos: [
      {
        src: "/images/mms-rotations/merrymount-team-at-centre.jpg",
        alt: "My community rotation team in front of the Merrymount wall",
        caption: "My community rotation team at Merrymount.",
      },
      {
        src: "/images/mms-rotations/merrymount-team-holiday.jpg",
        alt: "My community rotation team at a holiday display",
        caption: "My team at the end of the fall term.",
      },
      {
        src: "/images/mms-rotations/st-thomas-city-hall.jpg",
        alt: "St. Thomas city hall on a sunny day",
        caption: "St. Thomas, home to Merrymount's second site.",
      },
      {
        src: "/images/mms-rotations/merrymount-lobby.jpg",
        alt: "The Merrymount lobby",
        caption: "The Merrymount lobby.",
      },
    ],
    note: "I also completed Merrymount's online orientation and training modules.",
    certifications: [
      {
        title: "Merrymount Orientation 2025",
        pdf: "/documents/merrymount-orientation-2025-certificate.pdf",
      },
      {
        title: "Workplace Violence and Harassment Training",
        pdf: "/documents/merrymount-workplace-violence-harassment-certificate.pdf",
      },
      {
        title: "Health and Safety Rights and Responsibilities",
        pdf: "/documents/merrymount-health-safety-certificate.pdf",
      },
    ],
    reflection: [
      "A program existing isn't the same as people using it. We went to observe a parenting group and no families came, and after repeated empty sessions our team and supervisor agreed to stop attending. It made our capstone question real: mistrust and other barriers decide who walks through the door.",
      "In the winter term, our team will continue the environmental scan and the anti-racism resource for the agency.",
    ],
  },
  {
    slug: "clinical-science",
    title: "Clinical Science Rotation",
    description: "A placement in psychiatry at a London hospital, starting in January.",
    status: "Starting January 2027",
    summary:
      "My clinical rotation starts in January 2027 in psychiatry at Victoria Hospital (London Health Sciences Centre), with a team working in child and adolescent mental health and addictions. I will do it with my capstone team, and I did clinical ethics rounds at this hospital in my undergraduate degree.",
    doingHeading: "What I'll be doing",
    doing: [
      "Updating a literature review.",
      "Writing a manuscript to submit to a journal.",
      "Observing in clinic on Thursdays, about 4 hours a week.",
    ],
    learning:
      "I want to learn how clinicians build trust in a short visit, which links to the mistrust theme in our capstone.",
    deliverables: [],
    reflection: [],
    comingNote: "Coming in April: artifacts and a reflection will be added after the rotation.",
  },
];

export const mmsCapstone = {
  workingTitle: "Mistrust and access to mental health care",
  teamName: "The Dopaminions",
  question:
    "How do mistrust and other systemic barriers influence access to mental health care among marginalized populations in Canada?",
  problem:
    "Many marginalized people still can't or won't use mental health services, even when the services exist. The question isn't only whether care is available. It's why it isn't used.",
  milestones: [
    {
      label: "Milestone 1",
      title: "Environmental scan and project plan",
      when: "Aug 26 to 28, 2026",
      body: "We mapped the barriers marginalized groups face in getting mental health care, built a search strategy, and wrote an executive summary. Feedback: organize by barrier (stigma, mistrust, cultural fit), not by population.",
      status: "done" as const,
    },
    {
      label: "Milestone 2",
      title: "Systematic review",
      when: "Nov 2026",
      body: "Our team's systematic review pulled together 144 studies. We kept the full scope rather than narrowing to a few groups.",
      status: "done" as const,
    },
    {
      label: "Milestone 3",
      title: "Final report and presentations",
      when: "Report Mar 2027; presentations Apr 2 and 5, 2027",
      body: "We will add what our team learned in its rotations, write calls to action, then aim for a journal.",
      status: "next" as const,
    },
  ],
  numbers: [
    { value: "4,534", label: "records found in 4 databases" },
    { value: "2,808", label: "titles and abstracts screened, after 1,726 duplicates removed" },
    { value: "430", label: "full texts sought" },
    { value: "144", label: "studies included" },
  ],
  numbersNote:
    "Each record was screened by two reviewers. Quality was checked with a standard checklist for mixed-methods studies, and barriers were mapped with an access-to-care framework.",
  role: [
    "Screened titles and abstracts, then full texts, in Covidence.",
    "Extracted data and checked the quality of included studies.",
    "Made our team's figures, including the study-flow diagram below.",
  ],
  found: [
    "Stigma was reported far more often than mistrust across the studies, even though we started from mistrust. That counts how often each was reported, not how much each matters.",
    "Mistrust is learned. It builds from past experiences with systems.",
    "Barriers feed each other.",
  ],
  artifacts: [
    {
      title: "Pitch slide",
      note: "Milestone 1: how we framed the problem.",
      src: "/images/mms-capstone/dopaminions-pitch-slide.jpg",
      alt: "The Dopaminions pitch slide: the barriers to accessing and using mental health resources among marginalized populations in Canada, with our working definition, stakeholders, key takeaways and goal",
    },
    {
      title: "Study-flow diagram",
      note: "Milestone 2: from 4,534 records to 144 included studies.",
      src: "/images/mms-capstone/review-study-flow-diagram.jpg",
      alt: "Flow diagram of the review: 4,534 records identified, 2,808 screened, 430 full texts sought, 144 studies included",
    },
    {
      title: "Barriers chart",
      note: "Milestone 2: how often each barrier appeared across the 144 studies.",
      src: "/images/mms-capstone/review-barriers-chart.jpg",
      alt: "Bar chart of barriers by number of studies, led by stigma in 95 studies, cultural fit or safety in 73, discrimination or racism in 64 and mistrust in 51",
    },
  ],
  papers: [
    {
      title: "Milestone 2: Systematic review",
      note: "Our team's full review paper (44 pages): 144 studies on how mistrust and other barriers shape access to mental health care.",
      pdf: "/documents/capstone/milestone-2-systematic-review.pdf",
      preview: "/images/mms-capstone/papers/m2-preview.jpg",
    },
    {
      title: "Milestone 1: Environmental scan",
      note: "Mapping the barriers marginalized groups face in Canada's mental health system, and who holds a stake in fixing them.",
      pdf: "/documents/capstone/milestone-1-environmental-scan.pdf",
      preview: "/images/mms-capstone/papers/m1scan-preview.jpg",
    },
    {
      title: "Milestone 1: Executive summary",
      note: "Our problem, research question, progress and next steps on one page.",
      pdf: "/documents/capstone/milestone-1-executive-summary.pdf",
      preview: "/images/mms-capstone/papers/m1exec-preview.jpg",
    },
  ],
  photo: {
    src: "/images/mms-capstone/team-holiday-photo.jpg",
    alt: "The four members of our capstone team in front of a holiday display",
    caption: "Our capstone team at a holiday display.",
  },
  reflection: [
    "Services only help if people trust them.",
    "Our team started from mistrust, but the evidence put stigma first. Letting the evidence lead, rather than the idea I walked in with, is the habit I want to keep.",
  ],
};

export const seminarFall = {
  title: "Career Development and Communication Skills",
  term: "Fall term",
  summary:
    "A weekly seminar on the career and communication side of research, plus a passport of campus research seminars. My focus this term was explaining where I'm headed and what I'm learning from each part of the program, in plain language.",
  featured: [
    {
      slug: "fall-goal",
      title: "My goal: get evidence to the people who need it most",
      kind: "Video",
      setup: "A short video pitching one story that connects every part of the program.",
      whatIDid:
        "I named my goal for the year: learning how to move evidence from the lab and the literature to the people who need it most. I built it across three strands and walked through each rotation and our team's systematic review.",
      strands: [
        {
          label: "Science",
          text: "How evidence is made and how strong it is. Lab rotation and our team's systematic review.",
        },
        {
          label: "Community",
          text: "Why people do or don't use care. Community rotation and clinic visits.",
        },
        {
          label: "Communication",
          text: "Explaining it in plain words. The lab website, the infographic and this video.",
        },
      ],
      whatStuck: "Services only help if people trust them.",
      note: "The video itself will be added after review.",
    },
    {
      slug: "fall-passport",
      title: "Seminar passport and reflection",
      kind: "Reflection",
      setup:
        "The passport asks for a set number of research seminars across campus, each with a short reflection.",
      attended: [
        { date: "Oct 15", text: "Memorial lecture at the medical school." },
        {
          date: "Nov 12",
          text: "History of medicine visiting lecture on plague, smallpox and HIV outbreaks over five centuries.",
        },
        {
          date: "Nov 13",
          text: "Seminar-course session on HIV/AIDS in Africa from a global health view, with a debate on a documentary.",
        },
      ],
      whatIDid:
        "The history lecture changed how I think about where diseases come from. Each outbreak spread along routes of trade, slavery and colonial exploitation, and scientists only find pathogens where they choose to sample, so origin stories carry bias.",
      whatStuck:
        "I can now ask whose populations are missing from my own data. Adherence, funding and drug supply matter as much as the biology, which links straight to our team's review on access to mental health care.",
    },
    {
      slug: "fall-third",
      title: "Third featured item",
      kind: "To be added",
      setup: "Details to be added.",
      whatIDid: "Details to be added.",
      whatStuck: "Details to be added.",
    },
  ],
};

export const mmsSeminars = [
  {
    title: "Interdisciplinary Skill Development",
    description:
      "A weekly, ungraded seminar series running all summer on the personal and professional skills interdisciplinary research actually requires.",
  },
];

export type SeminarWeek = {
  week: number;
  date: string;
  topic: string;
  presenter: string;
  featured: boolean;
  holiday?: boolean;
};

export type FeaturedSeminar = {
  slug: string;
  title: string;
  date: string;
  presenter: string;
  setup: string;
  whatIDid: string;
  whatStuck: string;
  documents?: { src: string; label: string }[];
  images?: { src: string; alt: string }[];
  stepper?: { steps: string[]; closing: string };
  tools?: {
    name: string;
    description: string;
    database: string;
    href: string;
    logo: string;
  }[];
  toolsNote?: string;
  consensusMeter?: { label: string; yes: number; mixed: number; no: number };
  flipCards?: { front: string; back: string }[];
  skillBadges?: { name: string; logo: string }[];
};

export type LightningSeminar = {
  title: string;
  presenter: string;
  date: string;
  blurb: string;
};

export const seminarSeries = {
  intro:
    'A weekly, ungraded seminar series running all summer: 12 Friday mornings on the personal and professional skills interdisciplinary research actually requires, from digital-tool literacy and tackling "wicked problems" to critical AI use, scientific writing, and difficult conversations.',
  timeline: [
    {
      week: 1,
      date: "June 5",
      topic: "Critical Reflection",
      presenter: "",
      featured: false,
    },
    {
      week: 2,
      date: "June 12",
      topic: "Microsoft Suites / Digital Literacy",
      presenter: "",
      featured: true,
    },
    { week: 3, date: "June 19", topic: "Strengths", presenter: "", featured: false },
    {
      week: 4,
      date: "June 26",
      topic: "Wicked Problems",
      presenter: "Dr. Ali R. Khan",
      featured: true,
    },
    {
      week: 5,
      date: "July 3",
      topic: "Holiday closure, no session",
      presenter: "",
      featured: false,
      holiday: true,
    },
    {
      week: 6,
      date: "July 10",
      topic: "Citations & Synthesis",
      presenter: "",
      featured: false,
    },
    {
      week: 7,
      date: "July 17",
      topic: "Literature Reviews",
      presenter: "",
      featured: false,
    },
    { week: 8, date: "July 24", topic: "ePortfolios", presenter: "", featured: false },
    {
      week: 9,
      date: "July 31",
      topic: "AI Tools for Literature Searching",
      presenter: "Jason Dyck",
      featured: true,
    },
    {
      week: 10,
      date: "August 7",
      topic: "Difficult Conversations / Connecting with Patients",
      presenter: "Dr. Sean Caine",
      featured: true,
    },
    {
      week: 11,
      date: "August 14",
      topic: "Own Your Future",
      presenter: "",
      featured: false,
    },
    {
      week: 12,
      date: "August 21",
      topic: "End-of-Term Meeting Preparation",
      presenter: "",
      featured: false,
    },
  ] as SeminarWeek[],
  featured: [
    {
      slug: "digital-literacy",
      title: "Digital Literacy Bootcamp",
      date: "June 12",
      presenter: "",
      setup:
        "The MSc Digital Literacy Onboarding checklist: a self-directed practice module covering the Microsoft 365 tools the program runs on, built to get everyone genuinely comfortable with the apps we'd already be using every day.",
      whatIDid:
        "Worked through hands-on practice across each app rather than just reading about them: better inbox organization and message management in Outlook, collaborative editing and review tools in Word, and building more polished, presentation-ready material in PowerPoint, from formatting to embedded media.",
      whatStuck:
        "Small tool fluency compounds. Knowing these apps well saves real time across a full research program, and it's the kind of thing nobody formally teaches unless a session like this one forces you to actually practice it.",
      skillBadges: [
        { name: "Outlook", logo: "/images/mms-seminars/outlook-logo.svg" },
        { name: "Word", logo: "/images/mms-seminars/word-logo.svg" },
        { name: "PowerPoint", logo: "/images/mms-seminars/powerpoint-logo.svg" },
        { name: "Teams", logo: "/images/mms-seminars/teams-logo.svg" },
      ],
    },
    {
      slug: "wicked-problems",
      title: "Wicked Problems",
      date: "June 26",
      presenter: "Dr. Ali R. Khan",
      setup:
        "A guest lecture from Dr. Ali R. Khan (Canada Research Chair in Computational Neuroimaging, Robarts Research Institute) on why the clean, controlled logic of the scientific method breaks down once you're dealing with real-world problems, and what to do once a problem crosses the line from \"messy\" into genuinely wicked: unstructured, cross-cutting, and relentless, per Rittel and Webber's foundational 1973 argument that most social problems are too complex for any single discipline to solve alone.",
      whatIDid:
        'Worked through a live 7-step group exercise on an assigned real-world problem, then stepped back to ask whether the problem even qualified as "wicked" in the first place.',
      whatStuck:
        "The session closed by naming four different problem-solving mindsets: engineering (solve your way forward), business (optimize your way forward), research (analyze your way forward), and design (build your way forward), then made the case that wicked problems need all four, not just the analytical one graduate training defaults to. That's a genuinely useful lens for interdisciplinary work, and set up later sessions on design thinking.",
      stepper: {
        steps: [
          "List the sub-issues inside the problem.",
          "Map the relationships between those sub-issues.",
          "Identify every stakeholder and their agenda.",
          "Brainstorm potential solutions.",
          "Name which disciplines each solution would actually require.",
          "Pick one solution and trace its ripple effects across the other issues.",
          "Build an evaluation plan for the chosen solution.",
        ],
        closing:
          'Then we stepped back and asked whether the problem even qualified as "wicked" in the first place.',
      },
    },
    {
      slug: "ai-tools",
      title: "AI Tools for Literature Searching",
      date: "July 31",
      presenter: "Jason Dyck, Western Libraries",
      setup:
        "A hands-on session with Western Libraries' Jason Dyck on using AI-powered search tools responsibly in academic literature searching: what they're good at, where they quietly fail, and how to stay skeptical of them.",
      whatIDid:
        'Tried two AI academic search tools live, Consensus and Elicit, then worked through the limitations: a 2025 BBC study found major AI chatbots gave answers with significant issues to roughly half of 100 test questions; a widely shared example had Google\'s AI summary telling users that geologists recommend eating a small rock daily, sourced unnoticed by the model from a satirical article; and a broader discussion of how bias enters AI search results not because the tools are "biased" on their own, but because the training data reflects existing inequities in whose research gets published, cited, and digitized in the first place.',
      whatStuck:
        "These tools are genuinely useful for getting oriented in unfamiliar literature fast, but they're still search tools, not authorities. Every AI-assisted search still needs the same skepticism and citation-checking discipline as a manual one. That connects directly to the same territory I dug into in Academic Integrity and Professionalism's AI Misconduct assignment: the risk isn't that these tools are useless, it's that their outputs look authoritative enough to skip the verification step.",
      tools: [
        {
          name: "Consensus",
          description: "AI research engine over 200M+ peer-reviewed papers. Free tier available.",
          database: "Semantic Scholar & OpenAlex",
          href: "https://consensus.app",
          logo: "/images/mms-seminars/consensus-logo.svg",
        },
        {
          name: "Elicit",
          description:
            "AI research assistant that builds a structured literature matrix. Exports to PDF, free tier with limited features.",
          database: "Semantic Scholar & OpenAlex",
          href: "https://elicit.com",
          logo: "/images/mms-seminars/elicit-logo.png",
        },
      ],
      toolsNote:
        'For contrast, general-purpose chatbots like ChatGPT were the running counterexample all session: not built for scholarly search, prone to fabricated ("hallucinated") citations.',
      consensusMeter: {
        label: "Illustrative example, not real search results",
        yes: 62,
        mixed: 23,
        no: 15,
      },
    },
    {
      slug: "connecting-with-patients",
      title: "Connecting With Patients",
      date: "August 7",
      presenter: "Dr. Sean Caine",
      setup:
        "A session from emergency physician Dr. Sean Caine (Woodstock Hospital; adjunct professor, Schulich Family and Community Medicine) on why physician-patient communication is so hard in practice. ED physicians spend over 80% of their time communicating, get interrupted every 6 to 8 minutes, and juggle multiple simultaneous conversations more than 10% of the time. The session looked at what the evidence actually says helps.",
      whatIDid:
        'Worked through Dr. Caine\'s synthesis of a JAMA 2020 study (Zulman et al.) built from a literature review, observed clinical encounters, interviews with non-medical experts, and a formal Delphi consensus process, identifying five concrete clinical practices that build genuine connection with patients. Discussed the "warmth and competence" framework, and covered real data points, like patients citing "feeling cared for" as more important than wait time, and sitting (vs. standing) at a patient\'s bedside measurably changing their perception of how much time a provider spent with them.',
      whatStuck:
        "Patient-centred care and patient satisfaction aren't the same thing, and the evidence shows the former reliably produces the latter, not the reverse. That reframing, plus the reference to Stone, Patton & Heen's Difficult Conversations, is a communication lens I want to carry into clinical and research conversations alike, not just patient-facing ones.",
      flipCards: [
        {
          front: "Can I trust you?",
          back: "A competence question: is this clinician skilled and honest enough to rely on?",
        },
        {
          front: "Are you committed to excellence?",
          back: "Also a competence question: is this clinician prepared, careful, and going to follow through?",
        },
        {
          front: "Do you care about me?",
          back: "A warmth question: does this clinician see me as a person, not just a case?",
        },
      ],
    },
  ] as FeaturedSeminar[],
  lightningRound: [
    {
      title: "Critical Reflection",
      presenter: "",
      date: "June 5",
      blurb:
        "Opening session on how to reflect honestly on your own growth over the program, setting up the self-assessment thread that runs through the whole series.",
    },
    {
      title: "Strengths",
      presenter: "",
      date: "June 19",
      blurb:
        "A strengths-based self-assessment session to identify personal working strengths ahead of team-based coursework like the Science Policy course's policy simulation.",
    },
    {
      title: "Citations & Synthesis",
      presenter: "",
      date: "July 10",
      blurb:
        "A Western Libraries session on what makes a citation actually useful, not just proof a source exists, but a synthesis of what it contributes, drawn together into your own argument rather than just listed.",
    },
    {
      title: "Literature Reviews",
      presenter: "",
      date: "July 17",
      blurb:
        "Structuring and writing an academic literature review, feeding directly into work like the Science Policy course's SGBA+ environmental scan.",
    },
    {
      title: "ePortfolios",
      presenter: "",
      date: "July 24",
      blurb:
        "How to build a professional ePortfolio/dossier, the very page you're looking at right now.",
    },
    {
      title: "Own Your Future",
      presenter: "",
      date: "August 14",
      blurb: "Career planning and next-step strategy for life after the MMS program.",
    },
  ] as LightningSeminar[],
  reflection: [
    "If the graded courses taught me specific frameworks, this seminar series was where I picked up the operating skills underneath all of them, the kind of thing that doesn't show up on a transcript but shows up every week in practice. Working through the Digital Literacy checklist on my own turned out to be one of the more useful hours of the summer, in a boring-but-true way: half of graduate work is just knowing your tools well enough that they get out of your way.",
    "The Wicked Problems and AI Tools sessions ended up talking to each other more than I expected. Both were really about the same question: how do you stay honest about the limits of a tool or a method, whether that's the scientific method hitting a genuinely messy real-world problem, or an AI search tool confidently returning a plausible-looking but wrong answer. Dr. Caine's session closed the loop by pointing the same instinct back at people: connection with a patient is built the same way trust in a source is, by checking your assumptions rather than taking the confident version at face value.",
    'Heading into rotations and the capstone, I want to carry that same instinct forward, treating every tool, source, and conversation with the same "can I actually trust this, and did I check" bar these seminars kept putting in front of me.',
  ],
};

export const labBootcamp = {
  title: "Lab Bootcamp",
  dates: "Weekly, early in the program",
  overview:
    "A nine-week, hands-on lab bootcamp early in the program. We ran two full experiments start to finish on lab-grown cells, one testing whether vitamin C changes how much collagen a cell makes, and one testing the best way to measure protein levels accurately.",
  researchQuestions: [
    {
      label: "Experiment 1",
      body: "Does vitamin C change how much collagen a cell produces?",
    },
    {
      label: "Experiment 2",
      body: "What's the more accurate way to measure protein levels: comparing to one common reference protein, or to the total protein in the sample?",
    },
  ],
  headerImages: [
    { src: "/images/mms-lab/team-group.jpg", alt: "Asghar Khan with his lab bench group" },
    {
      src: "/images/mms-lab/lab-bench-partners.jpg",
      alt: "Asghar Khan with his lab bench partners",
    },
    { src: "/images/mms-lab/pipetting-1.jpg", alt: "Asghar Khan pipetting at the lab bench" },
  ],
  weeks: [
    {
      week: "Week 1",
      title: "Lab Safety & Equipment Basics",
      body: "Learned lab safety and waste handling, and practiced using a micropipette (the tool for measuring out tiny, precise amounts of liquid). Also got first reps loading gel plates and building a simple measurement curve to see how accurately we could pipette.",
      images: [
        {
          src: "/images/mms-lab/pipetting-2.jpg",
          alt: "Asghar Khan practicing with a micropipette",
        },
        {
          src: "/images/mms-lab/pipetting-3.jpg",
          alt: "Asghar Khan practicing with a micropipette",
        },
      ],
    },
    {
      week: "Weeks 2–4",
      title: "Growing Cells and Extracting Genetic Material",
      body: "Practiced growing and handling living cells in a sterile environment, then extracted their genetic material (RNA) from vitamin-C-derivative-treated and untreated samples and converted it into a stable, workable form (cDNA). Ran tests to find the ideal conditions for accurately measuring our genes of interest before using them in a real experiment.",
    },
    {
      week: "Weeks 5–6",
      title: "Fine-Tuning and Running the Real Experiment",
      body: "Fine-tuned our measurement methods to make sure they were accurate, then ran the actual experiment to see whether vitamin C changed collagen production in treated cells compared to untreated ones.",
    },
    {
      week: "Week 7",
      title: "Extracting and Measuring Protein",
      body: "Broke open cells to extract their protein, then measured how much protein was in each sample using a colour-based test compared against a known standard.",
    },
    {
      week: "Week 8",
      title: "Separating Proteins by Size",
      body: "Loaded equal amounts of protein into a gel to separate them by size, then transferred them onto a membrane.",
      images: [
        { src: "/images/mms-lab/sds-page-1.jpg", alt: "SDS-PAGE gel electrophoresis setup" },
        { src: "/images/mms-lab/sds-page-2.jpg", alt: "SDS-PAGE gel electrophoresis equipment" },
        { src: "/images/mms-lab/transfer-station.jpg", alt: "Protein transfer station setup" },
      ],
    },
    {
      week: "Week 9",
      title: "Detecting the Protein of Interest",
      body: "Used antibodies to detect and measure our specific protein of interest, then compared the two measurement approaches from Week 8.",
      images: [
        {
          src: "/images/mms-lab/antibody-rocking-tray.jpg",
          alt: "Rocking tray used for antibody incubation during Week 9's protein detection protocol",
        },
      ],
    },
  ],
  reflection:
    "I did labs throughout undergrad, but honestly, I often felt like I was just going through the motions. I would follow the protocol, do the calculations, and try to get the right answer for a participation mark without always understanding the bigger picture. The classes were large, it was difficult to hear the TA, and there was rarely enough time to ask questions. This teaching lab felt completely different. The smaller groups gave me the chance to actually ask questions and understand why we were doing each experiment. Working with state-of-the-art equipment also made the science feel much more real, instead of something I had only learned about in lectures. I found myself genuinely enjoying the experiments because I understood what I was doing and why it mattered. I came out of the experience with a much better understanding of research in a lab setting and a greater appreciation for hands-on science.",
};

export type JournalClubSession = {
  title: string;
  task: string;
  actions: string;
  results: string;
  links?: { label: string; href: string }[];
};

export const journalClub = {
  title: "Journal Club",
  description:
    "A weekly, student-run journal club where our small group met for two hours to work through one research article in depth. Each week rotated a facilitator to lead discussion, a note-taker to record it, and one or two other members contributing questions, with roles rotating so everyone got a turn leading.",
  selectedWork: [
    {
      title:
        'Facilitating: "Product Differentiation by Analysis of DNA Melting Curves during the Polymerase Chain Reaction" (Ririe et al., 1997)',
      task: "Co-facilitate a two-hour discussion of a methods paper on using DNA melting curve analysis to distinguish specific PCR products, a technique still used in molecular biology labs decades later.",
      actions:
        "Walked the group through the paper's methods and results: how dye concentration and temperature shift the melting curve, and how curve shape can tell specific PCR products apart from primer oligomers. Prepared discussion questions on the paper's strengths and limitations to keep the conversation moving.",
      results:
        "Feedback described the discussion as thorough and well organized. I can now take a dense methods paper and lead a group through it clearly, a skill that carries over to any setting where I need to understand complex research and discuss what it actually means.",
      links: [
        {
          label: "Ririe et al., 1997, Analytical Biochemistry",
          href: "https://pubmed.ncbi.nlm.nih.gov/9056205/",
        },
      ],
    },
    {
      title:
        'Facilitating: "Human Adipose Tissue Protein Analyses Using Capillary Western Blot Technology" (Lu, Alfred & Jensen, 2017)',
      task: "Solo-facilitate discussion of a paper comparing a newer automated capillary western blot method (Wes) against traditional western blotting for measuring proteins in human adipose tissue.",
      actions:
        "Walked the group through the paper's three protein measurements using its own figures rather than reciting findings as bullet points. Asked questions that pushed past summary: whether strong correlation between the two methods was actually enough to call them interchangeable, and which method the group would choose themselves.",
      results:
        "Feedback highlighted the figure-based walkthrough and the questions that pushed past the paper's own content. I can now push a research discussion beyond summary, toward what the findings actually imply and whether the evidence holds up.",
      links: [
        {
          label: "Lu, Alfred & Jensen, 2017, Nutrition & Diabetes",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5916899/",
        },
      ],
    },
  ] as JournalClubSession[],
  alsoInThisActivity:
    "Beyond the two sessions above, journal club ran most weeks across the summer with the same core group working through a new molecular biology methods paper each time. On weeks I was not facilitating, I contributed as a discussion participant, asked questions, and helped the group work through the methods, results, strengths, and limitations of each paper.",
  reflection: [
    "Facilitating journal club was honestly a little intimidating at first because I was not sure how I was going to lead a discussion for over an hour and still keep everyone engaged. The first time, I co-facilitated with an exchange medical student, which made it easier to ease into the role and share the responsibility of keeping the discussion moving. By the second session, I felt confident enough to facilitate the full discussion on my own. What surprised me was how much there actually was to talk about once I knew the paper well. When I felt confident in the material, I did not have to worry as much about what I was going to say next because I could respond to questions, explain the figures, connect different parts of the study, and let the discussion develop naturally.",
    "The feedback from both sessions also helped me see what I could improve. After the first, I realized how helpful it is to have the figure on screen while discussing it. The second time, the feedback focused more on delivery, including projecting my voice, making more eye contact, and spending enough time explaining the methods before moving into the results. Overall, I found that being well prepared made me much more confident and made it easier to actually lead a conversation rather than just present a paper.",
    "I also found it interesting to read papers from different time periods and see how scientific writing and reporting have changed. Some of the older papers felt much more formal and were harder to follow if you were not already familiar with the topic. There were also times where I felt that certain claims went a little further than what the results actually showed. At the same time, some of the methods introduced in these papers are still used today. Seeing that made me appreciate how important those innovations were when they were introduced, while also showing me how the way we evaluate and communicate research has continued to develop.",
  ],
};

export const placeholderNote = "Content for this section is in progress and will be added shortly.";
