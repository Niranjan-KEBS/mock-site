// KEBS.AI Resources content model. Replace sample entries with approved content; layouts read everything from here.
// status: 'published' (verified, shown without labels) | 'sample' (placeholder, labelled in UI) | 'proposed'

const products = {
  platform: { label: 'Platform overview', href: '/platform/' },
  crm: { label: 'CRM', href: '/crm/' },
  projects: { label: 'Project management', href: '/projects/' },
  resources: { label: 'Resource management', href: '/resource-management/' },
  timesheets: { label: 'Timesheets', href: '/timesheets/' },
  financials: { label: 'Project financials and invoicing', href: '/financials/' },
  kais: { label: 'Kaïs', href: '/kais/' },
  integrations: { label: 'Integrations', href: '/integrations/' },
  execs: { label: 'Leadership', href: '/solutions/leadership/' },
  psops: { label: 'Operations', href: '/solutions/operations/' },
  delivery: { label: 'Project management', href: '/solutions/project-management/' },
  rmsol: { label: 'Resource management', href: '/solutions/resource-management/' },
  finance: { label: 'Finance', href: '/solutions/finance/' }
};

// Blog articles mirror https://niranjan-kebs.github.io/blogs/ (titles, dates, URLs). Topic grouping is editorial; excerpt/mins/author only where read from the article page.
const blogCategories = [
  {
    "id": "compare",
    "label": "Alternatives and comparisons"
  },
  {
    "id": "psa",
    "label": "PSA fundamentals"
  },
  {
    "id": "finance",
    "label": "Finance and billing"
  },
  {
    "id": "resourcing",
    "label": "Resource management"
  },
  {
    "id": "delivery",
    "label": "Project delivery"
  },
  {
    "id": "ai",
    "label": "AI and agents"
  },
  {
    "id": "gcc",
    "label": "GCC and global delivery"
  },
  {
    "id": "itsm",
    "label": "IT service management"
  },
  {
    "id": "product",
    "label": "KEBS.AI product guides"
  }
];

const articles = [
  {
    "id": "best-scoro-alternatives-in-2026-a-buyers-guide-for-professional-services-teams",
    "url": "https://kebs.ai/best-scoro-alternatives-in-2026-a-buyers-guide-for-professional-services-teams/",
    "title": "Best Scoro Alternatives in 2026: A Buyer’s Guide for Professional Services Teams",
    "date": "Oct 23, 2026",
    "category": "compare",
    "featured": true,
    "mins": 11,
    "author": "Karthick S",
    "excerpt": "Explore the best Scoro alternatives in 2026 and compare PSA software for project management, resource planning, time tracking, billing, and profitability to find the right fit for your team.",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/Best-Scoro-Alternatives-Buyers-Guide.png"
  },
  {
    "id": "what-is-a-psa-tool-everything-professional-services-teams-need-to-know-in-2026-2",
    "url": "https://kebs.ai/what-is-a-psa-tool-everything-professional-services-teams-need-to-know-in-2026-2/",
    "title": "What is a PSA Tool? Everything Professional Services Teams Need to Know in 2026",
    "date": "Oct 23, 2026",
    "category": "psa",
    "tone": "mint",
    "icon": "layers",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/PSA-Tools_-From-Planning-to-Growth.png"
  },
  {
    "id": "what-is-revenue-recognition-in-professional-services-a-simple-guide-for-2026",
    "url": "https://kebs.ai/what-is-revenue-recognition-in-professional-services-a-simple-guide-for-2026/",
    "title": "What is Revenue Recognition in Professional Services? A Simple Guide for 2026",
    "date": "Oct 22, 2026",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/Revenue-Recognition-Simplified-for-2026.png"
  },
  {
    "id": "top-ms-dynamics-alternatives-in-2026-lighter-faster-psa-tools-for-mid-market-teams",
    "url": "https://kebs.ai/top-ms-dynamics-alternatives-in-2026-lighter-faster-psa-tools-for-mid-market-teams/",
    "title": "Top MS Dynamics Alternatives in 2026: Lighter, Faster PSA Tools for Mid-Market Teams",
    "date": "Oct 22, 2026",
    "category": "compare",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/Top-MS-Dynamics-Alternatives-in-2026.png"
  },
  {
    "id": "best-certinia-alternatives-in-2026-a-complete-psa-comparison-for-services-leaders",
    "url": "https://kebs.ai/best-certinia-alternatives-in-2026-a-complete-psa-comparison-for-services-leaders/",
    "title": "Best Certinia Alternatives in 2026: A Complete PSA Comparison for Services Leaders",
    "date": "Oct 21, 2026",
    "category": "compare",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/Certinia-Alternatives_-PSA-Comparison-2026.png"
  },
  {
    "id": "what-is-billing-realization-rate-how-to-calculate-and-improve-it-in-2026",
    "url": "https://kebs.ai/what-is-billing-realization-rate-how-to-calculate-and-improve-it-in-2026/",
    "title": "What is Billing Realization Rate? How to Calculate and Improve It in 2026",
    "date": "Oct 21, 2026",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/Billing-Realization-Rate-Infographic.png"
  },
  {
    "id": "best-rocketlane-alternatives-in-2026-psa-tools-that-go-beyond-project-onboarding",
    "url": "https://kebs.ai/best-rocketlane-alternatives-in-2026-psa-tools-that-go-beyond-project-onboarding/",
    "title": "Best Rocketlane Alternatives in 2026: PSA Tools That Go Beyond Project Onboarding",
    "date": "Oct 20, 2026",
    "category": "compare",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/Rocketlane-Alternatives_-PSA-Tools-for-2026.png"
  },
  {
    "id": "top-15-psa-software-tools-in-2026-a-complete-guide-for-professional-services-leaders",
    "url": "https://kebs.ai/top-15-psa-software-tools-in-2026-a-complete-guide-for-professional-services-leaders/",
    "title": "Top 15 PSA Software Tools in 2026: A Complete Guide for Professional Services Leaders",
    "date": "Oct 20, 2026",
    "category": "psa",
    "tone": "mint",
    "icon": "layers",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/Top-15-PSA-Tools-for-Smarter-Services.png"
  },
  {
    "id": "kebs-vs-scoro-vs-kantata-which-psa-platform-is-right-for-your-team-in-2026",
    "url": "https://kebs.ai/kebs-vs-scoro-vs-kantata-which-psa-platform-is-right-for-your-team-in-2026/",
    "title": "KEBS.AI vs Scoro vs Kantata: Which PSA Platform is Right for Your Team in 2026?",
    "date": "Oct 15, 2026",
    "category": "compare",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/KEBS-vs-Scoro-vs-Kantata-Comparison-Infographic.png"
  },
  {
    "id": "kebs-vs-bigtime-vs-rocketlane-a-side-by-side-psa-comparison-for-professional-services-teams",
    "url": "https://kebs.ai/kebs-vs-bigtime-vs-rocketlane-a-side-by-side-psa-comparison-for-professional-services-teams/",
    "title": "KEBS.AI vs BigTime vs Rocketlane: A Side-by-Side PSA Comparison for Professional Services Teams",
    "date": "Oct 15, 2026",
    "category": "compare",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/PSA-Comparison_-KEBS-BigTime-and-Rocketlane.png"
  },
  {
    "id": "what-is-dso-days-sales-outstanding-a-guide-for-professional-services-finance-teams",
    "url": "https://kebs.ai/what-is-dso-days-sales-outstanding-a-guide-for-professional-services-finance-teams/",
    "title": "What is DSO (Days Sales Outstanding)? A Guide for Professional Services Finance Teams",
    "date": "Oct 14, 2026",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/Understanding-DSO-for-Finance-Teams.png"
  },
  {
    "id": "forecast-accuracy-in-project-based-businesses-a-complete-guide-for-delivery-managers",
    "url": "https://kebs.ai/forecast-accuracy-in-project-based-businesses-a-complete-guide-for-delivery-managers/",
    "title": "Forecast Accuracy in Project-Based Businesses: A Complete Guide for Delivery Managers",
    "date": "Oct 14, 2026",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/AaE6GUFu0Iis9I0ynjHK9w-AaE6GUFu-mVdnglT-KdZZw.jpg"
  },
  {
    "id": "what-is-it-service-management-itsm-for-professional-services-firms",
    "url": "https://kebs.ai/what-is-it-service-management-itsm-for-professional-services-firms/",
    "title": "What Is IT Service Management (ITSM) for Professional Services Firms?",
    "date": "Oct 9, 2026",
    "category": "itsm",
    "tone": "lilac",
    "icon": "life-buoy",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/ChatGPT-Image-Oct-9-2026-05_54_29-PM.png"
  },
  {
    "id": "what-is-agentic-psa-how-ai-agents-are-replacing-dashboards-in-professional-services",
    "url": "https://kebs.ai/what-is-agentic-psa-how-ai-agents-are-replacing-dashboards-in-professional-services/",
    "title": "What Is Agentic PSA? How AI Agents Are Replacing Dashboards in Professional Services",
    "date": "Oct 9, 2026",
    "category": "ai",
    "tone": "peach",
    "icon": "sparkles",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/ChatGPT-Image-Oct-9-2026-05_48_57-PM.png"
  },
  {
    "id": "what-is-a-global-capability-center-gcc-a-complete-guide-for-2026",
    "url": "https://kebs.ai/what-is-a-global-capability-center-gcc-a-complete-guide-for-2026/",
    "title": "What Is a Global Capability Center (GCC)? A Complete Guide for 2026",
    "date": "Oct 1, 2026",
    "category": "gcc",
    "tone": "sky",
    "icon": "globe",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/ChatGPT-Image-Oct-1-2026-05_27_51-PM.png"
  },
  {
    "id": "ticketing-psa-why-your-support-desk-should-live-inside-your-delivery-platform",
    "url": "https://kebs.ai/ticketing-psa-why-your-support-desk-should-live-inside-your-delivery-platform/",
    "title": "Ticketing + PSA: Why Your Support Desk Should Live Inside Your Delivery Platform",
    "date": "Oct 1, 2026",
    "category": "itsm",
    "tone": "lilac",
    "icon": "life-buoy",
    "img": "https://kebs.ai/wp-content/uploads/2026/10/ChatGPT-Image-Oct-1-2026-05_21_28-PM.png"
  },
  {
    "id": "the-outcome-era-of-professional-services-moving-beyond-billable-hours",
    "url": "https://kebs.ai/the-outcome-era-of-professional-services-moving-beyond-billable-hours/",
    "title": "The Outcome Era of Professional Services: Moving Beyond Billable Hours",
    "date": "Sep 30, 2026",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-30-2026-05_31_28-PM.png"
  },
  {
    "id": "sla-management-for-it-services-how-to-track-report-and-never-miss-an-sla",
    "url": "https://kebs.ai/sla-management-for-it-services-how-to-track-report-and-never-miss-an-sla/",
    "title": "SLA Management for IT Services: How to Track, Report, and Never Miss an SLA",
    "date": "Sep 30, 2026",
    "category": "itsm",
    "tone": "lilac",
    "icon": "life-buoy",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-30-2026-05_26_17-PM.png"
  },
  {
    "id": "psa-software-for-global-capability-centers-running-a-gcc-like-a-profit-center",
    "url": "https://kebs.ai/psa-software-for-global-capability-centers-running-a-gcc-like-a-profit-center/",
    "title": "PSA Software for Global Capability Centers: Running a GCC Like a Profit Center",
    "date": "Sep 28, 2026",
    "category": "gcc",
    "tone": "sky",
    "icon": "globe",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-28-2026-04_46_36-PM.png"
  },
  {
    "id": "managing-utilization-and-billing-across-india-us-time-zones",
    "url": "https://kebs.ai/managing-utilization-and-billing-across-india-us-time-zones/",
    "title": "Managing Utilization and Billing Across India + US Time Zones",
    "date": "Sep 28, 2026",
    "category": "gcc",
    "tone": "sky",
    "icon": "globe",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-28-2026-04_39_26-PM.png"
  },
  {
    "id": "managing-ai-agents-as-billable-team-members-the-hybrid-workforce-playbook",
    "url": "https://kebs.ai/managing-ai-agents-as-billable-team-members-the-hybrid-workforce-playbook/",
    "title": "Managing AI Agents as Billable Team Members: The Hybrid Workforce Playbook",
    "date": "Sep 25, 2026",
    "category": "ai",
    "tone": "peach",
    "icon": "sparkles",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-25-2026-05_53_14-PM.png"
  },
  {
    "id": "how-us-enterprises-should-set-up-and-run-an-india-gcc-in-2026",
    "url": "https://kebs.ai/how-us-enterprises-should-set-up-and-run-an-india-gcc-in-2026/",
    "title": "How US Enterprises Should Set Up and Run an India GCC in 2026",
    "date": "Sep 25, 2026",
    "category": "gcc",
    "tone": "sky",
    "icon": "globe",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-25-2026-05_50_10-PM.png"
  },
  {
    "id": "how-to-measure-the-roi-of-an-ai-agent-in-professional-services",
    "url": "https://kebs.ai/how-to-measure-the-roi-of-an-ai-agent-in-professional-services/",
    "title": "How to Measure the ROI of an AI Agent in Professional Services",
    "date": "Sep 24, 2026",
    "category": "ai",
    "tone": "peach",
    "icon": "sparkles",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-24-2026-05_03_58-PM.png"
  },
  {
    "id": "gcc-vs-outsourcing-vs-bot-which-delivery-model-fits-your-services-strategy",
    "url": "https://kebs.ai/gcc-vs-outsourcing-vs-bot-which-delivery-model-fits-your-services-strategy/",
    "title": "GCC vs Outsourcing vs BOT: Which Delivery Model Fits Your Services Strategy",
    "date": "Sep 24, 2026",
    "category": "compare",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-24-2026-05_00_36-PM.png"
  },
  {
    "id": "from-ticket-to-invoice-turning-billable-support-work-into-recognized-revenue",
    "url": "https://kebs.ai/from-ticket-to-invoice-turning-billable-support-work-into-recognized-revenue/",
    "title": "From Ticket to Invoice: Turning Billable Support Work into Recognized Revenue",
    "date": "Sep 23, 2026",
    "category": "itsm",
    "tone": "lilac",
    "icon": "life-buoy",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-23-2026-07_10_22-PM.png"
  },
  {
    "id": "ai-readiness-for-professional-services-why-your-data-foundation-decides-your-ai-roi",
    "url": "https://kebs.ai/ai-readiness-for-professional-services-why-your-data-foundation-decides-your-ai-roi/",
    "title": "AI Readiness for Professional Services: Why Your Data Foundation Decides Your AI ROI",
    "date": "Sep 22, 2026",
    "category": "ai",
    "tone": "peach",
    "icon": "sparkles",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-22-2026-06_17_34-PM.png"
  },
  {
    "id": "capacity-planning-for-it-services-firms-a-practical-guide",
    "url": "https://kebs.ai/capacity-planning-for-it-services-firms-a-practical-guide/",
    "title": "Capacity Planning for IT Services Firms: A Practical Guide",
    "date": "Sep 22, 2026",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-22-2026-06_12_18-PM.png"
  },
  {
    "id": "billable-utilization-the-complete-guide-with-sourced-industry-benchmarks",
    "url": "https://kebs.ai/billable-utilization-the-complete-guide-with-sourced-industry-benchmarks/",
    "title": "Billable Utilization: The Complete Guide with Sourced Industry Benchmarks",
    "date": "Sep 21, 2026",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-21-2026-04_45_06-PM.png"
  },
  {
    "id": "bench-management-for-it-services-firms-the-complete-operational-guide",
    "url": "https://kebs.ai/bench-management-for-it-services-firms-the-complete-operational-guide/",
    "title": "Bench Management for IT Services Firms: The Complete Operational Guide",
    "date": "Sep 21, 2026",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/bench_management_guide_1920x1080.png"
  },
  {
    "id": "agentic-psa-what-it-means-what-it-does-and-what-is-still-marketing",
    "url": "https://kebs.ai/agentic-psa-what-it-means-what-it-does-and-what-is-still-marketing/",
    "title": "Agentic PSA: What It Means, What It Does, and What Is Still Marketing",
    "date": "Sep 18, 2026",
    "category": "ai",
    "tone": "peach",
    "icon": "sparkles",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-18-2026-05_00_39-PM.png"
  },
  {
    "id": "best-rocketlane-alternatives-in-2026-what-to-use-when-you-need-more-than-a-client-portal",
    "url": "https://kebs.ai/best-rocketlane-alternatives-in-2026-what-to-use-when-you-need-more-than-a-client-portal/",
    "title": "Best Rocketlane Alternatives in 2026: What to Use When You Need More Than a Client Portal",
    "date": "Sep 18, 2026",
    "category": "compare",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/Rocketlane-alternatives.png"
  },
  {
    "id": "revenue-recognition-for-services-contracts-the-complete-guide-for-2026",
    "url": "https://kebs.ai/revenue-recognition-for-services-contracts-the-complete-guide-for-2026/",
    "title": "Revenue Recognition for Services Contracts: The Complete Guide for 2026",
    "date": "Sep 17, 2026",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/kebs-revenue-recognition-services-2026-featured.png"
  },
  {
    "id": "realization-rate-vs-utilization-rate-the-two-metrics-every-ps-finance-leader-must-understand",
    "url": "https://kebs.ai/realization-rate-vs-utilization-rate-the-two-metrics-every-ps-finance-leader-must-understand/",
    "title": "Realization Rate vs Utilization Rate: The Two Metrics Every PS Finance Leader Must Understand",
    "date": "Sep 17, 2026",
    "category": "compare",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/kebs-realization-vs-utilization-featured.png"
  },
  {
    "id": "best-psa-software-in-india-for-2026",
    "url": "https://kebs.ai/best-psa-software-in-india-for-2026/",
    "title": "Best PSA Software in India for 2026",
    "date": "Sep 16, 2026",
    "category": "psa",
    "tone": "mint",
    "icon": "layers",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/kebs-best-psa-software-india-2026-featured.png"
  },
  {
    "id": "psa-software-for-global-capability-centers",
    "url": "https://kebs.ai/psa-software-for-global-capability-centers/",
    "title": "PSA Software for Global Capability Centers",
    "date": "Sep 16, 2026",
    "category": "gcc",
    "tone": "sky",
    "icon": "globe",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/kebs-psa-gcc-profit-center-featured-e1789562018301.png"
  },
  {
    "id": "psa-implementation-the-90-day-playbook-for-professional-services-firms",
    "url": "https://kebs.ai/psa-implementation-the-90-day-playbook-for-professional-services-firms/",
    "title": "PSA Implementation: The 90-Day Playbook for Professional Services Firms",
    "date": "Sep 15, 2026",
    "category": "psa",
    "tone": "mint",
    "icon": "layers",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-15-2026-05_15_33-PM.png"
  },
  {
    "id": "psa-software-for-sap-and-oracle-implementation-partners",
    "url": "https://kebs.ai/psa-software-for-sap-and-oracle-implementation-partners/",
    "title": "PSA Software for SAP and Oracle Implementation Partners",
    "date": "Sep 15, 2026",
    "category": "gcc",
    "tone": "sky",
    "icon": "globe",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-15-2026-05_10_36-PM.png"
  },
  {
    "id": "best-kantata-alternatives-in-2026-psa-without-the-salesforce-infrastructure-cost-2",
    "url": "https://kebs.ai/best-kantata-alternatives-in-2026-psa-without-the-salesforce-infrastructure-cost-2/",
    "title": "Best Kantata Alternatives in 2026",
    "date": "Sep 11, 2026",
    "category": "compare",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-11-2026-05_42_11-PM.png"
  },
  {
    "id": "best-certinia-alternatives-in-2026-psa-without-the-salesforce-infrastructure-cost",
    "url": "https://kebs.ai/best-certinia-alternatives-in-2026-psa-without-the-salesforce-infrastructure-cost/",
    "title": "Best Certinia Alternatives in 2026: PSA Without the Salesforce Infrastructure Cost",
    "date": "Sep 11, 2026",
    "category": "compare",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2026/09/ChatGPT-Image-Sep-11-2026-05_35_57-PM.png"
  },
  {
    "id": "what-is-revenue-recognition-in-professional-services",
    "url": "https://kebs.ai/what-is-revenue-recognition-in-professional-services/",
    "title": "What is Revenue Recognition in Professional Services?",
    "date": "Sep 10, 2026",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2026/06/What-is-a-PSA-Tool-Everything-Professional-Services-Teams-Need-to-Know-in-2026.jpg"
  },
  {
    "id": "what-is-a-psa-tool-everything-professional-services-teams-need-to-know-in-2026",
    "url": "https://kebs.ai/what-is-a-psa-tool-everything-professional-services-teams-need-to-know-in-2026/",
    "title": "What is a PSA Tool? Everything Professional Services Teams Need to Know in 2026",
    "date": "Jun 23, 2026",
    "category": "psa",
    "tone": "mint",
    "icon": "layers",
    "img": "https://kebs.ai/wp-content/uploads/2026/06/What-is-a-PSA-Tool-Everything-Professional-Services-Teams-Need-to-Know-in-2026.jpg"
  },
  {
    "id": "what-is-professional-services-automation-psa",
    "url": "https://kebs.ai/what-is-professional-services-automation-psa/",
    "title": "What Is Professional Services Automation (PSA)?",
    "date": "May 14, 2026",
    "category": "psa",
    "tone": "mint",
    "icon": "layers",
    "img": "https://kebs.ai/wp-content/uploads/2026/05/Purplish-Modern-Isometric-How-to-Increase-Sales-Blog-Banner.png"
  },
  {
    "id": "accelo-alternatives-how-kebs-is-redefining-psa",
    "url": "https://kebs.ai/accelo-alternatives-how-kebs-is-redefining-psa/",
    "title": "Accelo Alternatives: How KEBS.AI is Redefining PSA",
    "date": "Oct 13, 2023",
    "category": "compare",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2023/10/60-min.png"
  },
  {
    "id": "kantata-vs-kebs-ai-detailed-analysis-of-top-psa-solutions",
    "url": "https://kebs.ai/kantata-vs-kebs-ai-detailed-analysis-of-top-psa-solutions/",
    "title": "Kantata vs KEBS.AI: Detailed Analysis of Top PSA Solutions",
    "date": "Oct 13, 2023",
    "category": "compare",
    "tone": "peach",
    "icon": "git-compare",
    "img": "https://kebs.ai/wp-content/uploads/2023/10/59-min.png"
  },
  {
    "id": "how-kebs-automated-time-tracking-transforms-your-business",
    "url": "https://kebs.ai/how-kebs-automated-time-tracking-transforms-your-business/",
    "title": "How KEBS.AI Automated Time Tracking Transforms Your Business?",
    "date": "Aug 9, 2023",
    "category": "product",
    "tone": "mint",
    "icon": "briefcase",
    "img": "https://kebs.ai/wp-content/uploads/2023/08/Pi7_Image_54.png"
  },
  {
    "id": "effortless-time-tracking-simplify-your-workflow-with-kebs-timesheets",
    "url": "https://kebs.ai/effortless-time-tracking-simplify-your-workflow-with-kebs-timesheets/",
    "title": "Effortless Time Tracking with KEBS.AI Timesheets",
    "date": "Aug 9, 2023",
    "category": "product",
    "tone": "mint",
    "icon": "briefcase",
    "img": "https://kebs.ai/wp-content/uploads/2023/08/Pi7_Image_53.png"
  },
  {
    "id": "transform-your-sales-strategy-the-power-of-proposal-builder",
    "url": "https://kebs.ai/transform-your-sales-strategy-the-power-of-proposal-builder/",
    "title": "Transform Your Sales Strategy: The Power Of Proposal Builder",
    "date": "Aug 9, 2023",
    "category": "product",
    "tone": "mint",
    "icon": "briefcase",
    "img": "https://kebs.ai/wp-content/uploads/2023/08/Pi7_Image_52.png"
  },
  {
    "id": "how-proposal-builder-software-accelerates-your-sales-cycle",
    "url": "https://kebs.ai/how-proposal-builder-software-accelerates-your-sales-cycle/",
    "title": "How Proposal Builder Software Accelerates Your Sales Cycle",
    "date": "Aug 9, 2023",
    "category": "product",
    "tone": "mint",
    "icon": "briefcase",
    "img": "https://kebs.ai/wp-content/uploads/2023/08/Pi7_Image_51.png"
  },
  {
    "id": "how-the-kebs-proposal-builder-increases-your-success-rate",
    "url": "https://kebs.ai/how-the-kebs-proposal-builder-increases-your-success-rate/",
    "title": "How the KEBS.AI Proposal Builder Increases Your Success Rate",
    "date": "Aug 9, 2023",
    "category": "product",
    "tone": "mint",
    "icon": "briefcase",
    "img": "https://kebs.ai/wp-content/uploads/2023/08/Pi7_Image_50.png"
  },
  {
    "id": "key-metrics-for-evaluating-psa-software",
    "url": "https://kebs.ai/key-metrics-for-evaluating-psa-software/",
    "title": "Key Metrics for Evaluating PSA Software",
    "date": "Aug 2, 2023",
    "category": "psa",
    "tone": "mint",
    "icon": "layers",
    "img": "https://kebs.ai/wp-content/uploads/2023/08/Pi7_Image_49.png"
  },
  {
    "id": "exploring-the-importance-of-psa-on-project-management-software",
    "url": "https://kebs.ai/exploring-the-importance-of-psa-on-project-management-software/",
    "title": "Exploring the Importance of PSA on Project Management Software",
    "date": "Jun 30, 2023",
    "category": "delivery",
    "tone": "mint",
    "icon": "folder-kanban",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_12.png"
  },
  {
    "id": "effective-communication-and-collaboration-in-resource-management-for-psa",
    "url": "https://kebs.ai/effective-communication-and-collaboration-in-resource-management-for-psa/",
    "title": "Effective Communication and Collaboration in Resource Management for PSA",
    "date": "Jun 30, 2023",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_11.png"
  },
  {
    "id": "real-time-reporting-analytics-in-timesheet",
    "url": "https://kebs.ai/real-time-reporting-analytics-in-timesheet/",
    "title": "Real-Time Reporting & Analytics In Timesheet",
    "date": "Jun 29, 2023",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_33.png"
  },
  {
    "id": "enhancing-client-relationships-through-transparent-billing-with-timesheet-and-billing-software",
    "url": "https://kebs.ai/enhancing-client-relationships-through-transparent-billing-with-timesheet-and-billing-software/",
    "title": "Enhancing Client Relationship – Timesheet & Billing Software",
    "date": "Jun 29, 2023",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_32.png"
  },
  {
    "id": "financial-risk-management-in-psa",
    "url": "https://kebs.ai/financial-risk-management-in-psa/",
    "title": "Financial Risk Management In PSA",
    "date": "Jun 29, 2023",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_37.png"
  },
  {
    "id": "financial-analytics-in-psa-leveraging-data-for-informed-decision-making",
    "url": "https://kebs.ai/financial-analytics-in-psa-leveraging-data-for-informed-decision-making/",
    "title": "Understanding Financial Analytics in PSA",
    "date": "Jun 29, 2023",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_38.png"
  },
  {
    "id": "cash-flow-management-in-psa-strategies-for-financial-stability",
    "url": "https://kebs.ai/cash-flow-management-in-psa-strategies-for-financial-stability/",
    "title": "Cash Flow Management in PSA – Strategies for Financial Stability",
    "date": "Jun 29, 2023",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_36.png"
  },
  {
    "id": "driving-innovation-in-business-operations",
    "url": "https://kebs.ai/driving-innovation-in-business-operations/",
    "title": "Driving Innovation In Business Operations",
    "date": "Jun 29, 2023",
    "category": "delivery",
    "tone": "mint",
    "icon": "folder-kanban",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_35.png"
  },
  {
    "id": "implementing-lean-principles-in-business-operations",
    "url": "https://kebs.ai/implementing-lean-principles-in-business-operations/",
    "title": "Implementing Lean Principles in Business Operations",
    "date": "Jun 29, 2023",
    "category": "delivery",
    "tone": "mint",
    "icon": "folder-kanban",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_34.png"
  },
  {
    "id": "integrating-project-management-software-with-other-business-systems",
    "url": "https://kebs.ai/integrating-project-management-software-with-other-business-systems/",
    "title": "Integrating Project Management Software with Other Systems",
    "date": "Jun 28, 2023",
    "category": "delivery",
    "tone": "mint",
    "icon": "folder-kanban",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_31.png"
  },
  {
    "id": "improving-project-profitability-with-timesheet-and-billing-software",
    "url": "https://kebs.ai/improving-project-profitability-with-timesheet-and-billing-software/",
    "title": "Improving Project Profitability with Timesheet & Billing",
    "date": "Jun 23, 2023",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_21.png"
  },
  {
    "id": "efficient-expense-tracking-invoicing-timesheet-billing",
    "url": "https://kebs.ai/efficient-expense-tracking-invoicing-timesheet-billing/",
    "title": "Efficient Expense Tracking & Invoicing – Timesheet & Billing",
    "date": "Jun 23, 2023",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_20.png"
  },
  {
    "id": "automating-timesheet-with-timesheet-billing-software",
    "url": "https://kebs.ai/automating-timesheet-with-timesheet-billing-software/",
    "title": "Automating Timesheet with Timesheet & Billing Software",
    "date": "Jun 23, 2023",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_19.png"
  },
  {
    "id": "implementing-timesheet-billing-best-practices",
    "url": "https://kebs.ai/implementing-timesheet-billing-best-practices/",
    "title": "Implementing Timesheet & Billing – Best Practices",
    "date": "Jun 23, 2023",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_18.png"
  },
  {
    "id": "streamlining-project-billing-timesheet-billing-software",
    "url": "https://kebs.ai/streamlining-project-billing-timesheet-billing-software/",
    "title": "Streamlining Project Billing – Timesheet & Billing Software",
    "date": "Jun 23, 2023",
    "category": "finance",
    "tone": "sky",
    "icon": "receipt",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_17.png"
  },
  {
    "id": "risk-management-issue-tracking-with-project-management",
    "url": "https://kebs.ai/risk-management-issue-tracking-with-project-management/",
    "title": "Risk Management & Issue Tracking with Project Management",
    "date": "Jun 22, 2023",
    "category": "delivery",
    "tone": "mint",
    "icon": "folder-kanban",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_29.png"
  },
  {
    "id": "continuous-improvement-in-resource-management-for-psa",
    "url": "https://kebs.ai/continuous-improvement-in-resource-management-for-psa/",
    "title": "Continuous Improvement in Resource Management for PSA",
    "date": "Jun 22, 2023",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_28.png"
  },
  {
    "id": "evaluating-resource-performance-and-productivity-in-psa",
    "url": "https://kebs.ai/evaluating-resource-performance-and-productivity-in-psa/",
    "title": "Evaluating Resource Performance and Productivity in PSA",
    "date": "Jun 22, 2023",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_27.png"
  },
  {
    "id": "the-role-of-leadership-in-effective-resource-management-for-psa",
    "url": "https://kebs.ai/the-role-of-leadership-in-effective-resource-management-for-psa/",
    "title": "The Role of Leadership in Effective Resource Management",
    "date": "Jun 22, 2023",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_26.png"
  },
  {
    "id": "streamlining-project-planning-with-software-tools-from-gantt-charts-to-resource-allocation",
    "url": "https://kebs.ai/streamlining-project-planning-with-software-tools-from-gantt-charts-to-resource-allocation/",
    "title": "Streamlining Project Planning: From Gantt Charts to Resource Allocation",
    "date": "Jun 8, 2023",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_16.png"
  },
  {
    "id": "understanding-collaborative-project-management-approach",
    "url": "https://kebs.ai/understanding-collaborative-project-management-approach/",
    "title": "Understanding Collaborative Project Management Approach",
    "date": "Jun 7, 2023",
    "category": "delivery",
    "tone": "mint",
    "icon": "folder-kanban",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_15.png"
  },
  {
    "id": "managing-resource-workloads-and-capacity-in-psa",
    "url": "https://kebs.ai/managing-resource-workloads-and-capacity-in-psa/",
    "title": "Managing Resource Workloads and Capacity in PSA",
    "date": "Jun 6, 2023",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_25.png"
  },
  {
    "id": "addressing-resource-constraints-in-psa-solutions",
    "url": "https://kebs.ai/addressing-resource-constraints-in-psa-solutions/",
    "title": "Addressing Resource Constraints In PSA & Solutions",
    "date": "Jun 5, 2023",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2023/06/Pi7_Image_24.png"
  },
  {
    "id": "leveraging-data-analytics-for-resource-management-in-psa",
    "url": "https://kebs.ai/leveraging-data-analytics-for-resource-management-in-psa/",
    "title": "Leveraging Data Analytics for Resource Management in PSA",
    "date": "May 31, 2023",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2023/05/Pi7_Image_10.png"
  },
  {
    "id": "the-impact-of-project-management-on-organizational-performance",
    "url": "https://kebs.ai/the-impact-of-project-management-on-organizational-performance/",
    "title": "Impact of Project Management on Organizational Performance",
    "date": "May 31, 2023",
    "category": "delivery",
    "tone": "mint",
    "icon": "folder-kanban",
    "img": "https://kebs.ai/wp-content/uploads/2023/05/Pi7_Image_14.png"
  },
  {
    "id": "tips-for-choosing-the-right-project-management-software",
    "url": "https://kebs.ai/tips-for-choosing-the-right-project-management-software/",
    "title": "Tips for Choosing the Right Project Management Software",
    "date": "May 31, 2023",
    "category": "delivery",
    "tone": "mint",
    "icon": "folder-kanban",
    "img": "https://kebs.ai/wp-content/uploads/2023/05/Pi7_Image_13.png"
  },
  {
    "id": "best-practices-for-resource-planning-and-allocation-in-psa",
    "url": "https://kebs.ai/best-practices-for-resource-planning-and-allocation-in-psa/",
    "title": "Best Practices for Resource Planning and Allocation in PSA",
    "date": "May 30, 2023",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2023/05/Pi7_Image_9.png"
  },
  {
    "id": "essential-tips-for-successful-resource-management",
    "url": "https://kebs.ai/essential-tips-for-successful-resource-management/",
    "title": "Essential Tips for Successful Resource Management",
    "date": "May 30, 2023",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2023/05/Pi7_Image_8.png"
  },
  {
    "id": "understanding-resource-management-in-professional-services-automation",
    "url": "https://kebs.ai/understanding-resource-management-in-professional-services-automation/",
    "title": "Understanding Resource Management in Professional Services Automation",
    "date": "May 29, 2023",
    "category": "resourcing",
    "tone": "lilac",
    "icon": "gauge",
    "img": "https://kebs.ai/wp-content/uploads/2023/05/Pi7_Image_7.png"
  },
  {
    "id": "the-ultimate-guide-to-understanding-the-quote-to-cash-process",
    "url": "https://kebs.ai/the-ultimate-guide-to-understanding-the-quote-to-cash-process/",
    "title": "The Ultimate Guide to Understanding the Quote to Cash Process",
    "date": "May 18, 2023",
    "category": "psa",
    "tone": "mint",
    "icon": "layers",
    "img": "https://kebs.ai/wp-content/uploads/2023/05/Pi7_Image_6-1.png"
  },
  {
    "id": "how-kebs-streamlines-financial-management-for-businesses",
    "url": "https://kebs.ai/how-kebs-streamlines-financial-management-for-businesses/",
    "title": "How KEBS.AI Streamlines Financial Management for Businesses",
    "date": "May 18, 2023",
    "category": "product",
    "tone": "mint",
    "icon": "briefcase",
    "img": "https://kebs.ai/wp-content/uploads/2023/05/Pi7_Image_i5.png"
  },
  {
    "id": "end-to-end-processes-in-professional-services-firms",
    "url": "https://kebs.ai/end-to-end-processes-in-professional-services-firms/",
    "title": "End-to-End Processes in Professional Services Firms",
    "date": "May 18, 2023",
    "category": "psa",
    "tone": "mint",
    "icon": "layers",
    "img": "https://kebs.ai/wp-content/uploads/2023/05/Pi7_Image_i4.png"
  },
  {
    "id": "what-is-professional-service-automation-software",
    "url": "https://kebs.ai/what-is-professional-service-automation-software/",
    "title": "What is Professional Service Automation Software?",
    "date": "May 9, 2023",
    "category": "psa",
    "tone": "mint",
    "icon": "layers",
    "img": "https://kebs.ai/wp-content/uploads/2023/05/Pi7_Image_i3.png"
  },
  {
    "id": "how-kebs-can-help-your-hr-management-become-more-efficient",
    "url": "https://kebs.ai/how-kebs-can-help-your-hr-management-become-more-efficient/",
    "title": "How KEBS.AI Can Help Your HR Management Become More Efficient?",
    "date": "May 8, 2023",
    "category": "product",
    "tone": "mint",
    "icon": "briefcase",
    "img": "https://kebs.ai/wp-content/uploads/2023/05/Pi7_Image_i2.png"
  },
  {
    "id": "how-kebs-streamline-project-management-process",
    "url": "https://kebs.ai/how-kebs-streamline-project-management-process/",
    "title": "How KEBS.AI Can Help You Streamline Project Management Process?",
    "date": "May 8, 2023",
    "category": "product",
    "tone": "mint",
    "icon": "briefcase",
    "img": "https://kebs.ai/wp-content/uploads/2023/05/Pi7_Image_i1.png"
  }
];

const podcast = {
  name: 'The KEBS.AI Podcast – PSA Decoded',
  hosts: 'Brian and Ava',
  url: 'https://open.spotify.com/show/033fXaK2WhBRJDm7JV9JK9',
  platform: 'Spotify',
  about: 'What is PSA? Why does your IT firm need it? And why can’t your ERP handle it? “PSA Decoded” by KEBS.AI answers it all in 4 crisp episodes. Zero fluff. Your complete guide to Professional Services Automation in under an hour.'
};

const podcastTopics = [
  { id: 'fundamentals', label: 'PSA fundamentals' },
  { id: 'journeys', label: 'Customer journeys' },
  { id: 'ai', label: 'AI in services' },
  { id: 'finance', label: 'Billing and forecasting' },
  { id: 'utilization', label: 'Resource utilization' },
  { id: 'platform', label: 'Choosing a platform' }
];

// Newest first. Each episode links to the show on Spotify.
const episodes = [
  { id: 'ep-real-firms', featured: true, topic: 'journeys', tone: 'mint', date: 'Aug 3', duration: '30 min',
    title: 'Real Firms, Real Results',
    summary: 'No frameworks. No theory. Just the full story of what happened when a 3,000-person banking technology firm with operations across 15 countries decided to fix the operational blind spots that were quietly draining their margins. Brian and Ava walk through the entire journey.' },
  { id: 'ep-ai-hype', topic: 'ai', tone: 'peach', date: 'Jul 22', duration: '25 min',
    title: 'AI in Services: Hype vs Reality',
    summary: 'Every PSA vendor says they have AI. Most of them are stretching the truth. In this episode, Brian and Ava cut through the noise and call out three categories of AI hype that services firms should watch for: relabeled automations, chatbots disguised as strategy, and impressive demos that fall apart with real data.' },
  { id: 'ep-forecast', topic: 'finance', tone: 'sky', date: 'Jul 14', duration: '25 min',
    title: 'The Forecast You Can Finally Trust',
    summary: 'Sales has one number. Delivery has another. Finance has a third. The CEO is making hiring and investment decisions based on a forecast nobody actually believes. In this episode, Brian and Ava break down exactly why services revenue forecasts fail.' },
  { id: 'ep-billing-models', topic: 'finance', tone: 'lilac', date: 'Jun 29', duration: '20 min',
    title: 'Billing Models That Actually Work',
    summary: 'In this episode, Brian and Ava break down when each billing model works, when it backfires, and why the wrong choice on the same project can mean a thirty to forty percent swing in margin.' },
  { id: 'ep-utilization-trap', topic: 'utilization', tone: 'mint', date: 'Jun 24', duration: '22 min',
    title: 'The Utilization Trap',
    summary: 'Every services firm obsesses over utilization. Higher is better, right? Not exactly. In this episode, Brian and Ava explain why chasing 95 percent utilization is one of the fastest ways to burn out your best people, fall behind on skills, and quietly erode delivery quality.' },
  { id: 'ep-choosing-platform', topic: 'platform', tone: 'peach', date: 'Jun 10', duration: '23 min',
    title: 'Choosing Your Platform and The 90-Day Playbook',
    summary: 'With over 135 PSA products on the market, how do you pick the right one? In the series finale, Brian and Ava break down five evaluation dimensions that separate platforms that demo well from platforms that actually deliver results.' },
  { id: 'ep-do-you-need-psa', topic: 'fundamentals', tone: 'sky', date: 'Jun 3', duration: '12 min',
    title: 'Do You Need PSA? (Spoiler: Yes)',
    summary: 'Most IT services firms lose revenue every single week without realizing it. In this episode, Brian and Ava run through six warning signs that your firm is bleeding money right now. Invisible bench resources. Billing that lags weeks behind delivery. Revenue forecasts that nobody trusts.' },
  { id: 'ep-7-pillars', topic: 'fundamentals', tone: 'lilac', date: 'May 27', duration: '35 min',
    title: 'The 7 Pillars and The ERP Myth',
    summary: 'Your ERP cost millions. It runs your finances beautifully. But it was never built to run your services operations. In this episode, Brian and Ava break down the seven core functions every modern PSA platform needs to cover, from CRM and pipeline management all the way through to AI-powered intelligence.' },
  { id: 'ep-revenue-you-cant-see', topic: 'fundamentals', tone: 'mint', date: 'May 13', duration: '20 min',
    title: 'The Revenue You Can’t See',
    summary: 'What is PSA? Why does your IT firm need it? And why can’t your ERP handle it? “PSA Decoded” by KEBS.AI answers it all in 4 crisp episodes. Zero fluff. Your complete guide to Professional Services Automation in under an hour.' }
];

const helpCategories = [
  { id: 'getting-started', label: 'Getting started', desc: 'First steps, navigation and core concepts.', icon: 'rocket', status: 'proposed', product: 'platform' },
  { id: 'crm', label: 'CRM and opportunities', desc: 'Accounts, opportunities, stages and pipeline.', icon: 'briefcase', status: 'mapped', product: 'crm' },
  { id: 'quotes', label: 'Quotes and commercials', desc: 'Quote lines, milestones, pricing and approvals.', icon: 'file-text', status: 'mapped', product: 'crm' },
  { id: 'projects', label: 'Projects and delivery', desc: 'Plans, milestones, boards and project health.', icon: 'folder-kanban', status: 'mapped', product: 'projects' },
  { id: 'resourcing', label: 'Resource management and staffing', desc: 'Demand, capacity, bookings and conflicts.', icon: 'calendar-range', status: 'mapped', product: 'resources' },
  { id: 'timesheets', label: 'Timesheets and approvals', desc: 'Time entry, submission and approval queues.', icon: 'clock', status: 'mapped', product: 'timesheets' },
  { id: 'financials', label: 'Project financials and revenue', desc: 'Forecasts, actuals, close and recognition.', icon: 'chart-pie', status: 'mapped', product: 'financials' },
  { id: 'billing', label: 'Billing and invoicing', desc: 'Billing schedules, invoices and adjustments.', icon: 'receipt', status: 'mapped', product: 'financials' },
  { id: 'reports', label: 'Reports and dashboards', desc: 'Standard reports, saved views and exports.', icon: 'chart-column', status: 'proposed', product: null },
  { id: 'kais', label: 'Kaïs AI and intelligence', desc: 'Executive measures, recommendations and decisions.', icon: 'sparkles', status: 'mapped', product: 'kais' },
  { id: 'integrations', label: 'Integrations and configuration', desc: 'Connectors, data sync and workspace settings.', icon: 'plug', status: 'mapped', product: 'integrations' },
  { id: 'admin', label: 'Administration and user management', desc: 'Users, roles, permissions and security settings.', icon: 'shield-check', status: 'proposed', product: null }
];

const helpArticles = [
  { id: 'getting-started', category: 'getting-started', type: 'Guide', popular: true, title: 'Getting started with KEBS.AI', desc: 'An orientation to the workspace, main modules and how records connect.', covers: ['Signing in and finding your way around', 'How opportunities, projects and financials connect', 'Where to go next for your role'] },
  { id: 'opportunity-to-project', category: 'crm', type: 'Concept', popular: true, title: 'Understanding the opportunity-to-project workflow', desc: 'How a won opportunity becomes a staffed, planned project.', covers: ['What carries over from the opportunity', 'When a project is created', 'Who is notified at each step'] },
  { id: 'create-quote', category: 'quotes', type: 'How-to', popular: true, title: 'Creating and managing a quote', desc: 'Building quote lines and milestones, and sending a quote for approval.', covers: ['Adding labour and non-labour lines', 'Grouping lines under milestones', 'Submitting a quote for approval'] },
  { id: 'team-allocation', category: 'resourcing', type: 'How-to', popular: true, title: 'Managing project team allocation', desc: 'Raising demand, reviewing candidates and confirming allocations.', covers: ['Raising a resource request', 'Comparing available candidates', 'Confirming and changing allocations'] },
  { id: 'timesheets', category: 'timesheets', type: 'How-to', popular: true, title: 'Submitting and approving timesheets', desc: 'Entering time, submitting a week and working through an approval queue.', covers: ['Entering and submitting time', 'Reviewing an approval queue', 'Returning a timesheet with a comment'] },
  { id: 'financial-reports', category: 'financials', type: 'Concept', popular: true, title: 'Understanding project financial reports', desc: 'What each project financial measure means and where it comes from.', covers: ['Budget, actuals and forecast', 'Margin and estimate at completion', 'How approved time affects revenue'] },
  { id: 'configure-integrations', category: 'integrations', type: 'Guide', popular: true, title: 'Configuring integrations', desc: 'Planning and setting up a connection to another business system.', covers: ['Choosing what to sync', 'Direction and frequency of sync', 'Checking sync status'] },
  { id: 'project-health', category: 'projects', type: 'Concept', title: 'Reading project health indicators', desc: 'How project health is shown and what each indicator means.', covers: ['Schedule, budget and staffing indicators', 'When a project is flagged', 'Responding to a flag'] },
  { id: 'invoice-run', category: 'billing', type: 'How-to', title: 'Preparing an invoice from approved work', desc: 'Turning approved time and milestones into a draft invoice.', covers: ['Selecting billable items', 'Reviewing a draft invoice', 'Sending and tracking an invoice'] },
  { id: 'kais-recommendations', category: 'kais', type: 'Concept', title: 'How Kaïs recommendations work', desc: 'What a recommendation contains and how approval tiers apply.', covers: ['Evidence behind a recommendation', 'Approval tiers', 'Reviewing past decisions'] },
  { id: 'user-roles', category: 'admin', type: 'Guide', title: 'Setting up user roles and permissions', desc: 'Planning roles and controlling what each group can see and do.', covers: ['Standard roles', 'Custom permissions', 'Reviewing access'] }
];

// Mirrors https://niranjan-kebs.github.io/customer-stories/ (title, blurb, date, cover, link).
const stories = [
  {
    "id": "stellium",
    "customer": "Stellium",
    "title": "How Stellium automated order to cash with KEBS.AI",
    "excerpt": "Stellium moved its order-to-cash process onto KEBS.AI and automated it end to end.",
    "date": "Jul 24, 2023",
    "img": "https://kebs.ai/wp-content/uploads/2023/07/Stellium.png",
    "url": "https://niranjan-kebs.github.io/stelliums-kebs-automation-order-to-cash-revolution/"
  },
  {
    "id": "zifo",
    "customer": "Zifo",
    "title": "How Zifo improved people management with KEBS.AI",
    "excerpt": "What changed in Zifo’s people management after it implemented KEBS.AI.",
    "date": "Jul 24, 2023",
    "img": "https://kebs.ai/wp-content/uploads/2023/07/HRdJU4AyF2-2-1.png",
    "url": "https://niranjan-kebs.github.io/zifos-kebs-transformation-people-management-mastery/"
  }
];


const quotes = [
  { quote: '“KEBS.AI is a highly comprehensive and powerful tool, streamlining complex processes with ease while offering unmatched functionality and efficiency.”', person: 'Duncan Footner', role: 'Head of Service Delivery, Zifo Technologies Ltd', photo: '/wp-content/uploads/kebs-assets/assets/people/duncan-footner.jpg', logo: '/wp-content/uploads/kebs-assets/assets/logos/zifo-wordmark.png', logoH: 36, customer: 'Zifo' },
  { quote: '“KEBS.AI is a great product simple, clean, and incredibly user-friendly. It exceeded our expectations and has quickly become an integral part of our operations. Excellent work by the KEBS.AI team!”', person: 'Sunil Peter', role: 'CIO, Maveric Systems Limited', photo: '/wp-content/uploads/kebs-assets/assets/people/sunil-peter.jpg', logo: '/wp-content/uploads/kebs-assets/assets/logos/maveric-color.png', logoH: 28, customer: 'Maveric' }
];

const customerLogos = [
  { name: 'Körber Stellium', src: '/wp-content/uploads/kebs-assets/assets/logos/korber-stellium.png', h: 33 },
  { name: 'Congruent', src: '/wp-content/uploads/kebs-assets/assets/logos/congruent.png', h: 29 },
  { name: 'Agilisium', src: '/wp-content/uploads/kebs-assets/assets/logos/agilisium.png', h: 33 },
  { name: 'KaarTech', src: '/wp-content/uploads/kebs-assets/assets/logos/kaartech.png', h: 52 },
  { name: 'Maveric', src: '/wp-content/uploads/kebs-assets/assets/logos/maveric.png', h: 37 },
  { name: 'The Zubair Corporation', src: '/wp-content/uploads/kebs-assets/assets/logos/zubair.png', h: 52 },
  { name: 'Zifo', src: '/wp-content/uploads/kebs-assets/assets/logos/zifo.png', h: 50 }
];

const storyThemes = [
  { label: 'Revenue leakage and disconnected workflows', product: 'platform', icon: 'unplug' },
  { label: 'Project profitability and financial visibility', product: 'financials', icon: 'chart-pie' },
  { label: 'Resource utilization and capacity planning', product: 'resources', icon: 'gauge' },
  { label: 'Delivery coordination', product: 'projects', icon: 'folder-kanban' },
  { label: 'Forecast accuracy', product: 'finance', icon: 'trending-up' },
  { label: 'Quote-to-project continuity', product: 'crm', icon: 'briefcase' },
  { label: 'Operational reporting and decision-making', product: 'kais', icon: 'sparkles' }
];

const tones = {
  mint: { bg: 'var(--kebs-brand-100)', fg: 'var(--kebs-brand-800)' },
  peach: { bg: 'var(--kebs-peach-soft)', fg: 'var(--kebs-ink)' },
  lilac: { bg: 'var(--kebs-lilac-soft)', fg: 'var(--kebs-ink)' },
  sky: { bg: 'var(--kebs-sky-soft)', fg: 'var(--kebs-ink)' }
};

const readMins = a => a.mins || null;

export default { podcast, products, blogCategories, articles, podcastTopics, episodes, helpCategories, helpArticles, stories, quotes, customerLogos, storyThemes, tones, readMins };
