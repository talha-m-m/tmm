export interface ProjectItem {
  id: string;
  previousId?: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: "Enterprise Systems" | "Network & Security" | "Infrastructure & Cloud" | "Data & Analytics";
  badge: string;
  status: string;
  period: string;
  role: string;
  organization: string;
  scale: string;
  summary: string;
  githubUrl?: string;
  showcase?: { repository: string; demo: string; upgrades: string[] };
  sourcePrivate?: boolean;
  isLab?: boolean;
  scaleNote?: string;
  outcomesHeading?: string;
  securityHeading?: string;
  confidentiality?: string;
  metrics: Array<{ label: string; value: string }>;
  overview: string;
  problemStatement: string;
  solutionArchitecture: string;
  topology?: { image: string; alt: string; caption: string };
  keyFeatures: Array<{ title: string; description: string; icon?: string }>;
  technicalHighlights: string[];
  securityAndReliability: string[];
  businessImpact: string[];
  techStack: {
    frontend?: string[];
    backend?: string[];
    database?: string[];
    infrastructure?: string[];
    security?: string[];
    tools?: string[];
  };
}

export const GITHUB_REPOSITORIES_URL = "https://github.com/talha-m-m?tab=repositories";

export const projectsData: ProjectItem[] = [
  {
    id: "internal-inventory-erp",
    title: "ITVault ERP — IT Asset & Inventory Management",
    shortTitle: "ITVault ERP",
    subtitle: "Managing IT assets across multiple sister concerns",
    category: "Enterprise Systems",
    badge: "Full-Stack ERP",
    status: "In Use",
    period: "In use across multiple sites",
    role: "Creator & Full-Stack Developer",
    organization: "Multiple sister concerns",
    scale: "Web portal · Android · Windows Monitor",
    scaleNote: "Shared REST API · Local monitoring history",
    outcomesHeading: "What I achieved",
    securityHeading: "Access Control, Data Integrity & Recovery",
    summary:
      "I built ITVault to manage inventory, licenses and IP addresses across our sister concerns and track each device from purchase through repair.",
    sourcePrivate: true,
    showcase: {
      repository: "https://github.com/talha-m-m/itvault-showcase",
      demo: "https://talha-m-m.github.io/itvault-showcase/",
      upgrades: [
        "Preview how category changes affect existing records before migrating their values.",
        "Queue mobile stock checks offline and resolve conflicting edits on reconnect.",
        "Turn a Windows Monitor incident into a maintenance request after operator review.",
      ],
    },
    confidentiality: "The ERP source stays private. The public demo uses fictional records and runs entirely in your browser.",
    metrics: [
      { label: "Client apps", value: "3" },
      { label: "Device forms", value: "Dynamic" },
      { label: "ERP API", value: "Shared" },
      { label: "Check history", value: "Local" },
    ],
    overview:
      "I built ITVault to manage IT operations across our sister concerns in one place. It brings together asset inventory, employee records, software licenses, purchases, maintenance history and IP assignments for both local VLANs and public addresses.\n\nWhen I open a laptop’s record, I can see which RAM modules, storage drives and battery are installed, check their current status and see how many times each component has been upgraded or replaced.\n\nI use the Android app to audit equipment at remote sites. On Windows, I use ITVault Monitor to check whether servers, network video recorders (NVRs) and IP cameras are online.",
    problemStatement:
      "During a site audit, I needed to know who had a device, what we originally purchased and what had changed since then. A laptop could keep the same asset tag through several memory upgrades and battery replacements. I needed a way to trace those changes across locations while keeping purchases, licenses and network assignments tied to the right sister concern.",
    solutionArchitecture:
      "The React web portal and Expo Android app read and update the same PostgreSQL records through Django REST Framework. Windows Monitor manually imports devices visible to the signed-in account with active IP assignments. It runs checks while open and keeps settings and history in local SQLite.",
    keyFeatures: [
      {
        title: "Dynamic device creation",
        description:
          "Administrators define field labels, types, choices and defaults per category. Selecting a category builds the form and applies its IP, credential and backup settings. Allowed component types control which parts a technician can add.",
      },
      {
        title: "Component tracking",
        description:
          "A memory module can carry its own asset tag, serial number and capacity. A technician can check those details from the Android hardware tab while standing beside the laptop.",
      },
      {
        title: "Asset Inventory & Assignment History",
        description:
          "Connects device records to employees, locations, categories, purchase details, and maintenance. Supports individual, shift-shared, department-shared, and location-shared usage, with asset status and location history.",
      },
      {
        title: "IP Address & License Management",
        description:
          "Manages IP pools, addresses, device-IP links, and assignment history alongside software products, entitlements, license keys, assignments, and renewal records.",
      },
      {
        title: "Scoped Access & Activity History",
        description:
          "Separates superuser, administrator, and user access. User action modes cover read, write, comment, and full access except deletion, with independent department and location restrictions enforced by the backend. Administrators can review a filtered activity log.",
      },
      {
        title: "Purchasing, Suppliers & Maintenance",
        description:
          "Links suppliers, representatives, purchases, purchase items, documents, and warranty events with maintenance jobs, parts, upgrades, and transfers to preserve operational context around each asset.",
      },
      {
        title: "Versioned Device Configuration Backups",
        description:
          "Stores manually uploaded device configuration versions outside public media storage. SHA-256 checks detect duplicate uploads and verify download integrity; authenticated downloads respect device scope and create activity records.",
      },
      {
        title: "Windows availability monitoring",
        description:
          "Monitor groups devices by category, tracks outages and recoveries, and exports reports. A changed endpoint pauses monitoring until review.",
      },
    ],
    technicalHighlights: [
      "Designed a relational model spanning inventory, employees, network addressing, licensing, procurement, maintenance, and suppliers.",
      "Replaced dashboard-wide record downloads with scoped SQL summaries, batched related-object loading, and indexed list queries.",
      "Implemented lazy-loaded routes, debounced search, compact table responses, and a compressed static frontend served through a Node API proxy.",
    ],
    securityAndReliability: [
      "JWT authentication and backend permission checks apply department/location scope to lists, detail requests, exports, and related-record operations.",
      "Administrative settings and data-control tools are restricted to administrators; ordinary user modes do not permit record deletion.",
      "Database backup/restore and location-specific SQL export tools support data recovery. Uploaded configuration files require a separate filesystem backup alongside PostgreSQL.",
      "Device configuration versions cannot be overwritten through the API; downloads verify checksums and use private, no-store cache headers.",
    ],
    businessImpact: [
      "I brought inventory, employee assignments, licenses, purchasing and maintenance records together across our sister concerns.",
      "I can trace each component from installation through upgrades and replacements, even when the device keeps its original asset tag.",
      "I can check equipment against its inventory record on my phone during remote site audits.",
      "I can review outages and recoveries for critical devices from the Windows app.",
    ],
    techStack: {
      frontend: ["React", "TypeScript", "Material UI", "Tailwind CSS", "React Native", "Expo", "C# / WPF"],
      backend: ["Python", "Django", "Django REST Framework", "Gunicorn"],
      database: ["PostgreSQL", "Redis", "SQLite"],
      infrastructure: ["Docker", "Docker Compose", "Node.js", "Vite"],
      security: ["JWT Authentication", "Scoped Permissions", "Activity Logs", "SHA-256 Integrity Checks"],
    },
  },
  {
    id: "auction-purchase",
    title: "Auction Purchase Management System",
    shortTitle: "Auction Purchase",
    subtitle: "Tea Auction Purchasing, Garden Accounts & Reporting",
    category: "Enterprise Systems",
    badge: "Windows Desktop Application",
    status: "Public Source",
    period: "Public Source Project",
    role: "Application Development",
    organization: "Independent Software Project",
    scale: "Windows x64 · Local SQLite · PDF, Excel & Word",
    scaleNote: "Portable Desktop Deployment",
    outcomesHeading: "Workflow Benefits",
    securityHeading: "Data Integrity & Recovery",
    summary:
      "A Windows desktop workspace for tea auction purchases, company and garden accounts, and purchasing reports. Built with C# and WPF, it combines searchable sale entry, duplicate-aware Excel imports, a Bangladesh tea garden map, and editable report templates.",
    githubUrl: "https://github.com/talha-m-m/AuctionPurchase",
    metrics: [
      { label: "Report Export Formats", value: "3" },
      { label: "Application Layers", value: "3" },
      { label: "Local Data Store", value: "SQLite" },
      { label: "Desktop Platform", value: "Win x64" },
    ],
    overview:
      "Auction Purchase brings tea purchasing records, master data, garden accounts, and reporting into one desktop application. The portable Windows package creates a fresh local database on first launch and includes built-in garden, broker, and grade lists. End users can run the self-contained executable without installing .NET.",
    problemStatement:
      "Tea auction purchasing involves lot and invoice details, brokers, grades, garden ownership, and selling accounts. Repeated spreadsheet uploads need to reconcile existing entries, while purchasing teams need consistent reports without rebuilding the same layouts for each sale.",
    solutionArchitecture:
      "The .NET 8 solution separates domain models and repository interfaces in Core, SQLite persistence and import/export services in Infrastructure, and the WPF desktop interface in UI. Dapper supports data access, with dependency injection connecting the application services. ClosedXML, QuestPDF, and Open XML provide Excel, PDF, and Word outputs. Local database, backup, and report locations are configurable in Settings.",
    keyFeatures: [
      {
        title: "Sale Entry & Excel Reconciliation",
        description:
          "Searchable master data supports sale entry and Excel uploads. Merge logic matches broker-scoped lots, skips repeated entries, fills missing values, and recalculates purchase value from quantity and price.",
      },
      {
        title: "Company, Garden & Selling Accounts",
        description:
          "Organizes companies with multiple gardens and keeps a separate selling account for each lot, alongside broker, grade, brand, shed, and blend master data.",
      },
      {
        title: "Purchasing Dashboard & Garden Map",
        description:
          "Combines purchasing information with a Bangladesh-centered tea garden map using OpenStreetMap tiles and a Natural Earth boundary outline.",
      },
      {
        title: "Editable Reports & Multi-Format Export",
        description:
          "Report designer and template pages support reusable purchasing reports, with export services for PDF, Excel, and Word documents.",
      },
      {
        title: "Portable Workspace & Preferences",
        description:
          "Provides light and dark themes, date preferences, configurable data locations, and database backup/restore in a self-contained Windows x64 package.",
      },
    ],
    technicalHighlights: [
      "Three application layers separate domain rules, persistence and document generation, and the WPF interface.",
      "Import matching uses broker, lot, invoice, and garden identifiers; missing keys are inferred only when a single candidate matches.",
      "SQLite connections enable foreign key enforcement for relational data integrity.",
      "GitHub Actions defines Windows builds, database/export regression checks, fresh portable setup checks, and ZIP packaging.",
    ],
    securityAndReliability: [
      "Backup archives include a manifest, the SQLite database, and application settings.",
      "Restore checks the application manifest and creates a safety copy of the existing database, with a recovery path on failure.",
      "Private databases, settings, backups, exports, and generated distributions are excluded from the source repository.",
      "The fresh portable package is designed to initialize reference data without including private sales history.",
    ],
    businessImpact: [
      "Keeps sale records, garden accounts, and purchasing reports in a single desktop workflow.",
      "Supports repeated spreadsheet imports while preserving populated fields and filling missing information.",
      "Reuses editable templates to produce purchasing documents in three common office formats.",
      "Simplifies distribution with a self-contained executable and built-in backup and restore tools.",
    ],
    techStack: {
      frontend: ["WPF", "XAML"],
      backend: ["C#", ".NET 8", "Dapper", "Dependency Injection"],
      database: ["SQLite", "Microsoft.Data.Sqlite"],
      infrastructure: ["Windows x64", "Self-Contained Deployment", "GitHub Actions"],
      tools: ["ClosedXML", "QuestPDF", "Open XML SDK", "OpenStreetMap", "PowerShell"],
    },
  },
  {
    id: "three-branch-enterprise-wan-lab",
    previousId: "multi-branch-network-sdwan",
    title: "Three-Branch Enterprise WAN Lab",
    shortTitle: "Cisco Enterprise WAN Lab",
    topology: {
      image: "images/three-branch-wan-topology.png",
      alt: "Cisco Packet Tracer topology showing Sylhet on the left, Chattogram in the center, and Dhaka on the right. Each campus has two edge routers and a core switch. Dhaka also has a dedicated server segment.",
      caption: "Packet Tracer topology showing the simulated ISP links, campus switching, and Dhaka’s server segment.",
    },
    subtitle: "Dhaka, Chattogram & Sylhet · GRE over IPsec · Multi-Area OSPF",
    category: "Network & Security",
    badge: "Cisco Packet Tracer Lab",
    status: "Lab Validated",
    isLab: true,
    period: "December 2026",
    role: "Network Design, Configuration & Validation",
    organization: "Personal Networking Lab",
    scale: "3 Campuses · 4 WAN Tunnels · 3 OSPF Areas",
    summary:
      "A Cisco Packet Tracer lab connecting Dhaka, Chattogram, and Sylhet through four GRE tunnels protected by IPsec, with multi-area OSPF, campus VLANs, a measured client failover drill, and a tested server access policy.",
    githubUrl: "https://github.com/talha-m-m/three-branch-enterprise-wan-lab",
    metrics: [
      { label: "Campus Sites", value: "3" },
      { label: "GRE/IPsec Tunnels", value: "4" },
      { label: "OSPF Areas", value: "3" },
      { label: "Failover Ping Timeouts", value: "3" },
    ],
    overview:
      "Designed and validated a three-campus enterprise WAN in Cisco Packet Tracer 9.0.1. The project combines routed campus networks, encrypted WAN connectivity, transport troubleshooting, client-side failover observations, and documented change and rollback procedures.",
    problemStatement:
      "Connect three segmented campus networks to Dhaka's internal servers, establish primary and backup WAN paths, and verify recovery when a primary link fails. During implementation, ISP serial links were up but had subnet assignments that did not match their physical neighbors, preventing peer reachability and tunnel convergence.",
    solutionArchitecture:
      "Dhaka connects to Chattogram over Tunnel10 and Tunnel11; Chattogram connects to Sylhet over Tunnel20 and Tunnel21. All four GRE/IPsec tunnels run in OSPF Area 0, while the campus areas are Dhaka 0, Chattogram 1, and Sylhet 2. Two simulated ISP routers provide transport outside enterprise OSPF. Each campus has a Layer 3 core, VLAN gateways, and routed uplinks to two branch routers. Dhaka hosts the internal servers in VLAN 120 (192.168.120.0/24).",
    keyFeatures: [
      {
        title: "Encrypted WAN & Multi-Area OSPF",
        description:
          "Validated FULL OSPF adjacencies and QM_IDLE IKE sessions across all four tunnels on the CTG routers. Tunnel10 also showed encrypted and decrypted IPsec packet counters.",
      },
      {
        title: "Measured Client Failover & Restoration",
        description:
          "Shut down CTG-BDR Gi0/1 while a DHCP-configured wired client pinged Dhaka Server0. Three consecutive timeouts occurred before replies resumed over the backup with the primary still down. Restoring the interface returned Tunnel10 to FULL and restored the preferred route.",
      },
      {
        title: "Campus VLANs & Server Segmentation",
        description:
          "Separated floor wired networks into VLANs 10, 20, and 30, and wireless networks into VLANs 50, 60, and 70. Layer 3 cores provide campus gateways, with a dedicated server VLAN 120 at Dhaka.",
      },
      {
        title: "Server Access Policy",
        description:
          "Applied the DHK-SERVER-EDGE extended ACL outbound on Dhaka's VLAN 120 SVI. Remote campus sources may reach Server0 over HTTP and use diagnostic ICMP to the server subnet; FTP and their remaining server-bound traffic are denied. CTG client tests confirmed HTTP loaded and FTP timed out.",
      },
      {
        title: "Transport Troubleshooting & Runbooks",
        description:
          "Compared CDP neighbors with interface addressing to correct reversed ISP serial subnet assignments. Documented the incident, validation evidence, change prechecks, rollback commands, and priorities for a production design.",
      },
    ],
    technicalHighlights: [
      "Campus address spaces use 10.1.x.x for Dhaka, 10.2.x.x for Chattogram, and 10.3.x.x for Sylhet.",
      "During the CTG primary-link drill, the server route changed from Tunnel10 to next hop 10.254.0.6 through the local backup router.",
      "The client run recorded 65 packets sent, 62 received, and 3 lost; the sampled timing is not a precise outage duration or production SLA.",
      "Post-convergence core-to-server checks returned 5/5 replies from CTG to Server0 and Sylhet to Server1.",
    ],
    securityAndReliability: [
      "IPsec uses IKEv1 with simulator-only preshared keys. A production migration would require supported platforms and a current IKEv2 policy.",
      "The server ACL is stateless and does not filter same-VLAN traffic. Diagrammed firewall appliances are outside the demonstrated traffic path.",
      "Each site has one core, and both paths on each WAN segment share an ISP router. Independent carrier paths and redundant cores remain production design priorities.",
      "Validation covers one CTG-Dhaka link failure and CTG wired-client application access. Wireless clients, Sylhet client policy behavior, and simultaneous failures remain untested.",
    ],
    businessImpact: [
      "Demonstrated client traffic recovery over a backup route while the tested primary link remained down.",
      "Confirmed the CTG client's HTTP access and FTP denial with application behavior and ACL packet counters.",
      "Resolved the ISP port-to-subnet mismatch using physical-neighbor evidence and direct transport checks.",
      "Produced repeatable validation and rollback procedures, with production improvements separated from implemented lab behavior.",
    ],
    techStack: {
      infrastructure: ["Cisco Packet Tracer 9.0.1", "Cisco IOS", "Layer 3 Switching", "Multi-Area OSPF", "GRE Tunnels", "VLANs & DHCP"],
      security: ["IPsec", "IKEv1 (Lab)", "Extended IPv4 ACLs", "Server VLAN Segmentation"],
      tools: ["Cisco CLI", "CDP", "Ping & Route Verification", "IKE/IPsec Counters", "Change & Rollback Runbooks"],
    },
  },
  
];
