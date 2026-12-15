export const profile = {
  name: 'George Sayegh',
  role: 'Cloud Engineer',
  tagline: 'Azure · Automation · Hybrid infrastructure',
  location: 'Solna, Stockholm, Sweden',
  email: 'gs3161@gmail.com',
  github: 'https://github.com/gs3161',
  linkedin: 'https://www.linkedin.com/in/george-sayegh',
  summary:
    'I am a Cloud Engineer specialising in Microsoft Azure, automation and hybrid infrastructure — Bicep, PowerShell and Power Platform on one side, physical and virtual infrastructure on the other.',
  summary2:
    'My background spans service delivery, governance and supplier management, including a Sweden-wide server replacement programme and self-service Azure deployment tooling.',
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
      'Cloud Engineer in the Public Cloud team: cloud operations and optimisation for customer environments.',
      'Automation and infrastructure as code with PowerShell, Bicep and Terraform.',
      'Microsoft 365 and Microsoft Entra ID administration and governance.',
      'Customer projects, including problem and change work.',
    ],
    tags: ['Azure', 'Bicep', 'PowerShell', 'Terraform', 'Microsoft 365', 'Entra ID'],
  },
  {
    title: 'Parental leave',
    company: '',
    period: 'Dec 2024 — Sep 2026',
    points: ['Returned to work September 2026.'],
    tags: [],
  },
  {
    title: 'Cloud Consultant',
    company: 'Nordcloud (IBM)',
    period: '2022 — 2024',
    points: [
      'Designed Azure solutions with infrastructure as code and automation: Bicep / ARM templates, serverless Azure Functions, Event Grid and Table Storage, and KQL monitoring dashboards.',
      'Built Power Apps tooling that automated resource deployment for non-technical users.',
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
      'On-site support, AWS, supplier agreements, Wi-Fi, firewalls and Google Workspace administration.',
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
    skills: ['Microsoft Azure', 'Azure Policy', 'Bicep', 'ARM templates', 'Azure Functions', 'Event Grid', 'Table Storage', 'Infrastructure as Code'],
  },
  {
    title: 'Automation & scripting',
    skills: ['PowerShell', 'KQL', 'Power Apps', 'Power Automate'],
  },
  {
    title: 'Infrastructure',
    skills: ['Windows Server', 'Hyper-V', 'Active Directory', 'Group Policy', 'SQL Server', 'RDS', 'ADFS', 'DNS', 'DHCP', 'MDM'],
  },
  {
    title: 'DevOps & ways of working',
    skills: ['Azure DevOps', 'Git', 'Agile / Scrum'],
  },
  {
    title: 'Security & monitoring',
    skills: ['Azure Monitor', 'Firewalls', 'Certificate management'],
  },
  {
    title: 'Platforms & tools',
    skills: ['Power Platform', 'ServiceNow', 'Jira', 'Google Workspace'],
  },
];

export const services = [
  {
    title: 'Azure Cloud Engineering',
    description:
      'Implementing and maintaining Azure environments — governance, identity and day-to-day cloud operations.',
    tags: ['Azure', 'Azure Policy', 'Governance'],
  },
  {
    title: 'Automation & IaC',
    description:
      'Infrastructure as code with Bicep and ARM, PowerShell automation and serverless services (Functions, Event Grid) that removes manual, repetitive work.',
    tags: ['Bicep', 'PowerShell', 'Azure Functions'],
  },
  {
    title: 'Infrastructure & Operations',
    description:
      '15+ years in IT, including Windows Server, Hyper-V, Active Directory and hybrid estates — service delivery, supplier management and keeping systems running.',
    tags: ['Windows Server', 'Hyper-V', 'Service delivery'],
  },
  {
    title: 'AI on Azure',
    description:
      'Azure AI Engineer Associate (AI-102) — practical AI services on Azure and the Power Platform.',
    tags: ['AI-102', 'Azure AI', 'Power Platform'],
  },
];


export interface Certification { code: string; name: string; issuer: string }
export const certifications: Certification[] = [
  { code: 'AI-102', name: 'Azure AI Engineer Associate', issuer: 'Microsoft' },
  { code: 'AZ-104', name: 'Azure Administrator Associate', issuer: 'Microsoft' },
  { code: 'AI-900', name: 'Azure AI Fundamentals', issuer: 'Microsoft' },
  { code: 'AZ-900', name: 'Azure Fundamentals', issuer: 'Microsoft' },
  { code: 'SC-900', name: 'Microsoft Security, Compliance, and Identity Fundamentals', issuer: 'Microsoft' },
  { code: 'DP-900', name: 'Azure Data Fundamentals', issuer: 'Microsoft' },
  { code: 'SAA', name: 'AWS Certified Solutions Architect – Associate', issuer: 'AWS' },
  { code: 'PCA', name: 'Google Professional Cloud Architect', issuer: 'Google Cloud' },
  { code: 'A+', name: 'CompTIA A+', issuer: 'CompTIA' },
  { code: 'ITIL', name: 'ITIL Foundation', issuer: 'PeopleCert' },
];

export const education = [
  { title: 'IT Systems & Networks', place: 'University of Applied Sciences, Stockholm' },
  { title: 'IT & Electrical', place: 'High School, Stockholm' },
  { title: 'People Management for Entrepreneurs', place: 'edX' },
];

export const languages = [
  { name: 'Swedish', level: 'Fluent' },
  { name: 'English', level: 'Fluent' },
  { name: 'Arabic', level: 'Fluent' },
  { name: 'Spanish', level: 'Basic' },
];
