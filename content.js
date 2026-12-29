// All CV text lives here. Edit a file's `text` and the page updates.
const FILES = [
  {
    path: 'README.md', lang: 'Markdown',
    text: `# Arnel Pezo

**Frontend Developer | Angular Expert | Clean Solution Advocate**

Experienced Frontend Developer with a strong focus on building high-performance enterprise applications using Angular. Passionate about scalable architectures, intuitive UX/UI, and delivering maintainable, well-structured code.

## Open a file

- [experience.ts](#experience.ts): work at Eurobit d.o.o. and freelance design
- [skills.json](#skills.json): languages, frameworks and tools
- [projects/erp.cs](#projects/erp.cs): Enterprise Resource Planning
- [projects/waste-management.ts](#projects/waste-management.ts): Waste Management System
- [projects/climate-change.ts](#projects/climate-change.ts): Environmental Information System
- [projects/eurobit-website.ts](#projects/eurobit-website.ts): Eurobit Website
- [projects/iwmis.ts](#projects/iwmis.ts): Integrated Waste Management Information System

## Contact

- Email: [pezo@email.com](mailto:pezo@email.com)
- Phone: [(387) 61-524-981](tel:+38761524981)
- Location: Sarajevo, 71000, Bosnia and Herzegovina
- PDF: [arnel_pezo_cv.pdf](arnel_pezo_cv.pdf)`
  },
  {
    path: 'experience.ts', lang: 'TypeScript',
    text: `import { Job } from "./types";

export const experience: Job[] = [
  {
    role: "Frontend Developer",
    company: "Eurobit d.o.o.",
    from: "Mar 2023",
    to: "Present",
    highlights: [
      "Developed enterprise-grade Angular applications, optimizing performance and ensuring scalability.",
      "Implemented state management using NgRx, reducing API calls by 64%.",
      "Led frontend architecture decisions, improving maintainability and reducing code redundancy.",
      "Collaborated with UI/UX designers using Figma to enhance user experience.",
      "Integrated REST APIs and handled complex data visualization.",
    ],
  },
  {
    role: "IT Technician/System Administrator",
    company: "Eurobit d.o.o.",
    from: "Dec 2020",
    to: "Feb 2023",
    highlights: [
      "Managed Windows systems, maintained POS printers, and provided IT support.",
      "Developed internal tools to optimize system workflows.",
    ],
  },
  {
    role: "Graphic Designer",
    company: "Freelance",
    from: "Nov 2018",
    to: "Mar 2023",
    highlights: [
      "I worked as a freelance Graphic Designer, specializing in corporate identity design, as well as UI/UX design and creating various visuals.",
    ],
  },
];`
  },
  {
    path: 'skills.json', lang: 'JSON',
    text: `{
  "languages": ["JavaScript", "TypeScript", "C#", "C++ (Basic)"],
  "frameworksAndLibraries": [
    "Angular (Advanced)",
    "RxJS",
    "NgRx",
    "React (Basic)"
  ],
  "uiAndStyling": ["HTML", "CSS", "Tailwind CSS", "Bootstrap", "SCSS"],
  "stateManagement": ["NgRx", "Akita"],
  "testingAndDebugging": ["Cypress", "Jest"],
  "apiIntegrationAndTools": ["REST", "GraphQL", "Postman", "XH", "curl"],
  "versionControl": {
    "git": ["GitHub", "GitLab", "Bitbucket"]
  },
  "spokenLanguages": ["Bosnian", "English"]
}`
  },
  {
    path: 'contact.json', lang: 'JSON',
    text: `{
  "name": "Arnel Pezo",
  "email": "pezo@email.com",
  "phone": "(387) 61-524-981",
  "city": "Sarajevo, 71000",
  "country": "Bosnia and Herzegovina"
}`
  },
  {
    path: 'projects/erp.cs', lang: 'C#',
    text: `namespace ArnelPezo.Projects;

/// Automates business processes, boosts efficiency, and ensures
/// data consistency across departments.
public class EnterpriseResourcePlanning : IProject
{
    public string Name => "Enterprise Resource Planning (ERP)";

    public string[] Highlights =>
    [
        "Developed a reliable, high-speed POS module with offline support and real-time server sync.",
        "Optimized for touch, ensuring smooth operation for non-tech users.",
        "Implemented advanced reporting for sales, inventory, and trends.",
        "Reduced training time by 30% with an intuitive design.",
    ];

    public string[] Tech =>
        ["WPF", ".NET", "MVVM", "SQLite", "REST API", "Figma"];
}`
  },
  {
    path: 'projects/waste-management.ts', lang: 'TypeScript',
    text: `import { Project } from "../types";

/** A waste tracking system for environmental agencies. */
export const wasteManagement: Project = {
  name: "Waste Management System (WMS/ISUO)",
  url: "https://www.otpadfbih.ba/",
  highlights: [
    "Developed WMS/ISUO, public module and many private modules using Angular and NgRx.",
    "Implemented interactive dashboards and complex form validations.",
    "Simplifies the process, allowing users to apply for incentives easily online.",
    "Save 3-4 kg of CO2 per application.",
    "Provides easy access to information for everyone, enhancing transparency.",
  ],
  tech: [
    "Angular",
    "NgRx",
    "RxJS",
    "Angular Material",
    "TailwindCSS",
    "SCSS",
    "GraphQL",
  ],
};`
  },
  {
    path: 'projects/climate-change.ts', lang: 'TypeScript',
    text: `import { Project } from "../types";

/** A web platform for monitoring, analyzing, and evaluating climate change data. */
export const climateChange: Project = {
  name: "Environmental Information System - Climate Change (EIS-CC)",
  url: "https://www.klimatskepromjenefbih.ba/",
  highlights: [
    "Implemented a complete UI/UX redesign of the platform.",
    "Developed new features and fixed bugs using Angular and NgRx.",
  ],
  tech: ["Angular", "NgRx", "RxJS", "Angular Material", "Bootstrap", "SCSS"],
};`
  },
  {
    path: 'projects/eurobit-website.ts', lang: 'TypeScript',
    text: `import { Project } from "../types";

/** A user-friendly platform built with Angular to showcase our services and contact info. */
export const eurobitWebsite: Project = {
  name: "Eurobit Website",
  url: "http://www.eurobit.ba",
  highlights: [
    "Developed using Angular for seamless navigation and responsive design.",
    "Implemented a clean, modern UI to showcase our services, enable easy job applications, and feature an About Us page to explore our culture and meet our team.",
  ],
  tech: ["Angular", "TailwindCSS", "SCSS", "RxJS", "Google Forms"],
};`
  },
  {
    path: 'projects/iwmis.ts', lang: 'TypeScript',
    text: `import { Project } from "../types";

/** A waste flow tracking app for the Environmental Protection and Energy Efficiency. */
export const iwmis: Project = {
  name: "Integrated Waste Management Information System (IWMIS)",
  highlights: [
    "Developed new features and fixed bugs using Angular and NgRx.",
  ],
  tech: ["Angular", "NgRx", "RxJS", "Angular Material", "Tailwind", "SCSS"],
};`
  },
];
