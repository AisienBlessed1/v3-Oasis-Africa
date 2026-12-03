export interface ProgramDivision {
  id: string;
  numeral: string;
  title: string;
  shortTitle: string;
  summary: string;
  focusAreas: string[];
  locationNote: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export interface BudgetLineItem {
  category: string;
  amount: number;
  sharePercent: number;
  colorClass: string;
}

export interface Campaign {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  target: number;
  portfolioShare: string;
  description: string;
  lines: BudgetLineItem[];
  note?: string;
}

export interface SponsorshipTier {
  id: string;
  name: string;
  range: string;
  minAmount: number;
  recognition: string;
}

export interface PilotMetric {
  indicator: string;
  target: string;
  context: string;
}

export interface RoadmapStream {
  stream: string;
  years: {
    2027: boolean;
    2028: boolean;
    2029: boolean;
    2030: boolean;
  };
}

export interface GeographicPhase {
  phase: string;
  location: string;
  focus: string;
  description: string;
}

export interface GovernanceRole {
  position: string;
  detail: string;
}

export interface PartnerOrganization {
  institution: string;
  category: 'Clinical & Academic' | 'Humanitarian & Civic' | 'Public Health & Regulatory' | 'International Support';
  collaboration: string;
}

export interface SdgGoal {
  number: number;
  title: string;
  action: string;
  swatchHex: string;
}

export const CORE_VALUES: string[] = [
  'Compassion',
  'Integrity',
  'Clinical Excellence',
  'Equity',
  'Innovation',
  'Accountability',
  'Sustainability',
];

export const VISION_AND_MISSION = {
  vision:
    'To become a leading African humanitarian healthcare institution advancing equitable access to specialized wound care, limb preservation, healthcare education, and clinical innovation.',
  mission:
    'To reduce preventable amputations, improve wound healing outcomes, and strengthen African healthcare systems through accessible specialized care, professional education, humanitarian outreach, research, and sustainable institutional partnerships.',
};

export const STATEMENT_OF_NEED = {
  lead: 'Across Africa, chronic nonhealing wounds, diabetic foot ulcers, pressure injuries, and vascular ulcers frequently escalate into severe infections, permanent disability, loss of livelihood, and premature death when treatment is delayed.',
  detail:
    'Delayed diagnosis, limited specialist training, inadequate sterile wound supplies, financial barriers, and scarce rehabilitation services undermine healing outcomes. When a family breadwinner loses a limb, entire households face economic instability and dependency—making specialized wound care and limb preservation both urgent public health priorities and vital economic safeguards.',
};

export const TARGET_BENEFICIARIES = {
  patientsAndCommunities: [
    'Individuals living with diabetes and diabetic foot complications',
    'Patients with chronic nonhealing wounds and acute amputation risk',
    'Older adults and persons living with mobility disabilities',
    'Low-income families in rural and underserved communities',
  ],
  workforceAndInstitutions: [
    'Nurses, physicians, and wound care practitioners seeking specialist training',
    'Medical and nursing students across teaching institutions',
    'Community health workers conducting frontline diabetes and foot screening',
    'Partner hospitals and clinics adopting standardized limb preservation protocols',
  ],
};

export const FOUNDER_PROFILE = {
  name: 'Ambassador Patience Karsten, DNP, FNP',
  role: 'Founder & Executive Director, Oasis Africa Advanced Wound Care Initiative',
  credentials: [
    'Doctor of Nursing Practice (DNP)',
    'Dual Board-Certified Family Nurse Practitioner (FNP)',
    'Certified Hyperbaric and Wound Care Specialist',
    'Founder & CEO, Oasis Healogy Clinic, Washington State',
    'UNESCO Center for Peace Goodwill Ambassador',
    'Member, World Conference of Mayors',
  ],
  appealQuote:
    'We are not simply treating wounds. We are preserving livelihoods, protecting families, restoring independence and building stronger communities.',
  appealParagraphs: [
    'Oasis Africa invites philanthropic foundations, corporations, government institutions, healthcare professionals, international development agencies, and individual donors to join us in a transformative humanitarian mission.',
    'Beginning in Abuja and Benin City, Nigeria, our initial $150,000 campaign equips clinics with sterile wound supplies, funds free community diabetes and foot screenings, trains local clinicians, and establishes sustainable limb preservation care.',
  ],
};

export const IMPACT_AREAS = [
  {
    id: 'limb-preservation',
    title: 'Limb Preservation',
    description:
      'Preventing avoidable amputations through early detection, specialized wound care, infection management, and multidisciplinary clinical treatment.',
    targetSection: '#programs',
    divisionId: 'clinical',
  },
  {
    id: 'healthcare-education',
    title: 'Healthcare Education',
    description:
      'Building local clinical capacity through specialist workshops, clinical mentorship, evidence-based protocols, and knowledge exchange across Africa.',
    targetSection: '#programs',
    divisionId: 'education',
  },
  {
    id: 'humanitarian-outreach',
    title: 'Humanitarian Outreach',
    description:
      'Delivering community diabetes screenings, foot examinations, wound care supplies, and health education to underserved communities.',
    targetSection: '#programs',
    divisionId: 'outreach',
  },
];

export const PROGRAM_DIVISIONS: ProgramDivision[] = [
  {
    id: 'clinical',
    numeral: 'Division I',
    title: 'Nigeria Wound Care and Limb Preservation Program',
    shortTitle: 'Clinical Care & Limb Preservation',
    summary:
      'Our flagship clinical program addressing chronic nonhealing wounds, diabetic foot ulcers, pressure injuries, vascular ulcers, and preventable amputations across partner hospitals in Abuja and Benin City.',
    focusAreas: [
      'Diabetic foot management and pressure offloading protocols',
      'Chronic wound debridement and evidence-based dressing regimens',
      'Pressure injury prevention and inpatient skin integrity standards',
      'Infection management, vascular assessment, and timely surgical referrals',
    ],
    locationNote: 'Abuja & Benin City, Nigeria',
    image: '/images/diabetic_foot_exam.png',
    imageAlt: 'Clinician performing a diabetic foot examination with an older adult patient',
    imageCaption: 'Specialized diabetic foot assessment, preventive screening, and patient education.',
  },
  {
    id: 'education',
    numeral: 'Division II',
    title: 'Healthcare Education and Research',
    shortTitle: 'Education & Clinical Research',
    summary:
      'Strengthening the African clinical workforce through hands-on specialist wound care training, virtual education series, standardized outcome registries, and international academic exchange.',
    focusAreas: [
      'Hands-on clinical workshops and competency assessments',
      'Train-the-trainer modules for nurses, physicians, and community health workers',
      'Standardized wound outcome registries and locally adapted protocols',
      'International clinical mentorship and continuing medical education',
    ],
    locationNote: '12 annual education sessions & 100+ clinicians trained',
    image: '/images/wound_care_training.png',
    imageAlt: 'Wound care instructor leading a hands-on clinical training session',
    imageCaption: 'Oasis Africa Health Education Series hands-on specialist training workshop.',
  },
  {
    id: 'outreach',
    numeral: 'Division III',
    title: 'Humanitarian and Community Outreach',
    shortTitle: 'Humanitarian Outreach & Screening',
    summary:
      'Bridging healthcare access barriers for low-income families, older adults, and rural communities through mobile diabetes screening, preventive foot exams, public health education, and patient assistance.',
    focusAreas: [
      'Free and subsidized community diabetes and vascular risk screenings',
      'Rural medical missions and preventive foot examinations',
      'Patient assistance and access to sterile wound care supplies',
      'Community health literacy to encourage early clinical presentation',
    ],
    locationNote: 'Community outreach missions & mobile screenings',
    image: '/images/community_screening.png',
    imageAlt: 'Outdoor Oasis Africa community diabetes screening tent serving local residents',
    imageCaption: 'Community diabetes screening and preventive foot care outreach.',
  },
  {
    id: 'infrastructure',
    numeral: 'Division IV',
    title: 'Hospital and Healthcare Infrastructure Development',
    shortTitle: 'Hospital & Rehabilitation Center',
    summary:
      'Long-term clinical infrastructure centered on the Queen Idia–Felicia Aisien Multispecialty Hospital and Advanced Wound Care and Limb Preservation Center along Sapele Road, Benin City.',
    focusAreas: [
      'Dedicated Advanced Wound Care and Limb Preservation clinical wing',
      'Post-treatment mobility support and prosthetic rehabilitation services',
      'Multidisciplinary surgical, vascular, and endocrinology coordination',
      'Sustainable regional referral hub for Edo State and neighboring regions',
    ],
    locationNote: 'Sapele Road, Benin City, Edo State',
    image: '/images/rehabilitation_prosthetic.png',
    imageAlt: 'Clinician supporting a patient during mobility and prosthetic rehabilitation',
    imageCaption: 'Post-treatment mobility support and functional limb rehabilitation.',
  },
  {
    id: 'partnerships',
    numeral: 'Division V',
    title: 'International Partnerships and Resource Mobilization',
    shortTitle: 'Global Partnerships & Mobilization',
    summary:
      'Coordinating institutional alliances, philanthropic grants, corporate sponsorships, in-kind medical supply donations, and medical diaspora engagement across the US, Nigeria, and wider Africa.',
    focusAreas: [
      'US, Nigerian, and international philanthropic stewardship',
      'Medical equipment and sterile wound supply mobilization',
      'Medical diaspora engagement and joint humanitarian missions',
      'Transparent annual impact reporting for institutional partners',
    ],
    locationNote: 'US, Nigerian & International Collaborations',
    image: '/images/community_screening.png',
    imageAlt: 'Collaborative humanitarian healthcare outreach serving community members',
    imageCaption: 'Multidisciplinary outreach supported by global and local partners.',
  },
];

export const FIRST_YEAR_TARGETS: PilotMetric[] = [
  { indicator: 'Individuals Screened', target: '500', context: 'Community diabetes & foot risk checks' },
  { indicator: 'Patients Supported', target: '200', context: 'Specialized wound care & supplies' },
  { indicator: 'Professionals Trained', target: '100', context: 'Nurses, clinicians & health workers' },
  { indicator: 'Hospital Pilot Programs', target: '2', context: 'Abuja & Benin City clinical sites' },
  { indicator: 'Community Outreach Events', target: '6', context: 'Mobile screening & education missions' },
  { indicator: 'Virtual Education Sessions', target: '12', context: 'Monthly multidisciplinary case series' },
  { indicator: 'Institutional Partnerships', target: '5', context: 'Academic, clinical & humanitarian alliances' },
  { indicator: 'Outcome Monitoring', target: '100%', context: 'Structured patient healing tracking' },
];

export const CAMPAIGNS: Campaign[] = [
  {
    id: 'save-a-limb',
    number: 'Campaign 01',
    title: 'Save a Limb. Save a Life.',
    subtitle: 'Humanitarian Care & Nigeria Pilot Program',
    target: 150000,
    portfolioShare: '21.4%',
    description:
      'Our flagship humanitarian campaign launching specialized wound care services in Abuja and Benin City—equipping clinics with sterile supplies, delivering community screenings, training clinicians, and supporting vulnerable patients.',
    lines: [
      { category: 'Medical equipment and wound supplies', amount: 50000, sharePercent: 33.3, colorClass: 'bg-[#0B462D]' },
      { category: 'Screening and patient support', amount: 30000, sharePercent: 20.0, colorClass: 'bg-[#186F4B]' },
      { category: 'Professional training', amount: 25000, sharePercent: 16.7, colorClass: 'bg-[#C29124]' },
      { category: 'Outreach and logistics', amount: 20000, sharePercent: 13.3, colorClass: 'bg-[#E2B340]' },
      { category: 'Administration, compliance, and evaluation', amount: 15000, sharePercent: 10.0, colorClass: 'bg-[#5B6860]' },
      { category: 'Research and data collection', amount: 10000, sharePercent: 6.7, colorClass: 'bg-[#94A89B]' },
    ],
  },
  {
    id: 'educate-to-heal',
    number: 'Campaign 02',
    title: 'Educate to Heal',
    subtitle: 'Expanded Clinical Workforce Training & Accreditation',
    target: 50000,
    portfolioShare: '7.1%',
    description:
      'Dedicated investment in standardized wound care curricula, hands-on clinical workshops, anatomical simulation models, clinician scholarships, and continuing education accreditation.',
    lines: [
      { category: 'Clinical workshops', amount: 15000, sharePercent: 30.0, colorClass: 'bg-[#0B462D]' },
      { category: 'Curriculum development', amount: 10000, sharePercent: 20.0, colorClass: 'bg-[#186F4B]' },
      { category: 'Training equipment and anatomical models', amount: 10000, sharePercent: 20.0, colorClass: 'bg-[#C29124]' },
      { category: 'Clinician and nursing scholarships', amount: 10000, sharePercent: 20.0, colorClass: 'bg-[#E2B340]' },
      { category: 'Accreditation and competency evaluation', amount: 5000, sharePercent: 10.0, colorClass: 'bg-[#5B6860]' },
    ],
  },
  {
    id: 'building-hope',
    number: 'Campaign 03',
    title: 'Building Hope. Preserving Lives.',
    subtitle: 'Queen Idia–Felicia Aisien Hospital Predevelopment',
    target: 500000,
    portfolioShare: '71.4%',
    description:
      'Dedicated predevelopment fund for the Queen Idia–Felicia Aisien Multispecialty Hospital and Advanced Wound Care and Limb Preservation Center in Benin City, Edo State.',
    lines: [
      { category: 'Architectural and engineering design', amount: 150000, sharePercent: 30.0, colorClass: 'bg-[#0B462D]' },
      { category: 'Site assessment and due diligence', amount: 100000, sharePercent: 20.0, colorClass: 'bg-[#186F4B]' },
      { category: 'Feasibility study', amount: 75000, sharePercent: 15.0, colorClass: 'bg-[#C29124]' },
      { category: 'Clinical planning and consultancy', amount: 75000, sharePercent: 15.0, colorClass: 'bg-[#E2B340]' },
      { category: 'Legal and regulatory preparation', amount: 50000, sharePercent: 10.0, colorClass: 'bg-[#5B6860]' },
      { category: 'Capital campaign development', amount: 50000, sharePercent: 10.0, colorClass: 'bg-[#94A89B]' },
    ],
    note: 'Dedicated strictly to hospital predevelopment and clinical planning, separate from humanitarian care funds.',
  },
];

export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    id: 'friend',
    name: 'Friend of Oasis Africa',
    range: '$50–$499',
    minAmount: 100,
    recognition: 'Website acknowledgment (with consent) and periodic impact updates',
  },
  {
    id: 'advocate',
    name: 'Limb Preservation Advocate',
    range: '$500–$999',
    minAmount: 500,
    recognition: 'Supports community foot screenings and sterile wound dressing kits',
  },
  {
    id: 'champion',
    name: 'Community Health Champion',
    range: '$1,000–$4,999',
    minAmount: 1000,
    recognition: 'Supports regional outreach missions and impact report acknowledgment',
  },
  {
    id: 'humanitarian',
    name: 'Humanitarian Partner',
    range: '$5,000–$9,999',
    minAmount: 5000,
    recognition: 'Underwrites clinical workshop modules and patient assistance funds',
  },
  {
    id: 'transformation',
    name: 'Healthcare Transformation Partner',
    range: '$10,000–$24,999',
    minAmount: 10000,
    recognition: 'Program-level recognition, annual impact briefing, and event invitations',
  },
  {
    id: 'founding',
    name: 'Founding Partner',
    range: '$25,000–$49,999',
    minAmount: 25000,
    recognition: 'Founding partner recognition across Nigeria program publications and briefings',
  },
  {
    id: 'legacy',
    name: 'Legacy Partner',
    range: '$50,000–$99,999',
    minAmount: 50000,
    recognition: 'Dedicated sponsorship of training cohorts or hospital development milestones',
  },
  {
    id: 'presidential',
    name: 'Presidential Circle',
    range: '$100,000+',
    minAmount: 100000,
    recognition: 'Lead institutional philanthropic partnership with executive impact briefings',
  },
];

export const ROADMAP_STREAMS: RoadmapStream[] = [
  { stream: 'Nigeria clinical pilot (Abuja & Benin City)', years: { 2027: true, 2028: false, 2029: false, 2030: false } },
  { stream: 'Community screening & humanitarian outreach', years: { 2027: true, 2028: true, 2029: true, 2030: true } },
  { stream: 'Clinical education & specialist workshops', years: { 2027: true, 2028: true, 2029: true, 2030: true } },
  { stream: 'Research & patient outcome registries', years: { 2027: true, 2028: true, 2029: true, 2030: true } },
  { stream: 'National expansion across Nigerian states', years: { 2027: false, 2028: true, 2029: true, 2030: true } },
  { stream: 'Specialty hospital & center development', years: { 2027: false, 2028: true, 2029: true, 2030: true } },
  { stream: 'Pan-African partnerships & regional programs', years: { 2027: false, 2028: false, 2029: true, 2030: true } },
];

export const STRATEGIC_TIMELINE = [
  {
    year: '2027',
    phase: 'Foundation & Nigeria Launch',
    milestones: 'Launch clinical wound care pilots in Abuja and Benin City, deliver community diabetes screenings, and train the first cohort of 100 nurses and clinicians.',
  },
  {
    year: '2028',
    phase: 'Regional Expansion',
    milestones: 'Expand outreach missions and specialist workshops across Nigeria, scale virtual education, and advance clinical outcome registries.',
  },
  {
    year: '2029',
    phase: 'Clinical Infrastructure',
    milestones: 'Advance development of the Queen Idia–Felicia Aisien Multispecialty Hospital and Limb Preservation Center in Benin City alongside expanded research.',
  },
  {
    year: '2030',
    phase: 'Pan-African Growth',
    milestones: 'Replicate sustainable limb preservation programs nationwide and establish collaborative wound care partnerships across selected African countries.',
  },
];

export const GEOGRAPHIC_PHASES: GeographicPhase[] = [
  {
    phase: 'Phase I',
    location: 'Abuja, Federal Capital Territory',
    focus: 'Clinical pilot & hospital partnerships',
    description: 'Establish specialized wound care protocols, multidisciplinary clinical teams, and teaching hospital training pathways.',
  },
  {
    phase: 'Phase II',
    location: 'Benin City, Edo State',
    focus: 'Headquarters, regional care & outreach',
    description: 'Headquarters operations, regional diabetic foot screening missions, and development of the Sapele Road center.',
  },
  {
    phase: 'Phase III',
    location: 'Nigeria Nationwide',
    focus: 'National replication',
    description: 'Extend train-the-trainer workshops, standardized wound registries, and mobile outreach across Nigerian states.',
  },
  {
    phase: 'Phase IV',
    location: 'Across Africa',
    focus: 'Pan-African collaboration',
    description: 'Partner with regional hospitals, ministries of health, and training institutions across selected African nations.',
  },
];

export const SDG_GOALS: SdgGoal[] = [
  { number: 1, title: 'No Poverty', action: 'Protect family livelihoods by preventing disabling amputations', swatchHex: '#E5243B' },
  { number: 3, title: 'Good Health & Well-being', action: 'Expand access to specialized limb preservation and care', swatchHex: '#4C9F38' },
  { number: 4, title: 'Quality Education', action: 'Train local nurses, physicians, and community health workers', swatchHex: '#C5192D' },
  { number: 8, title: 'Decent Work & Growth', action: 'Preserve patient mobility, independence, and economic productivity', swatchHex: '#A21942' },
  { number: 10, title: 'Reduced Inequalities', action: 'Reach low-income, elderly, and rural underserved populations', swatchHex: '#DD1367' },
  { number: 17, title: 'Partnerships for the Goals', action: 'Build transparent US, Nigerian, and international alliances', swatchHex: '#19486A' },
];

export const SUSTAINABILITY_DRIVERS: string[] = [
  'Recurring philanthropic donors, corporate sponsors, and institutional grants',
  'In-kind medical equipment and sterile wound care supply partnerships',
  'Local workforce capacity building through train-the-trainer programs',
  'International clinical mentorship and academic knowledge exchange',
  'Independent nonprofit governance, external audits, and restricted fund stewardship',
];

export const BOARD_ROLES: GovernanceRole[] = [
  { position: 'Chairperson', detail: 'Governance and strategic oversight' },
  { position: 'Vice Chairperson', detail: 'Healthcare administration' },
  { position: 'Secretary', detail: 'Legal and corporate governance' },
  { position: 'Treasurer', detail: 'Accounting, finance, and independent auditing' },
  { position: 'Trustee — Clinical Affairs', detail: 'Medicine and specialist healthcare' },
  { position: 'Trustee — Education & Research', detail: 'Academic and research leadership' },
  { position: 'Trustee — Humanitarian Affairs', detail: 'Community development and philanthropy' },
];

export const EXECUTIVE_ROLES: GovernanceRole[] = [
  { position: 'Founder & Executive Director', detail: 'Strategic leadership and institutional development — Ambassador Patience Karsten, DNP, FNP' },
  { position: 'Country Director — Nigeria', detail: 'Local operations and program implementation' },
  { position: 'Medical Director', detail: 'Licensed clinical leadership and patient safety' },
  { position: 'Director of Nursing & Clinical Education', detail: 'Nursing workforce and specialist training' },
  { position: 'Director of Finance', detail: 'Budgets, accounting, and financial controls' },
  { position: 'Director of Partnerships & Fundraising', detail: 'Grants, sponsorships, and donor stewardship' },
  { position: 'Director of Programs', detail: 'Program implementation and outcome evaluation' },
  { position: 'Legal & Compliance Officer', detail: 'Regulatory, safeguarding, and organizational compliance' },
];

export const PROSPECTIVE_PARTNERS: PartnerOrganization[] = [
  {
    institution: 'Washington Integrated Health Network Foundation (WIHNF)',
    category: 'International Support',
    collaboration: 'US charitable fundraising, grant administration, and donor accountability',
  },
  {
    institution: 'Oasis Healogy Clinic (Washington State)',
    category: 'Clinical & Academic',
    collaboration: 'Clinical expertise, technical assistance, and specialist wound care education',
  },
  {
    institution: 'Concerned Medics Foundation (CMF)',
    category: 'Humanitarian & Civic',
    collaboration: 'Diaspora engagement, humanitarian medical missions, and community outreach',
  },
  {
    institution: 'National Hospital Abuja',
    category: 'Clinical & Academic',
    collaboration: 'Clinical training and Abuja wound care program collaboration',
  },
  {
    institution: 'University of Abuja Teaching Hospital',
    category: 'Clinical & Academic',
    collaboration: 'Clinical education and collaborative wound research',
  },
  {
    institution: 'University of Benin Teaching Hospital (UBTH)',
    category: 'Clinical & Academic',
    collaboration: 'Edo State clinical education and regional limb preservation collaboration',
  },
  {
    institution: 'University of Benin & Edo State College of Nursing Sciences',
    category: 'Clinical & Academic',
    collaboration: 'Academic research and nursing workforce development',
  },
  {
    institution: 'Nursing and Midwifery Council of Nigeria',
    category: 'Public Health & Regulatory',
    collaboration: 'Professional registration and continuing nursing education standards',
  },
  {
    institution: 'Nigerian Red Cross Society',
    category: 'Humanitarian & Civic',
    collaboration: 'Community outreach, screening mobilization, and humanitarian services',
  },
  {
    institution: 'Federal & Edo State Ministries of Health',
    category: 'Public Health & Regulatory',
    collaboration: 'Public health alignment and regional clinical program standards',
  },
  {
    institution: 'International Medical Organizations & Corporate Sponsors',
    category: 'International Support',
    collaboration: 'Equipment donations, sterile wound supplies, technical assistance, and grants',
  },
];

export const MONITORING_INDICATORS = [
  { indicator: 'Patients screened and treated', measurement: 'Standardized screening and clinical records' },
  { indicator: 'Wound healing trajectory', measurement: 'Validated, standardized wound assessments' },
  { indicator: 'Amputation prevention outcomes', measurement: 'Longitudinal clinical follow-up and hospital records' },
  { indicator: 'Healthcare professionals trained', measurement: 'Attendance logs and clinical competency assessments' },
  { indicator: 'Patient quality of life', measurement: 'Structured patient-reported outcome measures' },
  { indicator: 'Financial accountability', measurement: 'Independent audited statements and restricted fund reports' },
  { indicator: 'Community reach', measurement: 'Verified outreach mission and beneficiary records' },
];

export const PUBLIC_SAFEGUARDS = [
  { title: 'Licensed Clinical Care', detail: 'All clinical care is delivered by locally licensed healthcare professionals following evidence-based protocols.' },
  { title: 'Independent Financial Oversight', detail: 'Segregated campaign accounting, independent Board oversight, and annual external financial audits.' },
  { title: 'Restricted Campaign Stewardship', detail: 'Donor contributions to humanitarian care, education, and hospital development are tracked and reported separately.' },
  { title: 'Local Capacity & Sustainability', detail: 'Train-the-trainer education and local hospital partnerships ensure lasting, locally led clinical capability.' },
];
