import { PrismaClient } from "@prisma/client";
import { RegulatoryItem } from "@regecheck/shared";

const prisma = new PrismaClient();

const items: RegulatoryItem[] = [
  {
    id: "ri-welding-01",
    title: "Hot work permit and ventilation",
    jurisdiction: "France",
    domain: "construction",
    activityTags: ["welding"],
    riskTags: ["fire", "chemical"],
    obligations: [
      {
        id: "ob-1",
        title: "Issue hot-work permit",
        description: "Permit with fire watch, isolation and gas detection steps.",
        frequency: "Per task",
        triggers: ["welding", "cutting"],
        responsibleRole: "Site Manager",
      },
      {
        id: "ob-2",
        title: "Provide ventilation",
        description: "Local exhaust ventilation or fume extraction operational.",
        frequency: "Continuous during task",
        triggers: ["indoor"],
        responsibleRole: "HSE Manager",
      },
    ],
    recommendations: [
      {
        id: "rec-1",
        description: "Thermal camera post-work inspection",
        controls: ["Fire watch 60 minutes", "Thermal scan at end of shift"],
        checklist: ["Extinguishers ready", "Spark screens in place"],
      },
    ],
    evidence: [
      {
        id: "ev-1",
        title: "Hot work permit template",
        description: "Checklist of isolation, ventilation, fire watch.",
        templateUrl: "https://travail-emploi.gouv.fr/",
      },
    ],
    sourceUrl: "https://travail-emploi.gouv.fr/",
    sourceAuthority: "Ministère du Travail (FR)",
    lastCheckedAt: new Date().toISOString(),
    summary: "Hot work requires permits, ventilation, and fire watch controls.",
    applicabilityRules: { activity: ["welding"], siteContext: ["indoor"] },
  },
  {
    id: "ri-lifting-01",
    title: "LOLER-equivalent lifting plan (FR)",
    jurisdiction: "France",
    domain: "construction",
    activityTags: ["lifting"],
    riskTags: ["mechanical"],
    obligations: [
      {
        id: "ob-3",
        title: "Lifting plan and signaler",
        description: "Appoint trained signaler, produce lifting plan and tag lines.",
        frequency: "Per lift category",
        triggers: [">500kg", "public area"],
        responsibleRole: "Site Manager",
      },
    ],
    recommendations: [
      {
        id: "rec-2",
        description: "Daily crane checks",
        controls: ["Check limit switches", "Check wind threshold"],
        checklist: ["Operator license", "Inspection log signed"],
      },
    ],
    evidence: [
      {
        id: "ev-2",
        title: "Lifting plan template",
        description: "Sketch, load chart, exclusion zone definition.",
        templateUrl: "https://www.ecologie.gouv.fr/",
      },
    ],
    sourceUrl: "https://www.ecologie.gouv.fr/",
    sourceAuthority: "MTES (FR)",
    lastCheckedAt: new Date().toISOString(),
    summary: "Safe lifting requires plan, competent operator and inspections.",
    applicabilityRules: { activity: ["lifting"], risk: ["mechanical"] },
  },
  {
    id: "ri-confined-01",
    title: "Confined space entry program",
    jurisdiction: "France",
    domain: "manufacturing",
    activityTags: ["confined_spaces"],
    riskTags: ["chemical", "fire"],
    obligations: [
      {
        id: "ob-4",
        title: "Atmospheric testing",
        description: "Measure O2, flammable gases, toxics before and during entry.",
        frequency: "Before entry and continuous",
        triggers: ["confined_spaces"],
        responsibleRole: "HSE Manager",
      },
      {
        id: "ob-5",
        title: "Rescue plan",
        description: "Dedicated rescue means, tripod or retrieval system.",
        frequency: "Per entry",
        triggers: ["confined_spaces"],
        responsibleRole: "Site Manager",
      },
    ],
    recommendations: [
      {
        id: "rec-3",
        description: "Gas detector bump-test",
        controls: ["Bump-test before shift", "Calibration monthly"],
        checklist: ["Rescue team briefed"],
      },
    ],
    evidence: [
      {
        id: "ev-3",
        title: "Permit to work template",
        description: "Entry permit with attendant signature.",
      },
    ],
    sourceUrl: "https://travail-emploi.gouv.fr/",
    sourceAuthority: "Ministère du Travail (FR)",
    lastCheckedAt: new Date().toISOString(),
    summary: "Confined space entry requires testing, attendant, rescue means.",
    applicabilityRules: { activity: ["confined_spaces"] },
  },
  {
    id: "ri-chemical-01",
    title: "Chemical inventory and SDS access",
    jurisdiction: "France",
    domain: "chemical",
    activityTags: ["chemical_storage"],
    riskTags: ["chemical"],
    obligations: [
      {
        id: "ob-6",
        title: "Maintain SDS access",
        description: "Keep safety data sheets available and updated.",
        frequency: "Continuous",
        triggers: ["hazardous_substances"],
        responsibleRole: "HSE Manager",
      },
    ],
    recommendations: [
      {
        id: "rec-4",
        description: "Quarterly chemical inventory audit",
        controls: ["Check labeling", "Check storage segregation"],
        checklist: ["Corrosives separated", "Spill kits available"],
      },
    ],
    evidence: [
      {
        id: "ev-4",
        title: "Chemical register",
        description: "Inventory with SDS dates and hazard classes.",
      },
    ],
    sourceUrl: "https://www.inrs.fr/",
    sourceAuthority: "INRS",
    lastCheckedAt: new Date().toISOString(),
    summary: "Chemical storage requires inventory, SDS, and segregation.",
    applicabilityRules: { risk: ["chemical"], siteContext: ["hazardous_substances"] },
  },
  {
    id: "ri-noise-01",
    title: "Noise exposure assessment",
    jurisdiction: "France",
    domain: "manufacturing",
    activityTags: ["noise"],
    riskTags: ["noise_vibration"],
    obligations: [
      {
        id: "ob-7",
        title: "Conduct noise measurements",
        description: "Assess worker exposure vs action values.",
        frequency: "Every 3 years or process change",
        triggers: [">80dB"],
        responsibleRole: "HSE Manager",
      },
    ],
    recommendations: [
      {
        id: "rec-5",
        description: "Hearing conservation",
        controls: ["Audiometry program", "PPE fit testing"],
        checklist: ["Zones signposted", "PPE stocked"],
      },
    ],
    evidence: [
      {
        id: "ev-5",
        title: "Noise survey report",
        description: "Measurements, maps, action plan.",
      },
    ],
    sourceUrl: "https://www.inrs.fr/",
    sourceAuthority: "INRS",
    lastCheckedAt: new Date().toISOString(),
    summary: "Assess noise exposure and implement controls at action levels.",
    applicabilityRules: { activity: ["noise"], risk: ["noise_vibration"] },
  },
  {
    id: "ri-height-01",
    title: "Work at height prevention",
    jurisdiction: "France",
    domain: "construction",
    activityTags: ["working_at_height"],
    riskTags: ["mechanical"],
    obligations: [
      {
        id: "ob-8",
        title: "Edge protection",
        description: "Install guardrails or fall restraint >2m height.",
        frequency: "Before task",
        triggers: [">2m"],
        responsibleRole: "Site Manager",
      },
      {
        id: "ob-9",
        title: "Harness inspection",
        description: "Check harness and lanyard before each use.",
        frequency: "Before use",
        triggers: ["PPE use"],
        responsibleRole: "Worker",
      },
    ],
    recommendations: [
      {
        id: "rec-6",
        description: "Rescue plan for falls",
        controls: ["Anchor points rated", "Rescue kit nearby"],
        checklist: ["Training verified"],
      },
    ],
    evidence: [
      {
        id: "ev-6",
        title: "Scaffold handover",
        description: "Certificate from competent person.",
      },
    ],
    sourceUrl: "https://travail-emploi.gouv.fr/",
    sourceAuthority: "Ministère du Travail (FR)",
    lastCheckedAt: new Date().toISOString(),
    summary: "Prioritize collective protection and verified PPE for height work.",
    applicabilityRules: { activity: ["working_at_height"], risk: ["mechanical"] },
  },
  {
    id: "ri-waste-01",
    title: "Hazardous waste tracking",
    jurisdiction: "France",
    domain: "logistics",
    activityTags: ["waste_handling"],
    riskTags: ["environment"],
    obligations: [
      {
        id: "ob-10",
        title: "Use BSD (waste tracking form)",
        description: "Maintain track and trace for hazardous waste shipments.",
        frequency: "Each shipment",
        triggers: ["hazardous_waste"],
        responsibleRole: "Environmental Manager",
      },
    ],
    recommendations: [
      {
        id: "rec-7",
        description: "Quarterly waste review",
        controls: ["Check consignment notes", "Check transporter license"],
        checklist: ["Storage < 3 months", "Labels legible"],
      },
    ],
    evidence: [
      {
        id: "ev-7",
        title: "Waste register",
        description: "Inbound/outbound waste, EWC codes.",
      },
    ],
    sourceUrl: "https://www.ecologie.gouv.fr/",
    sourceAuthority: "MTES (FR)",
    lastCheckedAt: new Date().toISOString(),
    summary: "Track hazardous waste movements and retain records.",
    applicabilityRules: { activity: ["waste_handling"], risk: ["environment"] },
  },
  {
    id: "ri-ergonomic-01",
    title: "Manual handling risk assessment",
    jurisdiction: "France",
    domain: "logistics",
    activityTags: ["lifting"],
    riskTags: ["ergonomic"],
    obligations: [
      {
        id: "ob-11",
        title: "Assess repetitive tasks",
        description: "Evaluate postures, load weights, and frequency.",
        frequency: "Annual or change",
        triggers: ["repetitive"],
        responsibleRole: "HSE Manager",
      },
    ],
    recommendations: [
      {
        id: "rec-8",
        description: "Use mechanical aids",
        controls: ["Trolleys", "Lift tables"],
        checklist: ["Job rotation schedule"],
      },
    ],
    evidence: [
      {
        id: "ev-8",
        title: "TMS assessment report",
        description: "Document risk factors and actions.",
      },
    ],
    sourceUrl: "https://www.inrs.fr/",
    sourceAuthority: "INRS",
    lastCheckedAt: new Date().toISOString(),
    summary: "Prevent musculoskeletal disorders with ergonomic assessment.",
    applicabilityRules: { risk: ["ergonomic"] },
  },
  {
    id: "ri-fire-01",
    title: "Fire safety register",
    jurisdiction: "France",
    domain: "offices",
    activityTags: ["welding", "working_at_height"],
    riskTags: ["fire"],
    obligations: [
      {
        id: "ob-12",
        title: "Maintain fire register",
        description: "Record drills, inspections, extinguishers, and training.",
        frequency: "Continuous",
        triggers: ["public_access"],
        responsibleRole: "Employer",
      },
    ],
    recommendations: [
      {
        id: "rec-9",
        description: "Semi-annual drills",
        controls: ["Alarm test", "Evacuation timing"],
        checklist: ["Wardens trained"],
      },
    ],
    evidence: [
      {
        id: "ev-9",
        title: "Fire drill log",
        description: "Date, scenario, lessons learned.",
      },
    ],
    sourceUrl: "https://www.interieur.gouv.fr/",
    sourceAuthority: "Ministère de l’Intérieur",
    lastCheckedAt: new Date().toISOString(),
    summary: "Keep fire safety documentation and conduct drills.",
    applicabilityRules: { siteContext: ["public_access"] },
  },
  {
    id: "ri-electric-01",
    title: "Electrical lockout/tagout",
    jurisdiction: "France",
    domain: "manufacturing",
    activityTags: ["maintenance"],
    riskTags: ["electrical", "mechanical"],
    obligations: [
      {
        id: "ob-13",
        title: "Lockout procedure",
        description: "Isolate, lock, verify absence of voltage.",
        frequency: "Per intervention",
        triggers: ["maintenance"],
        responsibleRole: "Worker",
      },
    ],
    recommendations: [
      {
        id: "rec-10",
        description: "Annual LOTO audit",
        controls: ["Panel labeling", "Padlock issuance"],
        checklist: ["Test for zero energy"],
      },
    ],
    evidence: [
      {
        id: "ev-10",
        title: "LOTO permit",
        description: "Isolation points and verification recorded.",
      },
    ],
    sourceUrl: "https://travail-emploi.gouv.fr/",
    sourceAuthority: "Ministère du Travail (FR)",
    lastCheckedAt: new Date().toISOString(),
    summary: "Lockout/tagout before maintenance to avoid electrocution.",
    applicabilityRules: { activity: ["maintenance"] },
  },
  {
    id: "ri-air-01",
    title: "Atmospheric emissions monitoring",
    jurisdiction: "France",
    domain: "manufacturing",
    activityTags: ["combustion"],
    riskTags: ["environment"],
    obligations: [
      {
        id: "ob-14",
        title: "Annual emissions report",
        description: "Report SOx/NOx/particles for ICPE categories.",
        frequency: "Annual",
        triggers: ["ICPE"],
        responsibleRole: "Environmental Manager",
      },
    ],
    recommendations: [
      {
        id: "rec-11",
        description: "Stack test scheduling",
        controls: ["Plan accredited lab", "Calibrate CEMS"],
        checklist: ["Keep certificates"],
      },
    ],
    evidence: [
      {
        id: "ev-11",
        title: "Emissions register",
        description: "Results vs limits and deviations.",
      },
    ],
    sourceUrl: "https://www.ecologie.gouv.fr/",
    sourceAuthority: "MTES (FR)",
    lastCheckedAt: new Date().toISOString(),
    summary: "Monitor and report emissions for regulated installations.",
    applicabilityRules: { risk: ["environment"] },
  },
  {
    id: "ri-ergonomics-02",
    title: "Display screen equipment",
    jurisdiction: "France",
    domain: "offices",
    activityTags: ["office"],
    riskTags: ["ergonomic"],
    obligations: [
      {
        id: "ob-15",
        title: "Workstation assessment",
        description: "Assess ergonomics for screen workers.",
        frequency: "Onboarding and change",
        triggers: ["screen_work"],
        responsibleRole: "Employer",
      },
    ],
    recommendations: [
      {
        id: "rec-12",
        description: "Micro-break policy",
        controls: ["5 minutes every hour"],
        checklist: ["Provide adjustable chairs"],
      },
    ],
    evidence: [
      {
        id: "ev-12",
        title: "DSE checklist",
        description: "Record of self-assessment.",
      },
    ],
    sourceUrl: "https://www.inrs.fr/",
    sourceAuthority: "INRS",
    lastCheckedAt: new Date().toISOString(),
    summary: "Screen workers need ergonomic assessments and breaks.",
    applicabilityRules: { domain: ["offices"] },
  },
];

async function main() {
  for (const item of items) {
    await prisma.regulatoryItem.upsert({
      where: { id: item.id },
      update: {
        title: item.title,
        jurisdiction: item.jurisdiction,
        domain: item.domain,
        activityTags: item.activityTags,
        riskTags: item.riskTags,
        sourceUrl: item.sourceUrl,
        sourceAuthority: item.sourceAuthority,
        lastCheckedAt: new Date(item.lastCheckedAt),
        summary: item.summary,
        applicabilityRules: item.applicabilityRules,
      },
      create: {
        id: item.id,
        title: item.title,
        jurisdiction: item.jurisdiction,
        domain: item.domain,
        activityTags: item.activityTags,
        riskTags: item.riskTags,
        sourceUrl: item.sourceUrl,
        sourceAuthority: item.sourceAuthority,
        lastCheckedAt: new Date(item.lastCheckedAt),
        summary: item.summary,
        applicabilityRules: item.applicabilityRules,
        obligations: { create: item.obligations },
        recommendations: { create: item.recommendations },
        evidence: { create: item.evidence },
      },
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

