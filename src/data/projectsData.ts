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
    subtitle: "A Personal Full-Stack Project for Connected IT Operations",
    category: "Enterprise Systems",
    badge: "Personal Full-Stack Project",
    status: "In Development",
    period: "Ongoing Personal Project",
    role: "Creator & Full-Stack Developer",
    organization: "Independent Personal Project",
    scale: "Web Portal · Mobile Companion · Modular REST API",
    scaleNote: "Docker Compose Deployment",
    outcomesHeading: "Development Achievements",
    securityHeading: "Access Control, Data Integrity & Recovery",
    summary:
      "An independently designed and developed IT management platform connecting asset inventory, employee assignments, IP address management, software licensing, purchases, and maintenance. A React web portal and Expo mobile companion share a Django REST API and PostgreSQL data model.",
    sourcePrivate: true,
    confidentiality: "Source code is kept private. This case study presents the project's capabilities, architecture, and development achievements.",
    metrics: [
      { label: "Application Clients", value: "Web + Mobile" },
      { label: "Account Access Tiers", value: "3" },
      { label: "Device List Queries*", value: "36 → 3" },
      { label: "IP List Queries*", value: "136 → 3" },
    ],
    overview:
      "ITVault ERP is my personal software engineering project, built to bring related IT workflows into a consistent workspace. I designed the data model, API, web interface, access controls, and deployment setup, alongside a mobile companion. The application links employees, devices, locations, network allocations, suppliers, purchase records, license assignments, and maintenance history.",
    problemStatement:
      "IT records often live in separate spreadsheets and tools, making it difficult to trace who uses a device, where it belongs, which purchase supplied it, or how its network and license assignments have changed. I set out to model those relationships in one application while supporting shared equipment, scoped access, and maintainable data workflows.",
    solutionArchitecture:
      "The React and TypeScript web portal uses Material UI and Tailwind CSS, while the React Native/Expo companion connects to the same Django REST Framework backend. PostgreSQL stores linked operational records. Docker Compose defines the database, Redis, Gunicorn API, and frontend services. The API enforces account permissions and department/location scope; the web application uses lazy-loaded routes, paginated tables, and database-aggregated dashboard summaries.",
    keyFeatures: [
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
        title: "Web & Mobile Workspace",
        description:
          "Pairs a browser-based management portal with a React Native/Expo mobile companion. Dashboard summaries, searchable lists, configurable organization data, and record detail workflows share the same backend.",
      },
    ],
    technicalHighlights: [
      "Designed a relational model spanning inventory, employees, network addressing, licensing, procurement, maintenance, and suppliers.",
      "*Documented local profiling reduced device-list queries from 36 to 3 and IP-list queries from 136 to 3 for 20-row pages; these figures are development measurements, not concurrent-user capacity claims.",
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
      "Built a connected IT operations platform across frontend, backend, database, mobile, and container deployment layers.",
      "Modeled shared-device usage, assignment history, and linked procurement and maintenance records beyond a simple inventory list.",
      "Implemented granular access rules consistently across API reads, writes, exports, and configuration downloads.",
      "Improved data-loading efficiency with documented query reductions and regression coverage for scoped access, summaries, backup workflows, and record operations.",
    ],
    techStack: {
      frontend: ["React", "TypeScript", "Material UI", "Tailwind CSS", "React Native", "Expo"],
      backend: ["Python", "Django", "Django REST Framework", "Gunicorn"],
      database: ["PostgreSQL", "Redis"],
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
