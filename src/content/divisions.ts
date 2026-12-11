/**
 * Divisions and services. Copy is from Section 8 of the brief (British English,
 * subject to founder review). Do not rewrite without the founder's agreement.
 */

export type DivisionKey = "operations" | "training" | "seaplane";

export type Service = {
  slug: string;
  name: string;
  /** Card / one-line description */
  short: string;
  /** Phase 1: true = own page; false = section on the hub */
  hasPage: boolean;
  overview?: string;
  problems?: string[];
  scope?: string[];
  deliverables?: string[];
  note?: string;
  /** Related services as "division-slug/service-slug" or hub slug */
  related?: string[];
  seo?: { title: string; description: string };
};

export type Division = {
  key: DivisionKey;
  slug: string;
  name: string;
  shortName: string;
  code: string; // document-control code used in the design
  summary: string;
  intro: string[];
  audiences: string[];
  notice: string;
  noticeTitle: string;
  services: Service[];
  seo: { title: string; description: string };
  secondaryNotice?: string;
};

export const ENGAGEMENT_STEPS = [
  {
    key: "enquiry",
    title: "Enquiry",
    long: "Enquiry and initial discussion",
    text: "Tell us about your operation and what you need.",
  },
  {
    key: "scoping",
    title: "Scoping",
    long: "Scoping and proposal",
    text: "We agree objectives, scope, deliverables, timeline and fees.",
  },
  {
    key: "delivery",
    title: "Delivery",
    long: "Development and review",
    text: "We develop and review the work with your team.",
  },
  {
    key: "support",
    title: "Support",
    long: "Delivery and post-delivery support",
    text: "We support revisions and your engagement with the authority.",
  },
] as const;

const operations: Division = {
  key: "operations",
  slug: "aviation-operations-compliance",
  name: "Aviation Operations & Regulatory Compliance",
  shortName: "Operations & Compliance",
  code: "D1",
  summary:
    "Operational manuals, safety documentation and compliance support, prepared to support your regulatory submissions.",
  intro: [
    "Aviation operations depend on clear, current and compliant documentation. We help operators develop, revise and control the manuals, programmes and procedures that describe how they operate, from complete Flight Operations Manuals to SMS, emergency response and security documentation.",
    "Each document is tailored to the client's aircraft, operation and applicable regulations, and structured to support review by the relevant authority.",
  ],
  audiences: [
    "Airlines and charter operators",
    "Small and medium-sized operators",
    "Helicopter operators",
    "Aerodrome operators",
    "Approved Training Organisations",
    "Ground handling organisations",
  ],
  noticeTitle: "Important notice",
  notice:
    "We prepare and support; we do not approve. Acceptance and approval of any manual or programme remain the decision of the relevant civil aviation authority.",
  seo: {
    title: "Aviation Regulatory Compliance Consultancy | AeroOps",
    description:
      "Operations manuals, SMS, emergency response, security programmes and gap assessments prepared to support your regulatory submissions with your authority.",
  },
  // Order follows the business plan's Year 1 focus (brief 2.5).
  services: [
    {
      slug: "compliance-gap-assessments",
      name: "Compliance Gap Assessments",
      short:
        "Review of your documentation and processes against applicable requirements, with a prioritised plan to close the gaps.",
      hasPage: true,
      overview:
        "We review your existing documentation and processes against applicable requirements and identify gaps, with a prioritised plan to close them.",
      problems: [
        "Preparing for certification, renewal or an authority audit",
        "Uncertainty about whether manuals reflect current requirements",
        "Responding to audit findings",
      ],
      scope: [
        "Agreed requirement baseline",
        "Document review",
        "Interviews with key post holders where required",
        "Gap identification and prioritisation",
      ],
      deliverables: ["Gap assessment report", "Compliance matrix", "Prioritised corrective action plan"],
      note: "A gap assessment identifies gaps against an agreed baseline. It does not certify compliance.",
      related: [
        "aviation-operations-compliance/sms-manuals",
        "aviation-operations-compliance/flight-operations-manuals",
        "seaplane-water-aerodrome/operational-readiness",
      ],
      seo: {
        title: "Aviation Compliance Gap Assessments | AeroOps",
        description:
          "Independent review of your manuals and processes against applicable requirements, with a prioritised action plan to close the gaps before an audit.",
      },
    },
    {
      slug: "sms-manuals",
      name: "SMS Manuals",
      short:
        "Safety Management System manuals aligned with the ICAO SMS framework and reflecting how you actually manage safety.",
      hasPage: true,
      overview:
        "We develop Safety Management System manuals aligned with the ICAO SMS framework and your State's requirements, reflecting how your organisation actually manages safety.",
      problems: [
        "SMS requirements for initial certification",
        "Generic SMS manuals that do not match the organisation",
        "Weak hazard identification and risk processes",
        "Audit findings against the SMS",
      ],
      scope: [
        "Safety policy and objectives",
        "Safety risk management",
        "Safety assurance",
        "Safety promotion",
        "Accountabilities and safety committees",
        "Hazard reporting and investigation processes",
        "Safety performance indicators",
      ],
      deliverables: [
        "SMS manual",
        "Hazard register and risk assessment templates",
        "Safety reporting forms",
        "SPI framework",
        "Implementation plan where required",
      ],
      related: [
        "aviation-operations-compliance/emergency-response-manuals",
        "aviation-operations-compliance/compliance-gap-assessments",
        "seaplane-water-aerodrome/seaplane-risk-assessments",
      ],
      seo: {
        title: "Aviation SMS Manual Development and Consultancy | AeroOps",
        description:
          "Safety Management System manuals and tools aligned with the ICAO SMS framework and tailored to how your organisation actually manages safety.",
      },
    },
    {
      slug: "emergency-response-manuals",
      name: "Emergency Response Manuals",
      short:
        "Emergency Response Manuals and plans with clear actions, responsibilities and communications.",
      hasPage: true,
      overview:
        "We develop Emergency Response Manuals and plans that set out clear actions, responsibilities and communications for accidents, incidents and other emergencies.",
      problems: [
        "No documented emergency response plan",
        "Plans not coordinated with aerodromes and agencies",
        "Unclear roles during the first hours of an event",
        "Plans never exercised",
      ],
      scope: [
        "Emergency organisation and roles",
        "Notification and activation",
        "Checklists for key roles",
        "Family assistance and media considerations",
        "Coordination with external agencies",
        "Exercise and review arrangements",
      ],
      deliverables: [
        "Emergency Response Manual",
        "Role-based action checklists",
        "Contact and notification templates",
        "Exercise scenario outline",
      ],
      related: [
        "aviation-operations-compliance/sms-manuals",
        "aviation-operations-compliance/aerodrome-operations-manuals",
        "seaplane-water-aerodrome#emergency-response-planning",
      ],
      seo: {
        title: "Aviation Emergency Response Manual Development | AeroOps",
        description:
          "Clear, practical Emergency Response Manuals, role-based checklists and notification templates for aviation operators and aerodromes of every size.",
      },
    },
    {
      slug: "sops-and-checklists",
      name: "SOPs and Operational Checklists",
      short: "Clear, usable standard operating procedures and checklists for flight, ground and support operations.",
      hasPage: false,
      overview:
        "We develop clear, usable standard operating procedures and checklists for flight, ground and support operations.",
      problems: ["Inconsistent practices", "Procedures not written down"],
      scope: ["Process mapping", "Drafting", "Format design", "Review with users"],
      deliverables: ["SOPs", "Checklists", "Quick reference cards"],
    },
    {
      slug: "flight-operations-manuals",
      name: "Flight Operations Manuals",
      short:
        "Complete Operations Manuals and individual parts, structured to the conventional Part A to D format.",
      hasPage: true,
      overview:
        "We develop complete Operations Manuals and individual parts, structured to the conventional Part A to D format and tailored to your aircraft, operation and applicable regulations.",
      problems: [
        "New operators needing a complete manual for certification",
        "Existing manuals that are outdated, inconsistent or hard to use",
        "Regulatory changes not yet reflected",
        "New aircraft types, routes or operations being added",
      ],
      scope: [
        "Part A (General): organisation, responsibilities, operational control, flight time limitations, operating procedures",
        "Part B (Aircraft operating matters, type-related)",
        "Part C (Route, role and aerodrome information)",
        "Part D (Training)",
        "Structure and numbering",
        "Cross-referencing to applicable requirements",
        "Integration with existing SMS and emergency documentation",
      ],
      deliverables: [
        "Draft and final manual in editable format",
        "Compliance cross-reference matrix",
        "List of effective pages and revision record",
        "Summary of open items requiring client or authority input",
      ],
      related: [
        "aviation-operations-compliance/sms-manuals",
        "aviation-operations-compliance/compliance-gap-assessments",
        "aviation-operations-compliance/emergency-response-manuals",
      ],
      seo: {
        title: "Flight Operations Manual Development (Parts A to D) | AeroOps",
        description:
          "Tailored Operations Manual development and revision, Parts A to D, structured to support your authority's review. Enquire today about your operation.",
      },
    },
    {
      slug: "aerodrome-operations-manuals",
      name: "Aerodrome Operations Manuals",
      short:
        "Aerodrome Manuals that describe the aerodrome, its facilities, operating procedures and safety management.",
      hasPage: true,
      overview:
        "We develop and revise Aerodrome Manuals that describe the aerodrome, its facilities, operating procedures and safety management.",
      problems: [
        "New or upgraded aerodromes requiring a manual",
        "Outdated particulars or procedures",
        "Findings from oversight inspections",
      ],
      scope: [
        "Aerodrome particulars",
        "Operating procedures (for example, movement area management, wildlife hazard management, rescue and firefighting arrangements, works safety)",
        "Aerodrome SMS interface",
        "Administration and document control",
      ],
      deliverables: ["Aerodrome Manual", "Procedure annexes", "Compliance cross-reference matrix", "Revision record"],
      related: [
        "seaplane-water-aerodrome/water-aerodrome-manuals",
        "aviation-operations-compliance/emergency-response-manuals",
        "aviation-operations-compliance/sms-manuals",
      ],
      seo: {
        title: "Aerodrome Operations Manual Development | AeroOps",
        description:
          "Development and revision of Aerodrome Manuals and procedures for land and water aerodromes, structured to support oversight by your authority.",
      },
    },
    {
      slug: "regulatory-submission-support",
      name: "Regulatory Submission Support",
      short: "Organise, cross-reference and prepare documentation for submission to your authority.",
      hasPage: false,
      overview:
        "We help you organise, cross-reference and prepare documentation for submission to your authority and respond to its comments.",
      problems: ["Complex submissions", "Responding to findings and queries"],
      scope: ["Submission packs", "Compliance statements", "Response tracking", "Revisions"],
      deliverables: ["Organised submission package", "Response log"],
      note: "The authority alone decides acceptance or approval.",
    },
    {
      slug: "document-control",
      name: "Document Control and Revision Management",
      short: "Document control systems so that manuals stay current, consistent and traceable.",
      hasPage: false,
      overview:
        "We set up and support document control systems so that manuals stay current, consistent and traceable.",
      problems: ["Uncontrolled copies", "Lost revision history"],
      scope: ["Document numbering", "Revision procedures", "Distribution control", "Records"],
      deliverables: ["Document control procedure", "Master document list", "Revision templates"],
    },
    {
      slug: "ato-management-manuals",
      name: "ATO Management Manuals",
      short: "Management and training manuals for training organisations seeking or maintaining approval.",
      hasPage: false,
      overview:
        "We develop management and training manuals for training organisations seeking or maintaining approval.",
      problems: ["New ATO applications", "Manuals not matching current courses or structure"],
      scope: [
        "Organisation and responsibilities",
        "Quality system",
        "Training facilities",
        "Course structure",
        "Records",
        "Instructor standards",
      ],
      deliverables: ["ATO management manual", "Training manual framework", "Compliance matrix"],
    },
    {
      slug: "vfr-route-manuals",
      name: "VFR Route Manuals",
      short: "VFR route and area information for seaplane, helicopter and light aircraft operators.",
      hasPage: false,
      overview:
        "We compile VFR route and area information for operators, especially seaplane, helicopter and light aircraft operators.",
      problems: ["Route knowledge held informally by individual pilots"],
      scope: [
        "Routes, landmarks, altitudes, hazards, alternates and reporting points, based on official aeronautical information supplied or referenced by the client",
      ],
      deliverables: ["VFR Route Manual"],
      note: "Not a substitute for current official aeronautical information.",
    },
    {
      slug: "security-programmes",
      name: "Security Programmes",
      short:
        "Aviation security programmes setting out security measures and responsibilities, for review by the appropriate authority.",
      hasPage: false,
      overview:
        "We help operators and aerodromes prepare aviation security programmes that set out their security measures and responsibilities, for review by the appropriate authority.",
      problems: ["Programme required for certification", "Outdated measures"],
      scope: [
        "Programme structure",
        "Responsibilities",
        "Access control",
        "Screening interfaces",
        "Training",
        "Quality control",
      ],
      deliverables: ["Security programme draft", "Supporting procedures"],
      note: "Security programme content is restricted material: it is handled under additional confidentiality controls and never used in website samples, templates or marketing.",
    },
  ],
};

const training: Division = {
  key: "training",
  slug: "aviation-training",
  name: "Aviation Training & Digital Learning",
  shortName: "Training & Digital Learning",
  code: "D2",
  summary: "Training programmes, materials and digital learning resources for aviation organisations and professionals.",
  intro: [
    "Effective training starts with well-designed content. We develop training programmes, manuals, ground school materials, question banks, assessments and presentations for operators, training organisations and aviation professionals, in print and digital formats.",
  ],
  audiences: [
    "Approved Training Organisations",
    "Airlines and charter operators",
    "Ground handling organisations",
    "Seaplane operators",
    "Individual aviation professionals",
  ],
  noticeTitle: "Educational resources, not approved training",
  notice:
    "Our educational resources support learning and revision. They are not approved training courses and do not by themselves lead to any licence, rating or certificate. Where approved training is required, our materials can be developed for use within an organisation's own approved programme, subject to that organisation's and the authority's processes.",
  secondaryNotice:
    "Aviation security training material is developed only as content for the client's own submission for authority evaluation and approval.",
  seo: {
    title: "Aviation Training Development and Digital Learning | AeroOps",
    description:
      "Training programmes, manuals, ground school materials, question banks and workshops developed for aviation organisations and aviation professionals.",
  },
  services: [
    ["training-programme-development", "Training Programme Development", "Structured training programmes with defined objectives, syllabi, hours and assessment methods, designed around your operation and requirements."],
    ["training-manual-development", "Training Manual Development", "Training manuals that set out policies, course structures, instructor standards and records."],
    ["ground-school-materials", "Ground School Materials", "Clear, well-illustrated ground school notes and handouts for initial and recurrent training."],
    ["technical-presentations", "Technical Presentations", "Professional PowerPoint presentations on aviation operations, safety and technical topics."],
    ["question-banks", "Question Banks", "Structured question banks with referenced answers for knowledge checks and revision."],
    ["training-assessments", "Training Assessments", "Written and practical assessment tools with marking guides."],
    ["dispatcher-training-resources", "Dispatcher Training Resources", "Educational resources on flight planning, operational control and dispatch practice."],
    ["pilot-educational-resources", "Pilot Educational Resources", "Revision and reference material for pilots, supporting their own study and their operator's training."],
    ["seaplane-operations-educational-resources", "Seaplane Operations Educational Resources", "Educational material on water operations, docking, mooring, weather and water surface considerations."],
    ["online-workshops", "Online Workshops", "Live online workshops on operational, compliance and safety topics for teams and individuals."],
    ["corporate-training-development", "Corporate Training Development", "Tailored training content for aviation organisations' internal programmes."],
  ].map(([slug, name, short]) => ({ slug, name, short, hasPage: false })),
};

const seaplane: Division = {
  key: "seaplane",
  slug: "seaplane-water-aerodrome",
  name: "Seaplane & Water Aerodrome Consultancy",
  shortName: "Seaplane & Water Aerodrome",
  code: "D3",
  summary: "Specialist operational support for seaplane operators and water aerodrome projects.",
  intro: [
    "Seaplane operations and water aerodromes combine aviation and marine environments, with their own demands for planning, procedures, emergency response, security and environmental care.",
    "We support seaplane operators, resorts, tourism bodies and water aerodrome developers in international markets, with a particular focus on India and the Maldives, from early feasibility through operational planning, documentation, risk assessment and readiness for operations.",
    "Work is prepared within the applicable national framework, such as India's Civil Aviation Requirements and seaplane guidelines or the Maldives Civil Aviation Regulations for water aerodromes and seaplane platforms.",
  ],
  audiences: [
    "Seaplane and amphibious operators",
    "Resorts and tourism bodies",
    "Water aerodrome developers",
    "Infrastructure investors",
    "Aerodrome operators",
  ],
  noticeTitle: "Certification notice",
  notice:
    "AeroOps Solutions provides operational and documentation consultancy. We do not provide engineering, environmental or hydrographic certification. Where these are required, we coordinate with appropriately qualified specialists appointed by the client.",
  seo: {
    title: "Seaplane and Water Aerodrome Consultancy | AeroOps",
    description:
      "Specialist consultancy for seaplane operators and water aerodrome projects: planning, manuals, risk assessment and readiness for India and the Maldives.",
  },
  services: [
    {
      slug: "water-aerodrome-feasibility",
      name: "Water Aerodrome Feasibility and Development Support",
      short: "Assessing whether a water aerodrome is operationally practical, and planning its development.",
      hasPage: true,
      overview:
        "We support developers, resort operators and project teams in assessing whether a water aerodrome is operationally practical, and in planning its development.",
      problems: [
        "Uncertainty about site suitability",
        "Unclear operational, regulatory and stakeholder requirements",
        "Need for a structured basis for investment decisions",
      ],
      scope: [
        "Operational considerations for the site",
        "Identification of required studies (for example hydrographic, environmental, engineering) and coordination with qualified specialists",
        "Regulatory pathway overview",
        "Stakeholder mapping",
        "Outline development plan",
      ],
      deliverables: ["Feasibility support report", "List of required specialist studies", "Outline development roadmap"],
      related: [
        "seaplane-water-aerodrome/water-aerodrome-manuals",
        "seaplane-water-aerodrome/operational-readiness",
        "seaplane-water-aerodrome#hydrographic-survey-coordination",
      ],
      seo: {
        title: "Water Aerodrome Feasibility and Development Support | AeroOps",
        description:
          "Structured support for assessing and planning water aerodrome projects, coordinated with qualified hydrographic, environmental and engineering specialists.",
      },
    },
    {
      slug: "water-aerodrome-manuals",
      name: "Water Aerodrome Manuals",
      short: "Manuals describing the water operating area, facilities, procedures and safety arrangements.",
      hasPage: true,
      overview:
        "We develop water aerodrome manuals describing the water operating area, facilities, procedures and safety arrangements.",
      problems: ["New water aerodromes needing documentation", "Adapting land aerodrome formats to water operations"],
      scope: [
        "Water aerodrome particulars",
        "Water operating area management",
        "Mooring and docking",
        "Passenger handling",
        "Emergency and rescue arrangements",
        "Safety management interface",
      ],
      deliverables: ["Water Aerodrome Manual", "Supporting procedures", "Compliance cross-reference"],
      related: [
        "aviation-operations-compliance/aerodrome-operations-manuals",
        "seaplane-water-aerodrome/water-aerodrome-feasibility",
        "seaplane-water-aerodrome#mooring-and-docking-procedures",
      ],
      seo: {
        title: "Water Aerodrome Manual Development | AeroOps",
        description:
          "Water aerodrome manuals covering operating areas, mooring and docking, passenger handling and emergency arrangements, tailored to your national framework.",
      },
    },
    {
      slug: "seaplane-risk-assessments",
      name: "Seaplane Operational Risk Assessments",
      short: "Structured risk assessments of seaplane operations, sites and procedures.",
      hasPage: true,
      overview: "We conduct structured risk assessments of seaplane operations, sites and procedures.",
      problems: ["New routes or water sites", "Changes to operations", "Safety concerns or occurrences"],
      scope: [
        "Hazard identification for water, weather, traffic, wildlife and infrastructure",
        "Risk analysis",
        "Mitigation recommendations aligned with the operator's SMS",
      ],
      deliverables: ["Risk assessment report", "Hazard log entries", "Recommended mitigations"],
      related: [
        "aviation-operations-compliance/sms-manuals",
        "seaplane-water-aerodrome/operational-readiness",
        "seaplane-water-aerodrome#water-surface-inspections",
      ],
      seo: {
        title: "Seaplane Operational Risk Assessments | AeroOps",
        description:
          "Structured risk assessments for seaplane routes, water sites and operating procedures, with mitigations aligned with your Safety Management System.",
      },
    },
    {
      slug: "operational-readiness",
      name: "Operational Readiness Assessments",
      short: "Pre-launch reviews of people, procedures, facilities and documentation.",
      hasPage: true,
      overview:
        "We review whether people, procedures, facilities and documentation are ready before a seaplane operation or water aerodrome begins or changes operations.",
      problems: ["Launch dates approaching with open items", "Uncertain readiness across teams"],
      scope: ["Readiness checklist", "Document and facility review", "Walk-through of key procedures", "Gap identification"],
      deliverables: ["Readiness assessment report", "Open-item tracker", "Recommendations"],
      related: [
        "seaplane-water-aerodrome/seaplane-risk-assessments",
        "seaplane-water-aerodrome/water-aerodrome-manuals",
        "aviation-operations-compliance/compliance-gap-assessments",
      ],
      seo: {
        title: "Seaplane Operational Readiness Assessments | AeroOps",
        description:
          "Pre-launch readiness reviews of people, procedures, facilities and documentation for new or changing seaplane operations and water aerodromes.",
      },
    },
    ["water-aerodrome-operational-planning", "Water Aerodrome Operational Planning", "Planning of operating areas, movement procedures, scheduling and interfaces with marine traffic and local stakeholders."],
    ["emergency-response-planning", "Emergency Response Planning", "Water-specific emergency planning, including rescue, evacuation and coordination with marine and emergency services."],
    ["water-aerodrome-security-documentation", "Water Aerodrome Security Documentation", "Security procedures for floating docks, passenger areas and aircraft on the water, handled under strict confidentiality."],
    ["passenger-handling-procedures", "Passenger Handling Procedures", "Safe procedures for boarding, disembarking and briefing passengers on docks and pontoons."],
    ["mooring-and-docking-procedures", "Mooring and Docking Procedures", "Procedures for approaching, docking, mooring and securing aircraft in varying conditions."],
    ["water-surface-inspections", "Water Surface Inspections", "Procedures and checklists for inspecting the water operating area for debris, obstacles and hazards before operations."],
    ["environmental-protection-planning", "Environmental Protection Planning", "Operational procedures that support environmental protection, such as fuel handling and spill response, developed alongside the client's environmental specialists."],
    ["hydrographic-survey-coordination", "Hydrographic Survey Coordination", "Defining operational survey requirements and coordinating with qualified hydrographic surveyors appointed by the client."],
  ].map((s) =>
    Array.isArray(s) ? { slug: s[0], name: s[1], short: s[2], hasPage: false } : s,
  ) as Service[],
};

export const divisions: Division[] = [operations, training, seaplane];

export const digitalDivision = {
  name: "Digital Products & Technology Solutions",
  shortName: "Digital Products",
  code: "D4",
  summary: "Practical digital tools and resources for aviation document control, training and compliance.",
  homeSummary:
    "Practical templates, trackers, checklists and tools that help aviation organisations control documents, training records and compliance tasks.",
  intro:
    "We are developing a range of digital products that make day-to-day aviation administration simpler and more reliable: document-control tools, training validity trackers, compliance templates, audit checklists and training resources. We also support organisations that need tailored digital tools for their own processes.",
  note: "Templates and tools are aids. Each organisation remains responsible for adapting them to its operation and applicable requirements.",
  categories: [
    ["Aviation Document-Control Tools", "Spreadsheet-based tools for tracking manuals, revisions and distribution.", "XLSX"],
    ["Training Validity Trackers", "Track recurrent training, checks and expiry dates for crew and staff.", "XLSX"],
    ["Compliance Templates", "Structured templates for compliance matrices and cross-references.", "DOCX · XLSX"],
    ["SMS and Risk Assessment Templates", "Hazard logs, risk matrices and assessment forms.", "XLSX · DOCX"],
    ["Audit Checklists", "Checklists for internal audits and inspection preparation.", "PDF · DOCX"],
    ["Dispatch Planning Resources", "Reference and planning aids for operational control and dispatch.", "PDF · XLSX"],
    ["Aviation Training Workbooks", "Structured workbooks for self-study and classroom use.", "PDF"],
    ["PowerPoint Presentation Packages", "Ready-to-adapt presentations on operational and safety topics.", "PPTX"],
  ] as const,
};

/** Homepage card summaries (brief 8.1) */
export const homeDivisionSummaries: Record<DivisionKey | "digital", string> = {
  operations:
    "Operations manuals, SMS and emergency response documentation, aerodrome manuals, security programmes and gap assessments, prepared to support regulatory submissions.",
  training:
    "Training programmes, manuals, ground school materials, question banks and workshops for operators, training organisations and aviation professionals.",
  seaplane:
    "Specialist support for seaplane operations and water aerodrome development, from feasibility and planning to manuals, risk assessments and operational readiness.",
  digital: digitalDivision.homeSummary,
};

export function getDivision(slug: string) {
  return divisions.find((d) => d.slug === slug);
}

export function getService(divisionSlug: string, serviceSlug: string) {
  const division = getDivision(divisionSlug);
  const service = division?.services.find((s) => s.slug === serviceSlug);
  return division && service ? { division, service } : undefined;
}

/** Resolve "division/service" or "division#section" to a link + label. */
export function resolveRef(ref: string) {
  const [path, hash] = ref.split("#");
  const [dSlug, sSlug] = path.split("/");
  const division = getDivision(dSlug);
  if (!division) return undefined;
  if (sSlug) {
    const service = division.services.find((s) => s.slug === sSlug);
    if (!service) return undefined;
    return { href: `/services/${division.slug}/${service.slug}/`, label: service.name, division };
  }
  if (hash) {
    const service = division.services.find((s) => s.slug === hash);
    return { href: `/services/${division.slug}/#${hash}`, label: service?.name ?? division.name, division };
  }
  return { href: `/services/${division.slug}/`, label: division.name, division };
}

/** Enquiry form "Required service" options (brief 17.1) */
export const ENQUIRY_SERVICES = [
  { value: "operations", label: "Aviation Operations & Regulatory Compliance" },
  { value: "training", label: "Aviation Training & Digital Learning" },
  { value: "seaplane", label: "Seaplane & Water Aerodrome Consultancy" },
  { value: "digital", label: "Digital Products" },
  { value: "general", label: "General enquiry" },
] as const;

export type EnquiryServiceValue = (typeof ENQUIRY_SERVICES)[number]["value"];

/** Map a ?service= URL parameter (division key or service slug) to a form option + topic. */
export function resolveServiceParam(param: string | null): { value: EnquiryServiceValue; topic?: string } | null {
  if (!param) return null;
  const direct = ENQUIRY_SERVICES.find((o) => o.value === param);
  if (direct) return { value: direct.value };
  for (const d of divisions) {
    const s = d.services.find((x) => x.slug === param);
    if (s) return { value: d.key, topic: s.name };
  }
  return null;
}
