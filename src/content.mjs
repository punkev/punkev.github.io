export const profile = {
  name: "Kevin Dsouza",
  headline: "Senior Application Security Engineer",
  publicationName: "Kevin Shaun Dsouza",
  location: "South Florida, USA",
  email: "kevin.dsouza.cyber@gmail.com",
  github: "https://github.com/punkev",
  linkedin: "https://www.linkedin.com/in/kevin-dsouza-1906/",
  resume: "assets/files/kevin-dsouza-resume.pdf",
  experienceYears: "5+",
  focus: ["Secure code review", "API security", "AI security"],
  summary:
    "As a Vice President at Citibank, I lead secure software delivery and vulnerability governance. I use secure code review and API penetration testing to help engineers prioritize fixes.",
};

export const aboutCopy = [
  `I’m Kevin Dsouza, a cybersecurity engineer with ${profile.experienceYears} years of experience in application security. I bring code review and hands-on testing to product security, working with engineers to fix the issues that carry the most risk.`,
  "As a Vice President at Citibank, I lead Secure SDLC adoption and vulnerability governance for business-critical applications. My work spans Java and Spring code reviews, threat modeling for APIs and authentication flows, and evaluating AI security tools against known weaknesses.",
  "Before Citi, I integrated application security checks into Jenkins release pipelines at NetBrain Technologies. I earned an M.S. in Cybersecurity at Northeastern University, where I built a vulnerability scanning framework with a capstone team and mentored students in hands-on security labs.",
];

export const careerFocus =
  "I’m interested in Senior Application Security Engineer and Senior Product Security Engineer roles where I can work with developers from design review through remediation. I also consider Offensive Security Engineer roles focused on applications.";

export const skills = [
  {
    title: "AppSec & product security",
    icon: "shield-check",
    description: "I use threat modeling, secure code review, and penetration testing to evaluate web application security and API access controls.",
    items: [
      "Threat modeling",
      "Secure code review",
      "Web penetration testing",
      "API security",
      "White-box testing",
      "Burp Suite",
      "Postman",
    ],
  },
  {
    title: "AI & LLM security",
    icon: "scan-line",
    description: "I evaluate AI code review tools against known weaknesses, checking for missed issues and false positives. In LLM security, I focus on how applications handle untrusted input.",
    items: [
      "AI code-security evaluation",
      "LLM application security",
      "Prompt injection",
      "OWASP LLM risks",
      "CWE mapping",
    ],
  },
  {
    title: "DevSecOps & secure delivery",
    icon: "workflow",
    description: "At NetBrain, I integrated static testing (SAST), dynamic testing (DAST), and software composition analysis (SCA) into Jenkins release pipelines.",
    items: [
      "Secure SDLC",
      "CI/CD security",
      "SAST",
      "DAST",
      "SCA",
      "RASP",
      "Jenkins",
      "SonarQube",
      "Qualys",
      "Snyk",
      "Mend",
    ],
  },
  {
    title: "Vulnerability management",
    icon: "git-branch",
    description: "Correlate findings with application behavior, prioritize by risk, and track remediation.",
    items: [
      "Risk-based prioritization",
      "OWASP Top 10",
      "Security automation",
      "Semgrep",
      "Checkmarx",
    ],
  },
  {
    title: "Security architecture",
    icon: "layers",
    description: "Review trust boundaries and identity controls across services, platforms, and deployment environments.",
    items: [
      "Defense-in-depth",
      "REST APIs",
      "OAuth 2.0",
      "JWT",
      "PKI",
      "Docker",
      "Kubernetes",
      "AWS / Azure",
    ],
  },
  {
    title: "Programming & automation",
    icon: "code-xml",
    description: "Read service implementations and build tooling that makes recurring security checks easier to run.",
    items: ["Java", "Spring", "Python", "Node.js", "Bash", "PowerShell"],
  },
];

export const experience = [
  {
    id: "citi",
    company: "Citibank",
    short: "Citi",
    role: "Application Security",
    level: "Vice President",
    date: "Feb 2023 - Present",
    year: "2023",
    location: "Fort Lauderdale, FL",
    type: "Professional",
    current: true,
    intro:
      "Lead application security for business-critical web applications, APIs, and backend services, with responsibility for secure delivery, vulnerability governance, and AI security evaluation.",
    positions: [
      {
        title: "Vice President, Information Tech Lead Analyst",
        date: "May 2026 - Present",
        highlights: [
          "Lead Secure SDLC adoption and vulnerability governance for business-critical systems.",
          "Lead white-box assessments of web applications and microservice APIs, including security architecture reviews of trust boundaries and identity controls.",
          "Prioritize remediation with architects, product owners, and engineers based on the technical and business impact of findings.",
          "Evaluate AI-driven code security tools against known weaknesses for detection accuracy, false positives, coverage, and the quality of their risk reasoning.",
          "Map confirmed findings to CWE, the OWASP Top 10, and API security risks to support consistent remediation decisions.",
        ],
      },
      {
        title: "Assistant Vice President, Information Tech Senior Analyst",
        date: "Feb 2023 - May 2026",
        highlights: [
          "Reviewed Java and Spring services and APIs for authorization, injection, deserialization, and business-logic weaknesses.",
          "Performed white-box penetration testing across web, mobile, and API surfaces, assessing access control, SSRF, and race conditions and documenting evidence developers could verify.",
          "Correlated SAST and DAST results with source code and runtime behavior to prioritize confirmed vulnerabilities.",
          "Led threat modeling and secure design reviews for applications, APIs, and authentication workflows.",
          "Built SAGE and custom Burp Suite tooling to make recurring security checks repeatable.",
        ],
      },
    ],
    tags: [
      "Application security",
      "Secure SDLC",
      "Vulnerability governance",
      "AI security evaluation",
      "Java / Spring",
      "White-box testing",
      "Burp Suite",
      "Threat modeling",
      "SAGE",
    ],
    projects: ["sage", "burp-tooling"],
  },
  {
    id: "netbrain",
    company: "NetBrain Technologies",
    short: "NetBrain",
    role: "Application Security Engineer Co-op",
    level: "Application Security",
    date: "Jan - Aug 2022",
    year: "2022",
    location: "Burlington, MA",
    type: "Professional",
    intro:
      "Assessed NetBrain’s enterprise software and integrated application security testing into Jenkins release pipelines.",
    areas: [
      {
        title: "Web and API assessments",
        highlights: [
          "Tested authentication, authorization, input validation, and business logic with Burp Suite and Postman in isolated environments.",
          "Validated findings, documented evidence and remediation guidance, and partnered with developers to verify fixes.",
        ],
      },
      {
        title: "Security in the release path",
        highlights: [
          "Maintained Jenkins build and test pipelines with SonarQube, Qualys, Snyk, and Mend for SAST, DAST, and SCA.",
          "Configured Qualys DAST for standalone and Jenkins runs, and validated results against application behavior.",
          "Reviewed third-party dependencies in Mend and recommended upgrades or compensating controls.",
        ],
      },
      {
        title: "Test environments",
        highlights: [
          "Provisioned Linux backends and Windows frontends with Jenkins and PowerShell for repeatable testing.",
          "Maintained VMware Horizon test environments and configured access through reverse proxies and mRemoteNG.",
        ],
      },
      {
        title: "Documentation",
        highlights: [
          "Documented findings, remediation guidance, security procedures, and onboarding in Confluence.",
        ],
      },
    ],
    tags: [
      "Burp Suite",
      "Postman",
      "Jenkins",
      "SonarQube",
      "Qualys",
      "Snyk",
      "Mend",
      "VMware Horizon",
      "PowerShell",
      "Confluence",
    ],
    project: "security-pipelines",
  },
  {
    id: "neu-research",
    company: "Northeastern University",
    short: "Northeastern",
    role: "Security Research Student",
    level: "Information Technology Services",
    date: "Sep - Dec 2022",
    year: "2022",
    location: "Boston, MA",
    type: "Research & teaching",
    note: "Unpaid volunteer capstone for Northeastern University ITS.",
    intro:
      "Built an open-source assessment framework for university-managed web environments as a volunteer capstone team member.",
    highlights: [
      "Combined open-source assessment tools and normalized results to review OWASP Top 10 application risks.",
      "Automated authorized host discovery and integrated findings with centralized logging for risk analysis and remediation tracking.",
    ],
    tags: ["Security research", "Vulnerability discovery", "Automation"],
    project: "scanner",
  },
  {
    id: "neu-ta",
    company: "Northeastern University",
    short: "Northeastern",
    role: "Graduate Teaching Assistant",
    level: "Khoury College of Computer Sciences",
    date: "Jun 2021 - Dec 2022",
    year: "2021",
    location: "Boston, MA",
    type: "Research & teaching",
    intro:
      "Supported three graduate cybersecurity courses through hands-on labs and mentorship.",
    positions: [
      {
        title: "CY 5001: Cybersecurity Technologies, Threats, and Defense",
        date: "Sep - Dec 2022",
        highlights: [
          "Assisted Professor Sakib Miazi in teaching networks, operating systems, server architectures, and scripting to a class of 60+ students.",
          "Mentored students in network security, system hardening, and threat identification, and collaborated on labs for virtualization, containers, and cloud security.",
        ],
      },
      {
        title: "CY 5150: Network Security Practices",
        date: "Sep - Dec 2021",
        highlights: [
          "Supported teaching on firewalls, VPNs, wireless security, malware, and Internet security.",
          "Guided students through secure configuration and threat analysis in controlled labs.",
        ],
      },
      {
        title: "CY 5010: Cybersecurity Principles and Practices",
        date: "Jun - Aug 2021",
        highlights: [
          "Helped teach confidentiality, integrity, and availability through foundational coursework.",
          "Guided labs in security controls, risk management, and incident response, and evaluated assignments against security practices and governance frameworks.",
        ],
      },
    ],
    tags: [
      "Mentorship",
      "Network security",
      "Risk management",
      "Hands-on labs",
    ],
  },
  {
    id: "scoutflo",
    company: "Scoutflo",
    short: "Scoutflo",
    role: "Security Intern",
    level: "Infrastructure Security",
    date: "Jun 2018 - Apr 2020",
    year: "2018",
    location: "Thane, India",
    type: "Professional",
    intro:
      "Supported cloud and on-premises infrastructure security for an early-stage company.",
    highlights: [
      "Supported Linux and Windows hardening, vulnerability scans, configuration reviews, and patch management.",
      "Helped manage user provisioning, access reviews, and least-privilege controls.",
      "Contributed to secure application setup, credential handling, log monitoring, and basic incident investigation.",
    ],
    tags: ["System hardening", "Access control", "Log monitoring"],
  },
  {
    id: "tcs",
    company: "Tata Consultancy Services",
    short: "TCS",
    role: "Web Development Intern",
    level: "Full-stack Development",
    date: "Jun - Sep 2018",
    year: "2018",
    location: "Thane, India",
    type: "Professional",
    intro:
      "Built a full-stack web application with responsibility for its user and data workflows.",
    highlights: [
      "Developed a full-stack job portal with PHP and MySQL for searching, filtering, and applying to listings.",
      "Implemented authentication, session management, and CRUD operations for job postings.",
    ],
    tags: ["PHP", "MySQL", "Authentication", "Web development"],
    project: "job-portal",
  },
];

export const education = [
  {
    degree: "M.S. in Cybersecurity",
    school: "Northeastern University",
    detail: "Khoury College of Computer Sciences",
    place: "Boston, MA",
    date: "December 2022",
  },
  {
    degree: "B.Tech. in Information Technology",
    school: "Don Bosco Institute of Technology",
    detail: "Mumbai University",
    place: "Mumbai, India",
    date: "October 2020",
  },
];

export const certifications = [
  {
    code: "GAIPS",
    name: "GIAC AI Platform Security",
    date: "November 2026",
    expired: false,
    url: "https://www.credly.com/badges/3f108892-73cf-44f4-a2f4-f4421c11cd26",
  },
  {
    code: "GWEB",
    name: "GIAC Certified Web Application Defender",
    date: "August 2025",
    expired: false,
    url: "https://www.credly.com/badges/cceae2ae-df07-4df8-a259-3a5f69b6572d",
  },
  {
    code: "GWAPT",
    name: "GIAC Web Application Penetration Tester",
    date: "November 2023",
    expired: false,
    url: "https://www.credly.com/badges/86eb8a72-6c40-46fa-82e5-f695f7a37981",
  },
  {
    code: "Security+",
    name: "CompTIA Security+",
    date: "October 2021",
    expired: true,
  },
  {
    code: "CEH v10",
    name: "Certified Ethical Hacker",
    date: "December 2020",
    expired: true,
  },
];

export const projects = [
  {
    id: "sage",
    name: "SAGE",
    subtitle: "Security search automation",
    category: "Security engineering",
    context: "Built at Citi",
    icon: "code-xml",
    theme: "mint",
    description:
      "SAGE groups code patterns across GitHub repositories so reviewers can follow up on a weakness found in one service.",
    problem:
      "Recurring security weaknesses are easy to miss when reviewers assess each repository in isolation.",
    approach:
      "Built a GitHub-based tool that turns known vulnerable code patterns into repeatable searches and groups matching results for review.",
    impact:
      "Reviewers can triage related findings together and investigate recurring weaknesses earlier in the Secure SDLC.",
    tags: ["GitHub", "Code review", "Security automation"],
    availability: "Professional project with internal source code.",
  },
  {
    id: "scanner",
    name: "Open-source security scanner",
    subtitle: "Vulnerability discovery framework",
    category: "Security engineering",
    context: "Northeastern capstone",
    icon: "scan-line",
    theme: "blue",
    image: "scanner-report.png",
    report: "capstone-open-source-security-scanner.pdf",
    reportLabel: "Capstone presentation",
    reportTitle: "Open-Source Security Scanner",
    reportAuthors: ["Kevin Dsouza", "Rohan Tergaonkar", "Hemal Maniar", "Tejas Kulkarni"],
    description:
      "Our Northeastern capstone team combined web, server, and TLS findings into one report for university security reviewers.",
    problem:
      "Independent open-source tools report web, server, and TLS findings in different formats, which complicates review.",
    approach:
      "Built a framework with the Northeastern University ITS volunteer capstone team. Jenkins orchestrates scoped Docker jobs for OWASP ZAP, Nikto, and testssl.sh. Python normalizes their JSON and XML output.",
    impact:
      "Unified reports and centralized logging support risk analysis and remediation tracking across university-managed web environments.",
    tags: ["Python", "Jenkins", "OWASP ZAP", "Docker", "Nikto", "testssl.sh"],
  },
  {
    id: "security-pipelines",
    name: "Security in the pipeline",
    subtitle: "Continuous security validation",
    category: "Security engineering",
    context: "Built at NetBrain",
    icon: "workflow",
    theme: "blue",
    description:
      "I integrated SAST, DAST, and SCA into Jenkins so engineers could review findings alongside each release.",
    problem:
      "Security checks and test environments need to be repeatable across application builds.",
    approach:
      "Integrated SAST, DAST, and SCA into Jenkins and provisioned Windows and Linux test environments with Jenkins and PowerShell.",
    impact:
      "Engineers can review evidence alongside the release, prioritize findings, and retest fixes in a consistent environment.",
    tags: ["Jenkins", "SonarQube", "Qualys", "Snyk", "Mend", "PowerShell"],
    availability: "Professional project with internal source code.",
  },
  {
    id: "burp-tooling",
    name: "Burp Suite custom tooling",
    subtitle: "Assessment workflow automation",
    category: "Security engineering",
    context: "Built at Citi",
    icon: "scan-line",
    theme: "mint",
    description:
      "Automate repeatable assessment steps so manual review can focus on application behavior.",
    problem:
      "Repeated setup for multi-step API workflows slows down hands-on authorization and business-logic review.",
    approach:
      "Built custom Burp Suite tooling and reusable assessment workflows, then correlated observed behavior with white-box code review.",
    impact:
      "Reviewers can spend more of an assessment on session handling, access control, and complex workflows.",
    tags: ["Burp Suite", "API security", "Penetration testing"],
    availability: "Professional project with internal source code.",
  },
  {
    id: "covert-channel",
    name: "TCP covert channel",
    subtitle: "Network security research",
    category: "Research",
    context: "Academic research",
    icon: "network",
    theme: "rose",
    image: "covert-report.png",
    report: "covert-network-channel-report.pdf",
    reportLabel: "TCP research report",
    reportTitle: "Covert Network Channel",
    reportAuthors: ["Hemal Maniar", "Kevin Dsouza", "Prateek Pradhan"],
    description:
      "We compared packet captures and Snort alerts to study what defenders could observe in TCP traffic.",
    problem:
      "Covert communication can blend into ordinary protocol traffic and be difficult for defenders to recognize.",
    approach:
      "Studied a TCP covert channel in an academic environment and evaluated its visibility in Wireshark captures and Snort alerts.",
    impact:
      "The report describes what packet inspection and rule-based monitoring can reveal about suspicious traffic.",
    tags: ["Python / Scapy", "TCP/IP", "Wireshark", "Snort", "RSA"],
  },
  {
    id: "wireless",
    name: "802.11 deauthentication",
    subtitle: "Wireless security research",
    category: "Research",
    context: "Academic research",
    icon: "radio",
    theme: "amber",
    image: "wireless-report.png",
    report: "deauthentication-attack-research-paper.pdf",
    reportLabel: "Wireless research paper",
    reportTitle: "Deauthentication Attack in IEEE 802.11 Networks",
    reportAuthors: [profile.publicationName, "Prasad J Padalkar", "Disha Hemant Sanil", "Kuljeet Singh Bhengura"],
    description:
      "We studied wireless availability and the role of 802.11w Protected Management Frames in protecting connections.",
    problem:
      "Unprotected 802.11 management frames can leave wireless connections vulnerable to disruption.",
    approach:
      "Examined management-frame trust and wireless availability in an ESP8266-based research setup.",
    impact:
      "The paper explains the availability risk and evaluates 802.11w Protected Management Frames as a mitigation.",
    tags: ["IEEE 802.11", "ESP8266", "C++", "Wireless security"],
  },
  {
    id: "job-portal",
    earlier: true,
    name: "Full-stack job portal",
    subtitle: "Web application development",
    category: "Development",
    context: "Built at TCS",
    icon: "layers",
    theme: "rose",
    description:
      "A PHP and MySQL application for job discovery, applications, and listing management.",
    problem:
      "The application needed to serve both job seekers and the people maintaining listings.",
    approach:
      "Built the workflows in PHP and MySQL, including authentication, session management, and CRUD operations for job postings.",
    impact:
      "The portal supported complete user journeys from discovering a listing to submitting an application.",
    tags: ["PHP", "MySQL", "Full-stack development"],
    availability: "Internship project with private source code.",
  },
];

// Editorial summary of the public capstone slides. Keep the original team credit.
export const capstone = {
  page: "scanner-research.html",
  project: projects.find(({ id }) => id === "scanner"),
  title: "One report for three security scanners",
  summary: "Our Northeastern University team used Jenkins and Python to combine OWASP ZAP, Nikto, and testssl.sh results in a single workbook.",
  sections: [
    {
      heading: "What the university needed",
      paragraphs: [
        "Northeastern University’s Information Technology Services team wanted an open-source alternative to proprietary assessment software. It needed to fit the university’s reporting process and accommodate more systems without adding per-system licensing costs.",
        "Our volunteer capstone team had a reporting problem to solve. An application issue, a web server configuration finding, and a TLS observation could all concern the same service. Each tool described its part of the picture differently.",
      ],
    },
    {
      heading: "How the reports came together",
      paragraphs: [
        "OWASP ZAP covered web application behavior, Nikto covered the web server, and testssl.sh covered TLS. Jenkins kept the results from each build together. That gave reviewers a way to trace a summary back to the original output.",
        "Python extracted the reporting fields from the JSON logs, converted the data through YAML, and produced an Excel workbook. A reviewer could share the workbook with a service owner while keeping the raw logs available for follow-up questions.",
      ],
    },
    {
      heading: "What a reviewer still has to decide",
      paragraphs: [
        "A row in a workbook is a lead. For example, a TLS configuration finding and an application finding on the same host may belong to different teams. A reviewer still needs to establish which component is responsible, whether the issue affects users, and what evidence would confirm a fix.",
        "The project delivered a configured pipeline and documentation. The presentation lists deployment beyond the sandbox, Microsoft Sentinel integration, and latency monitoring as future work. It provides no production coverage or remediation figures.",
      ],
    },
  ],
};

export const posts = [];
