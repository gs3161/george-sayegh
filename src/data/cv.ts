export const profile = {
  name: 'George Sayegh',
  role: 'Cloud Engineer',
  tagline: 'Cloud Consultant / System Administrator',
  location: 'Stockholm / Solna, Sweden',
  email: 'gs3161@gmail.com',
  github: 'https://github.com/gs3161',
  linkedin: 'https://www.linkedin.com/in/george-sayegh',
  summary:
    'Driven IT consultant focused on cloud, automation and traditional infrastructure. Certified Azure AI Engineer Associate, working across Bicep, JSON, PowerShell, Power Apps and Power Automate — as comfortable with physical and virtual infrastructure as with serverless Azure.',
  summary2:
    'Experienced in service delivery, governance and supplier management. Responsible, self-motivated and stress-resistant, with a track record of earning a high level of trust from clients.',
};

export interface Role {
  title: string;
  company: string;
  period: string;
  current?: boolean;
  points: string[];
  tags: string[];
}

export const experience: Role[] = [
  {
    title: 'Cloud Engineer',
    company: 'Iver Sverige AB',
    period: 'Sep 2026 — Present',
    current: true,
    points: [
      'Implementing and maintaining Azure infrastructure across compute, networking, storage and identity.',
      'Automation and infrastructure as code with Bicep and PowerShell.',
      'Governance and security with Azure Policy, RBAC and Microsoft Entra ID.',
      'Monitoring and observability with Azure Monitor and Log Analytics.',
      'Hybrid cloud operations and cost optimisation.',
    ],
    tags: ['Azure', 'Bicep', 'PowerShell', 'Azure Policy', 'Entra ID', 'Azure Monitor'],
  },
  {
    title: 'Career break — parental leave',
    company: 'Full-time parenting',
    period: 'Dec 2024 — Sep 2026',
    points: ['Full-time parental leave.'],
    tags: [],
  },
  {
    title: 'Cloud Consultant',
    company: 'Nordcloud (IBM)',
    period: '2022 — 2024',
    points: [
      'Designed Azure solutions with infrastructure as code and automation: Bicep / ARM templates, serverless Azure Functions, Event Grid and Table Storage, and KQL monitoring dashboards.',
      'Built Power Apps tooling that automated resource deployment, cutting deployment time from four weeks to one week at most.',
    ],
    tags: ['Azure', 'Bicep', 'ARM', 'Functions', 'Event Grid', 'KQL', 'Power Apps'],
  },
  {
    title: 'Technical Account Manager',
    company: 'CGI',
    period: '2018 — 2022',
    points: [
      'Responsible for physical and virtual servers: Windows Server, Group Policy, RDS, ADFS and SQL.',
      'Led a server replacement programme across Sweden, delivered on time without disruption to operations.',
      'Customer satisfaction improved from 8.5 to 9 / 10.',
    ],
    tags: ['Windows Server', 'GPO', 'RDS', 'ADFS', 'SQL', 'Service delivery'],
  },
  {
    title: 'System Administrator',
    company: 'Crédit Agricole CIB',
    period: '2015 — 2018',
    points: [
      'Hyper-V virtualisation, office relocation and data centre setup, firewalls, and XenMobile / Citrix.',
      'Supported trading systems, including Bloomberg terminals, in a demanding financial environment.',
    ],
    tags: ['Hyper-V', 'Citrix', 'Firewalls', 'Trading systems'],
  },
  {
    title: 'IT Manager',
    company: 'Education’s Media Group',
    period: '2013 — 2014',
    points: [
      'Onsite support, AWS, supplier agreements, Wi-Fi, firewalls and Google Workspace administration.',
    ],
    tags: ['AWS', 'Google Workspace', 'Supplier management'],
  },
];

export const earlier =
  'Earlier roles at Veridata (2009–2012), Bulls Press, Atea, Bring and Mansion Security (2007–2010) — hands-on infrastructure and support work that built the foundation for everything since.';

export const projects = [
  {
    title: 'Automated Azure resource tagging',
    org: 'Nordcloud',
    description:
      'Event-driven tagging pipeline using Azure Functions, Event Grid and PowerShell, keeping resource metadata consistent across environments without manual effort.',
    tags: ['Azure Functions', 'Event Grid', 'PowerShell'],
  },
  {
    title: 'Self-service Azure deployment',
    org: 'Nordcloud',
    description:
      'Power Apps front end that let non-technical users deploy Azure resources through a guided flow — cutting deployment time from four weeks to one week at most.',
    tags: ['Power Apps', 'Power Automate', 'Azure'],
  },
  {
    title: 'Governance & monitoring',
    org: 'Nordcloud',
    description:
      'Azure governance policies paired with KQL monitoring dashboards, giving teams clear guardrails and visibility over their cloud estates.',
    tags: ['Azure Policy', 'KQL', 'Azure Monitor'],
  },
];

export const skillGroups = [
  {
    title: 'Cloud',
    skills: ['Microsoft Azure', 'Azure Policy', 'Bicep', 'ARM templates', 'Azure Functions', 'Event Grid', 'Table Storage', 'AWS EC2 / S3', 'Terraform (basic)', 'Infrastructure as Code'],
  },
  {
    title: 'Automation & scripting',
    skills: ['PowerShell', 'KQL', 'JSON', 'Power Apps', 'Power Automate'],
  },
  {
    title: 'Infrastructure',
    skills: ['Windows Server', 'Hyper-V', 'Active Directory', 'Group Policy', 'SQL Server', 'RDS', 'ADFS', 'DNS', 'DHCP', 'MDM'],
  },
  {
    title: 'DevOps & ways of working',
    skills: ['Azure DevOps', 'Git', 'CI/CD', 'Agile / Scrum'],
  },
  {
    title: 'Security & monitoring',
    skills: ['Azure Monitor', 'Firewalls', 'Certificates'],
  },
  {
    title: 'Platforms & tools',
    skills: ['Power Platform', 'ServiceNow', 'Jira', 'Google Workspace'],
  },
];

export const services = [
  {
    title: 'Cloud Consulting — Azure',
    description:
      'Designing, implementing and maintaining Azure environments that fit the organisation — landing zones, governance and day-to-day cloud operations.',
    tags: ['Azure', 'Azure Policy', 'Governance'],
  },
  {
    title: 'Automation & IaC',
    description:
      'Infrastructure as code with Bicep and ARM, PowerShell automation and serverless glue (Functions, Event Grid) that removes manual, repetitive work.',
    tags: ['Bicep', 'PowerShell', 'Azure Functions'],
  },
  {
    title: 'Infrastructure & Operations',
    description:
      '15+ years across Windows Server, Hyper-V, Active Directory and hybrid estates — service delivery, supplier management and keeping systems running.',
    tags: ['Windows Server', 'Hyper-V', 'Service delivery'],
  },
  {
    title: 'AI on Azure',
    description:
      'Certified Azure AI Engineer (AI-102) exploring practical AI services on Azure and the Power Platform to create real customer value.',
    tags: ['AI-102', 'Azure AI', 'Power Platform'],
  },
];

// Core strengths, strongest first — no invented percentages
export const strengths = [
  { label: 'Infrastructure & Windows Server', note: '15+ years, hybrid estates' },
  { label: 'Microsoft Azure', note: 'AI-102 certified' },
  { label: 'Automation — PowerShell & IaC', note: 'Bicep, ARM, Functions' },
  { label: 'Governance & security', note: 'Azure Policy, monitoring' },
  { label: 'Power Platform', note: 'Power Apps, Power Automate' },
];

export const certifications = [
  { code: 'AWS SAA', name: 'AWS Certified Solutions Architect — Associate (2026)' },
  { code: 'GCP PCA', name: 'Google Professional Cloud Architect (2026)' },
  { code: 'AI-102', name: 'Azure AI Engineer Associate' },
  { code: 'AI-900', name: 'Azure AI Fundamentals' },
  { code: 'SC-900', name: 'Security, Compliance & Identity Fundamentals' },
  { code: 'CompTIA A+', name: 'CompTIA A+ Certified' },
];

export const education = [
  { title: 'IT Systems & Networks', place: 'University of Applied Sciences, Stockholm' },
  { title: 'IT & Electrical', place: 'High School, Stockholm' },
  { title: 'People Management for Entrepreneurs', place: 'EdX' },
];

export const languages = [
  { name: 'Swedish', level: 'Fluent' },
  { name: 'English', level: 'Fluent' },
  { name: 'Arabic', level: 'Fluent' },
  { name: 'Spanish', level: 'Basic' },
];
