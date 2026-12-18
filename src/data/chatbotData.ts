export type StoreProduct = {
  id: string;
  category: string;
  name: string;
  description: string;
  price: number;
  period?: string;
  keywords: string[];
};

export type ChatCategory = {
  id: string;
  label: string;
  description: string;
  keywords: string[];
  productIds: string[];
};

export const storeProducts: StoreProduct[] = [
  { id: "domain-dns", category: "Setup", name: "Domain & DNS Setup", description: "Professional domain, DNS and basic email configuration.", price: 199, keywords: ["domain", "dns", "email setup", "setup"] },
  { id: "website-amc-basic", category: "AMC", name: "Website AMC — Basic", description: "Routine updates, backups and basic technical support.", price: 499, period: "/month", keywords: ["website amc", "maintenance", "routine updates"] },
  { id: "starter-hosting", category: "Hosting", name: "Starter Web Hosting", description: "10 GB SSD hosting with SSL, cPanel and weekly backups.", price: 149, period: "/month", keywords: ["hosting", "web hosting", "ssl", "cpanel"] },
  { id: "backup-recovery-amc", category: "AMC", name: "Backup & Recovery AMC", description: "Scheduled backups, restore assistance and monitoring.", price: 999, period: "/month", keywords: ["backup", "recovery", "restore"] },
  { id: "security-amc", category: "AMC", name: "Website Security AMC", description: "Security checks, malware monitoring and hardening support.", price: 1499, period: "/month", keywords: ["security", "malware", "website security"] },
  { id: "server-management-amc", category: "AMC", name: "Server Management AMC", description: "Server monitoring, updates and routine administration.", price: 2499, period: "/month", keywords: ["server management", "server monitoring"] },
  { id: "cloud-compute", category: "Cloud", name: "Cloud Compute Starter", description: "Entry cloud compute for small applications and websites.", price: 299, period: "/month", keywords: ["cloud", "compute", "cloud server"] },
  { id: "priority-support", category: "Support", name: "Priority Technical Support", description: "Priority support package for urgent website and server issues.", price: 4999, keywords: ["support", "technical support", "urgent issue"] },
  { id: "business-website", category: "Development", name: "Business Website", description: "Responsive business website with essential SEO setup.", price: 14999, keywords: ["business website", "website", "web development"] },
  { id: "corporate-website", category: "Development", name: "Corporate Website", description: "Multi-page corporate website with custom UI and CMS.", price: 34999, keywords: ["corporate website", "cms"] },
  { id: "ecommerce-starter", category: "Development", name: "E-commerce Starter", description: "Starter online store with product catalog and checkout-ready structure.", price: 29999, keywords: ["ecommerce", "e-commerce", "online store", "shop"] },
  { id: "react-nextjs", category: "Development", name: "React / Next.js Development", description: "Production-ready React or Next.js development package.", price: 24999, keywords: ["react", "nextjs", "next.js", "development"] },
  { id: "dedicated-server", category: "Infrastructure", name: "Dedicated Server — Entry", description: "Dedicated server plan for resource-intensive workloads.", price: 8999, period: "/month", keywords: ["dedicated server", "infrastructure"] },
  { id: "managed-infra-amc", category: "AMC", name: "Managed Infrastructure AMC", description: "Monitoring, patching, backups and infrastructure administration.", price: 9999, period: "/month", keywords: ["managed infrastructure", "infrastructure amc", "patching"] },
  { id: "premium-web-app", category: "Development", name: "Premium Web Application", description: "Custom web application package up to the ₹50,000 checkout tier.", price: 49999, keywords: ["premium", "web application", "custom application", "web app"] },
];

export const chatCategories: ChatCategory[] = [
  { id: "development", label: "Website & Application Development", description: "Websites, online stores and custom applications.", keywords: ["development", "website", "web", "application", "ecommerce", "react", "next"], productIds: ["business-website", "corporate-website", "ecommerce-starter", "react-nextjs", "premium-web-app"] },
  { id: "setup", label: "Domain & DNS Setup", description: "Domain, DNS and basic email configuration.", keywords: ["domain", "dns", "setup"], productIds: ["domain-dns"] },
  { id: "hosting", label: "Web Hosting", description: "Starter hosting with SSD storage, SSL and cPanel.", keywords: ["hosting", "host", "ssl", "cpanel"], productIds: ["starter-hosting"] },
  { id: "cloud", label: "Cloud Computing", description: "Cloud compute for websites and applications.", keywords: ["cloud", "compute"], productIds: ["cloud-compute"] },
  { id: "amc", label: "AMC & Maintenance", description: "Website, backup, security and infrastructure maintenance plans.", keywords: ["amc", "maintenance", "backup", "recovery", "security", "monitoring"], productIds: ["website-amc-basic", "backup-recovery-amc", "security-amc", "server-management-amc", "managed-infra-amc"] },
  { id: "infrastructure", label: "Dedicated Server & Infrastructure", description: "Dedicated server and managed infrastructure services.", keywords: ["dedicated", "server", "infrastructure"], productIds: ["dedicated-server", "server-management-amc", "managed-infra-amc"] },
  { id: "support", label: "Technical Support", description: "Priority help for urgent website and server issues.", keywords: ["support", "help", "technical"], productIds: ["priority-support"] },
];

export const CHAT_STORAGE_KEY = "haryvion_chat_history_v2";
export const greetingText = "Hi!";
export const welcomeText = "Welcome to Haryvion! Thank you for visiting us. How can we assist you today?";
export const fallbackText = "I’m sorry, I couldn’t find an exact match. Please choose one of the services below, or type a service name such as hosting, domain setup, AMC, or website development.";
