import {
  Network,
  Server,
  Shield,
  Code
} from "lucide-react";

export const LINKEDIN_PROFILE_URL = "https://www.linkedin.com/in/talhamm/";

export const expertiseItems = [
  {
    title: "Network Administration",
    description: "Designing, configuring, monitoring and troubleshooting robust enterprise IT infrastructure and network security policies across 10+ branch locations, ensuring seamless connectivity and data integrity for over 500 users.",
    image: "./images/administrator.jpg"
  },
  {
    title: "Server & System Management",
    description: "Expert administration of Active Directory, Group Policies, File servers, and user access controls to maintain a secure and efficient computing environment for all organizational levels.",
    image: "./images/server.jpg"
  },
  {
    title: "User Support & Service Delivery",
    description: "Delivering reliable user support and structured service delivery—resolving incidents quickly while continuously improving workflows and response times.",
    image: "./images/Support.jpg"
  },
  {
    title: "Firewall & Security Operations",
    description: "Managing robust security perimeters using FortiGate, Palo Alto, Cisco and MikroTik firewall solutions to protect enterprise assets from evolving cyber threats and unauthorized access.",
    image: "./images/Firewall.jpg"
  },
  {
    title: "ERP & Database Support",
    description: "Maintaining multiple ERP systems and MS SQL Server databases, ensuring high availability and performance for critical business data and operational workflows.",
    image: "./images/ERP.jpg"
  },
  {
    title: "IT Procurement & Vendor Coordination",
    description: "Strategic IT procurement, vendor negotiations, and asset management for large-scale projects, optimizing resource allocation and ensuring cost-effective technology solutions.",
    image: "./images/Procurement.jpg"
  }
];

export const skillsData = [
  {
    icon: Network,
    title: "Networking",
    skills: ["Cisco, Mikrotik", "Fortinet, Palo Alto", "LAN/WAN, VLANs, VPN", "Network Audits"]
  },
  {
    icon: Server,
    title: "Servers",
    skills: ["Windows Server", "AD DS & DNS", "File Server", "NAS Storage", "SQL Server", "VMware ESXi"]
  },
  {
    icon: Shield,
    title: "Security",
    skills: ["Network Security", "Access Control", "Backup & Recovery", "Disaster Recovery"]
  },
  {
    icon: Code,
    title: "Development",
    skills: ["React, TypeScript", "Django", "Microsoft SQL, PostgreSQL, SQLite", "Docker", "Power BI"]
  }
];

export const experienceData = [
  {
    role: "Senior Officer (IT)",
    company: "T.K. Group Of Industries",
    logo: "./images/T.K_Group_Logo.png",
    url: "https://tkgroupbd.com/",
    period: "June 2021 - Present",
    description: [
      "Designed and maintained **enterprise IT infrastructure** & **network security policies** across head office and **10+ branch locations** supporting **500+ users**.",
      "Administered **Active Directory**, **Group Policies**, **File servers**, and **user access controls**.",
      "Managed network infrastructure (**Cisco**, **Mikrotik**, **Fortinet Firewall**, **Palo Alto Firewall**), **VPNs**, branch connectivity, and **network security policies**.",
      "Support and maintain multiple **ERP systems**, including user management and operational troubleshooting.",
      "Conducted **network audits**, **disaster recovery tests**, and **business continuity planning** to minimize downtime risks.",
      "Led **IT procurement** processes, including RFPs, vendor negotiations, and asset management for key projects.",
      "Maintained **data backup & recovery systems** for critical enterprise data.",
      "Provided **surveillance systems** support and **remote IT support**, resolving complex network, system, and application issues efficiently."
    ]
  },
  {
    role: "Graphics & Data Solutions Consultant",
    company: "mPair Technologies Ltd.",
    logo: "./images/mPair_Logo.png",
    url: "https://mpairtech.com/",
    period: "Jan 2020 - Dec 2022",
    description: [
      "Communicated with clients to understand requirements and delivered customized digital solutions.",
      "Designed **brand assets** including logos, banners, and **social media creatives** aligned with client brand identity.",
      "Created **social media ads** & **marketing campaigns**, enhancing online engagement.",
      "Designed **user-friendly website interfaces** focusing on usability and UX improvements.",
      "Developed **SQL queries** and dashboards using **Power BI** for data reporting and insights.",
      "Conducted **software testing** to ensure functionality and quality before deployment."
    ]
  }
];

export const educationData = [
  {
    period: "Fall 2023 - Present",
    degree: "Master of Science",
    subject: "Computer Science & Engineering",
    institution: "East Delta University",
    logo: "images/East_Delta_University_logo.png",
  },
  {
    period: "2015 - 2019",
    degree: "Bachelor of Science",
    subject: "Electronic and Telecommunication Engineering",
    institution: "International Islamic University Chittagong",
    logo: "images/International_Islamic_University_Logo.png",
  }
];
