export interface FeatureCardItem {
  step: string;
  title: string;
  description: string;
  accent: "cyan" | "indigo" | "emerald" | "purple" | "amber" | "rose";
  iconKey: "users" | "wallet" | "bank" | "shield" | "chart" | "calendar";
}

export interface ReportCardItem {
  tag: string;
  title: string;
  description: string;
  metric: string;
  accent: "cyan" | "indigo" | "emerald" | "purple" | "amber";
}

export interface OperationalFlowStep {
  id: string;
  stepNumber: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  ledgerBadge: string;
  ledgerTitle: string;
  ledgerRows: { label: string; value: string; tone?: "cyan" | "emerald" | "amber" }[];
}

export interface ShowcaseTabItem {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  bullets: string[];
  screenTitle: string;
  screenBadge: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  rows: { title: string; meta: string; amount: string; positive?: boolean }[];
}

export interface ReviewItem {
  quote: string;
  name: string;
  role: string;
  location: string;
  badge: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const heroChecklist = [
  "Digital Member & KYC Registry",
  "Automated Monthly Sanga Thrift",
  "Internal & Bank Loan Tracking",
  "100% Cash-Flow Bank Reconciliation",
  "Year-End Dividend & Profit Split",
  "Tamper-Proof Audit Statements",
];

export const featureCards: FeatureCardItem[] = [
  {
    step: "Step 01",
    title: "Member Onboarding & Profiles",
    description:
      "Register Sanga members with verified IDs, nominee details, passbook numbers, and designated President, Secretary, or Treasurer roles.",
    accent: "cyan",
    iconKey: "users",
  },
  {
    step: "Step 02",
    title: "Monthly Thrift & Savings Pool",
    description:
      "Capture weekly or monthly savings deposits in seconds with instant digital receipts and automatic running balances per member.",
    accent: "emerald",
    iconKey: "wallet",
  },
  {
    step: "Step 03",
    title: "Cooperative Bank Linkage",
    description:
      "Sync Sanga cash-in-hand and cooperative bank account transfers side-by-side—eliminating reconciliation mismatches at audit time.",
    accent: "indigo",
    iconKey: "bank",
  },
  {
    step: "Step 04",
    title: "Internal & External Loan Ledgers",
    description:
      "Track internal Sanga loans alongside linked bank credit lines with configurable reducing-balance interest rates and grace periods.",
    accent: "purple",
    iconKey: "chart",
  },
  {
    step: "Step 05",
    title: "Meeting Attendance & Minutes",
    description:
      "Record meeting attendance, late fines, resolution approvals, and three-signatory consensus directly during each Sanga gathering.",
    accent: "amber",
    iconKey: "calendar",
  },
  {
    step: "Step 06",
    title: "Three-Key Fraud Safeguard",
    description:
      "Every bank withdrawal, loan sanction, and ledger adjustment logs a timestamped multi-bearer verification trail.",
    accent: "rose",
    iconKey: "shield",
  },
];

export const structuredReports: ReportCardItem[] = [
  {
    tag: "LIVE LEDGER",
    title: "Sanga Cash Book & Bank Book",
    description:
      "Daily opening balance, cash collections, bank deposits, and closing reconciliation formatted for cooperative inspectors.",
    metric: "100% Balanced",
    accent: "cyan",
  },
  {
    tag: "MEMBER PASSBOOK",
    title: "Individual Savings & Loan Statement",
    description:
      "Downloadable per-member statement displaying cumulative thrift, interest earned, active loan principal, and remaining EMIs.",
    metric: "1-Click PDF",
    accent: "emerald",
  },
  {
    tag: "BANK LINKAGE",
    title: "NABARD / Bank Grading Scorecard",
    description:
      "Automated six-month discipline scorecard verifying repayment velocity and meeting regularity for 4x–6x bank credit.",
    metric: "Grade A+ Ready",
    accent: "indigo",
  },
  {
    tag: "ANNUAL AGM",
    title: "Year-End Profit & Dividend Split",
    description:
      "Automatically computes net interest surplus, Sanga reserve allocation, and proportional payout for each member.",
    metric: "Zero Manual Math",
    accent: "purple",
  },
  {
    tag: "EXIT SETTLEMENT",
    title: "Early-Exit & Final Payout Calculator",
    description:
      "Cleanly settles savings, accrued dividend share, and any outstanding dues when a member exits or transitions circles.",
    metric: "Instant Audit",
    accent: "amber",
  },
];

export const operationalFlowSteps: OperationalFlowStep[] = [
  {
    id: "circle-setup",
    stepNumber: "01",
    shortTitle: "Sanga Setup",
    title: "Create Your Sanga & Bank Profile",
    subtitle: "Foundation & Role Governance",
    description:
      "Initialize your Sanga circle with 10–25 members, configure monthly thrift rules, link your cooperative bank account, and assign office-bearers.",
    bullets: [
      "Aadhaar/KYC reference and nominee capture for every member",
      "Configure fixed monthly thrift (e.g., ₹500 – ₹5,000) and meeting day",
      "Link cooperative bank IFSC & virtual passbook identifier",
    ],
    ledgerBadge: "CIRCLE INITIALIZED",
    ledgerTitle: "SWASAM Circle #SW-408 · Setup Summary",
    ledgerRows: [
      { label: "Active Members Enrolled", value: "18 / 18 Verified", tone: "emerald" },
      { label: "Monthly Thrift Target", value: "₹27,000 / month", tone: "cyan" },
      { label: "Linked Bank Account", value: "Co-op Bank ••4821", tone: "amber" },
    ],
  },
  {
    id: "thrift-meeting",
    stepNumber: "02",
    shortTitle: "Thrift Collection",
    title: "Run Weekly or Monthly Thrift Meetings",
    subtitle: "Attendance, Savings & Bank Deposit",
    description:
      "Mark attendance and collect member savings via cash-to-bank deposit or UPI. Every entry updates both the group cash book and individual passbook.",
    bullets: [
      "One-tap bulk savings collection for present members",
      "Automatic late-fee or grace-day tracking per group bylaws",
      "Instant SMS / digital receipt sent to each member",
    ],
    ledgerBadge: "MEETING SYNCED",
    ledgerTitle: "Meeting #34 · Thrift Batch Log",
    ledgerRows: [
      { label: "Members Present", value: "18 / 18 (100%)", tone: "emerald" },
      { label: "Total Thrift Pooled", value: "+₹27,000", tone: "cyan" },
      { label: "Bank Deposit Ref", value: "UTR #99418204", tone: "amber" },
    ],
  },
  {
    id: "loan-sanction",
    stepNumber: "03",
    shortTitle: "Loan & EMI",
    title: "Approve Member & Bank-Linked Loans",
    subtitle: "Peer Resolution & Reducing Balance",
    description:
      "Sanction internal Sanga loans or bank-linked working capital with transparent reducing-balance EMIs and dual-bearer OTP sign-off.",
    bullets: [
      "Supports 1%–2%/mo internal Sanga loans and bank credit rates",
      "Automatic EMI schedule generated before disbursement",
      "Requires President + Treasurer confirmation for release",
    ],
    ledgerBadge: "RESOLUTION PASSED",
    ledgerTitle: "Loan Disbursal #LN-119",
    ledgerRows: [
      { label: "Sanctioned Principal", value: "₹1,00,000", tone: "cyan" },
      { label: "Reducing Rate / Tenure", value: "9.5% p.a. · 18 Mos", tone: "amber" },
      { label: "Monthly EMI", value: "₹5,980 · Auto-Tracked", tone: "emerald" },
    ],
  },
  {
    id: "bank-reconcile",
    stepNumber: "04",
    shortTitle: "Bank Audit",
    title: "100% Cash-Flow & Bank Reconciliation",
    subtitle: "Zero Discrepancy Verification",
    description:
      "Match Sanga cash-in-hand, member EMI recoveries, and cooperative bank balance automatically before every monthly close.",
    bullets: [
      "Side-by-side Cash Book vs Bank Passbook verification",
      "Flags unrecorded bank charges or pending deposits instantly",
      "Generates audit-ready monthly balance sheets",
    ],
    ledgerBadge: "AUDITED · MATCHED",
    ledgerTitle: "Monthly Bank Reconciliation",
    ledgerRows: [
      { label: "Opening + Net Inflow", value: "₹4,84,500", tone: "cyan" },
      { label: "Bank Statement Closing", value: "₹4,84,500", tone: "emerald" },
      { label: "Variance Detected", value: "₹0.00 (Matched)", tone: "emerald" },
    ],
  },
  {
    id: "profit-split",
    stepNumber: "05",
    shortTitle: "Profit & Exit",
    title: "Distribute Annual Dividends & Settle Exits",
    subtitle: "Equitable Surplus Sharing",
    description:
      "At year-end or member exit, SWASAM calculates net interest surplus, cooperative reserve retention, and exact member payouts automatically.",
    bullets: [
      "Pro-rata dividend distribution based on member thrift tenure",
      "Clean early-exit settlement deducting pending loan balances",
      "Exportable AGM summary report for all members",
    ],
    ledgerBadge: "AGM READY",
    ledgerTitle: "Annual Surplus Distribution",
    ledgerRows: [
      { label: "Net Interest Surplus", value: "₹78,400", tone: "cyan" },
      { label: "Reserve Retained (15%)", value: "₹11,760", tone: "amber" },
      { label: "Per-Member Dividend", value: "+₹3,702 Credited", tone: "emerald" },
    ],
  },
];

export const showcaseTabs: ShowcaseTabItem[] = [
  {
    id: "dashboard",
    label: "Group Dashboard",
    title: "Complete Sanga & Bank Pulse in One View",
    subtitle:
      "Track pooled group savings, cooperative bank balance, active loans, and upcoming meeting schedules without flipping through paper registers.",
    bullets: [
      "Real-time pooled thrift vs. active loan exposure ratio",
      "One-click access to cooperative bank linkage status",
      "Instant alerts for overdue EMIs or pending bank deposits",
    ],
    screenTitle: "SWASAM · Circle #SW-408",
    screenBadge: "BANK SYNCED",
    primaryMetricLabel: "Total Group Corpus",
    primaryMetricValue: "₹4,84,500",
    rows: [
      { title: "Bank Reserve Account", meta: "Co-op Bank ••4821", amount: "₹3,12,000", positive: true },
      { title: "Active Member Loans", meta: "7 Borrowers · 99.2% On-Time", amount: "₹1,72,500" },
      { title: "Q3 Dividend Accrued", meta: "Ready for AGM Split", amount: "+₹31,200", positive: true },
    ],
  },
  {
    id: "ledger",
    label: "Savings & Loan Ledger",
    title: "Every Rupee Accounted Down to Member Level",
    subtitle:
      "Maintain crystal-clear sub-ledgers for each Sanga member—combining thrift contributions, internal credit, and bank-linked EMIs.",
    bullets: [
      "Automated reducing-balance interest & principal split",
      "Dual-signatory approval stamp on every disbursal",
      "Instant passbook export via PDF or WhatsApp summary",
    ],
    screenTitle: "Member Ledger · K. Sundaram",
    screenBadge: "VERIFIED KYC",
    primaryMetricLabel: "Net Member Savings",
    primaryMetricValue: "₹36,400",
    rows: [
      { title: "Monthly Thrift #34", meta: "05 Dec · Cash-to-Bank", amount: "+₹1,500", positive: true },
      { title: "Enterprise EMI #09", meta: "Principal ₹4,200 + Int ₹480", amount: "₹4,680" },
      { title: "Timely Rebate Bonus", meta: "12-Month Streak Reward", amount: "+₹640", positive: true },
    ],
  },
  {
    id: "reports",
    label: "Profit & Bank Reports",
    title: "Audit-Grade Cooperative Reports on Demand",
    subtitle:
      "Prepare your Sanga for NABARD bank linkage or annual cooperative audit in seconds with zero manual spreadsheet formulas.",
    bullets: [
      "Cash Book, Bank Book, and Trial Balance auto-generated",
      "6-month discipline grading scorecard for 4x bank loans",
      "Transparent member dividend & exit settlement sheets",
    ],
    screenTitle: "Audit & Grading Report",
    screenBadge: "GRADE A+",
    primaryMetricLabel: "Bank Credit Eligibility",
    primaryMetricValue: "₹19,38,000",
    rows: [
      { title: "Repayment Discipline", meta: "Last 12 Meetings", amount: "99.4%", positive: true },
      { title: "Cash vs Bank Variance", meta: "Reconciled 05 Dec", amount: "₹0.00", positive: true },
      { title: "Projected AGM Dividend", meta: "Per Member Estimate", amount: "+₹3,702", positive: true },
    ],
  },
];

export const safetyPillars = [
  {
    code: "MULTI-SIG OTP",
    title: "Three-Bearer Authorization",
    description:
      "Critical ledger actions, loan approvals, and bank deposit updates require co-verification from elected Sanga office-bearers.",
  },
  {
    code: "AUDIT TRAIL",
    title: "Immutable Transaction Logs",
    description:
      "Every edit, fine waiver, or EMI posting carries a permanent timestamp and actor ID so books stay 100% transparent.",
  },
  {
    code: "REDUCING BALANCE",
    title: "Fair Interest Computation",
    description:
      "Protects Sanga members from hidden compounding with clear principal-first amortization schedules on every loan.",
  },
  {
    code: "BANK SYNC",
    title: "Cooperative Bank Reconciliation",
    description:
      "Mirrors Sanga meeting inflows directly against cooperative bank statements to eliminate cash-handling blind spots.",
  },
];

export const reviews: ReviewItem[] = [
  {
    quote:
      "Our 18-member Sanga used to spend every Sunday night cross-checking paper notebooks. With SWASAM, every thrift deposit and bank transfer matches down to the single rupee.",
    name: "Kalaivani Sundaram",
    role: "Treasurer, Thamarai Mahila Sanga",
    location: "Erode, Tamil Nadu",
    badge: "3 Years Digital",
  },
  {
    quote:
      "Having clean SWASAM audit reports helped our cooperative circle secure a ₹14 lakh bank linkage loan within two weeks—cutting our members' interest cost nearly in half.",
    name: "Raghavan Muthu",
    role: "Secretary, Cauvery Agro Sanga",
    location: "Thanjavur",
    badge: "Grade A+ Circle",
  },
  {
    quote:
      "At our annual meeting, SWASAM calculated each member's exact profit dividend in seconds with zero arguments. Every sister trusts the numbers.",
    name: "Lakshmi Narayanan",
    role: "President, Annapoorna SHG Federation",
    location: "Coimbatore",
    badge: "22 Circles Managed",
  },
  {
    quote:
      "As a cooperative field coordinator, I can review cash books and EMI recoveries across 15 Sangas from one screen before visiting the branch.",
    name: "Senthil Kumar",
    role: "Cooperative Bank Coordinator",
    location: "Madurai",
    badge: "15 Sangas Linked",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "What is SWASAM and how does it connect Sangas with banks?",
    answer:
      "SWASAM is a digital Sanga and cooperative banking ledger platform. It digitizes weekly/monthly Sanga thrift collections, meeting minutes, internal lending, and cooperative bank-linkage reconciliation so circles operate with bank-grade accuracy.",
  },
  {
    question: "Can SWASAM handle both internal Sanga loans and external bank loans?",
    answer:
      "Yes. You can configure custom internal Sanga interest rates (such as 1%–2% per month) separately from external cooperative bank linkage loans, with automated reducing-balance EMI schedules for both.",
  },
  {
    question: "How does SWASAM prevent cash mismatches or unauthorized edits?",
    answer:
      "Every transaction carries a timestamped audit entry, and sensitive actions like loan sanctions or bank withdrawals require multi-bearer verification from your Sanga’s President, Secretary, and Treasurer.",
  },
  {
    question: "Can our Sanga use SWASAM to qualify for NABARD or cooperative bank linkage?",
    answer:
      "Yes. SWASAM automatically compiles attendance, savings consistency, repayment rates, and cash-book reconciliation into a bank-ready grading report that cooperative banks review for 4x–6x credit linkage.",
  },
  {
    question: "How are annual profits and early-exit settlements calculated?",
    answer:
      "SWASAM automatically computes net interest earned minus reserve allocations and divides surplus proportionally across members based on their cumulative thrift balance and tenure.",
  },
  {
    question: "Is SWASAM mobile-friendly for treasurers in rural areas?",
    answer:
      "Yes. The interface is responsive across phones, tablets, and desktops with high-contrast dark readability, clear tabular numbers, and instant statement exports.",
  },
];

export interface CarouselScreenItem {
  id: string;
  tag: string;
  title: string;
  metricLabel: string;
  metricValue: string;
  badge: string;
  accent: "cyan" | "emerald" | "indigo" | "purple" | "amber";
  items: { label: string; value: string }[];
}

export const appCarouselScreens: CarouselScreenItem[] = [
  {
    id: "group-pulse",
    tag: "01 · DASHBOARD",
    title: "Sanga & Bank Pulse",
    metricLabel: "Pooled Group Corpus",
    metricValue: "₹4,84,500",
    badge: "LIVE SYNC",
    accent: "cyan",
    items: [
      { label: "Bank Reserve A/C", value: "₹3,12,000" },
      { label: "Active Loans", value: "₹1,72,500" },
      { label: "Cash Variance", value: "₹0.00" },
    ],
  },
  {
    id: "thrift-batch",
    tag: "02 · THRIFT",
    title: "Meeting Collection",
    metricLabel: "Batch #34 Collected",
    metricValue: "+₹27,000",
    badge: "18/18 PAID",
    accent: "emerald",
    items: [
      { label: "UPI & QR Inflow", value: "₹16,500" },
      { label: "Cash-to-Bank", value: "₹10,500" },
      { label: "SMS Receipts", value: "18 Sent" },
    ],
  },
  {
    id: "loan-emi",
    tag: "03 · CREDIT",
    title: "Member Loan & EMI",
    metricLabel: "Sanctioned Limit",
    metricValue: "₹1,00,000",
    badge: "9.5% P.A.",
    accent: "indigo",
    items: [
      { label: "Monthly EMI", value: "₹5,980" },
      { label: "3-Bearer Sign-Off", value: "Verified" },
      { label: "On-Time Rate", value: "99.2%" },
    ],
  },
  {
    id: "bank-audit",
    tag: "04 · AUDIT",
    title: "NABARD Grading Card",
    metricLabel: "4x Bank Eligibility",
    metricValue: "₹19,38,000",
    badge: "GRADE A+",
    accent: "purple",
    items: [
      { label: "Meeting Discipline", value: "100%" },
      { label: "Bank Book Match", value: "Matched" },
      { label: "Audit Export", value: "PDF Ready" },
    ],
  },
  {
    id: "agm-dividend",
    tag: "05 · AGM SPLIT",
    title: "Annual Profit Share",
    metricLabel: "Net Surplus Split",
    metricValue: "+₹3,702",
    badge: "PER MEMBER",
    accent: "amber",
    items: [
      { label: "Gross Interest", value: "₹78,400" },
      { label: "Reserve Kept (15%)", value: "₹11,760" },
      { label: "Payout Status", value: "Ready" },
    ],
  },
];

export interface AdminSangaCircle {
  id: string;
  name: string;
  district: string;
  members: number;
  monthlyPool: number;
  bankBalance: number;
  creditLine: number;
  grade: "A+" | "A" | "B+";
  status: "Active" | "Audit Review";
}

export interface AdminLoanRequest {
  id: string;
  memberName: string;
  circleId: string;
  circleName: string;
  purpose: string;
  amount: number;
  tenureMonths: number;
  rateLabel: string;
  status: "Pending" | "Approved" | "On Hold";
}

export interface AdminLedgerEntry {
  id: string;
  date: string;
  circleId: string;
  particulars: string;
  channel: "Co-op Bank NEFT" | "UPI Sanga QR" | "Cash-to-Bank";
  amount: number;
  type: "CR" | "DR";
}

export interface AdminOnboardingRequest {
  ref: string;
  mode: string;
  name: string;
  phone: string;
  sangaName: string;
  district: string;
  createdAt: string;
  status: "New" | "Scheduled";
}

export const adminCirclesSeed: AdminSangaCircle[] = [
  {
    id: "SW-408",
    name: "Thamarai Mahila Sanga",
    district: "Erode",
    members: 18,
    monthlyPool: 27000,
    bankBalance: 484500,
    creditLine: 1800000,
    grade: "A+",
    status: "Active",
  },
  {
    id: "SW-512",
    name: "Cauvery Agro Producers Sanga",
    district: "Thanjavur",
    members: 20,
    monthlyPool: 40000,
    bankBalance: 692000,
    creditLine: 2400000,
    grade: "A+",
    status: "Active",
  },
  {
    id: "SW-604",
    name: "Annapoorna SHG Circle",
    district: "Coimbatore",
    members: 15,
    monthlyPool: 22500,
    bankBalance: 318400,
    creditLine: 1200000,
    grade: "A",
    status: "Active",
  },
  {
    id: "SW-719",
    name: "Vaigai Weavers Thrift Sanga",
    district: "Madurai",
    members: 16,
    monthlyPool: 19200,
    bankBalance: 245000,
    creditLine: 950000,
    grade: "B+",
    status: "Audit Review",
  },
];

export const adminLoanQueueSeed: AdminLoanRequest[] = [
  {
    id: "LN-904",
    memberName: "M. Kavitha",
    circleId: "SW-408",
    circleName: "Thamarai Mahila Sanga",
    purpose: "Tailoring & Embroidery Unit",
    amount: 65000,
    tenureMonths: 18,
    rateLabel: "8.75% p.a.",
    status: "Pending",
  },
  {
    id: "LN-905",
    memberName: "P. Selvamani",
    circleId: "SW-512",
    circleName: "Cauvery Agro Producers Sanga",
    purpose: "Paddy Drip Irrigation Pump",
    amount: 120000,
    tenureMonths: 24,
    rateLabel: "8.25% p.a.",
    status: "Pending",
  },
  {
    id: "LN-906",
    memberName: "R. Vasantha",
    circleId: "SW-604",
    circleName: "Annapoorna SHG Circle",
    purpose: "Dairy Cow & Fodder Working Capital",
    amount: 85000,
    tenureMonths: 24,
    rateLabel: "8.75% p.a.",
    status: "Approved",
  },
];

export const adminLedgerSeed: AdminLedgerEntry[] = [
  {
    id: "TX-4401",
    date: "08 Dec",
    circleId: "SW-408",
    particulars: "Weekly Sanga Thrift · 18/18 Members",
    channel: "UPI Sanga QR",
    amount: 18000,
    type: "CR",
  },
  {
    id: "TX-4402",
    date: "07 Dec",
    circleId: "SW-512",
    particulars: "Bank Linkage Tranche Settlement",
    channel: "Co-op Bank NEFT",
    amount: 150000,
    type: "CR",
  },
  {
    id: "TX-4403",
    date: "06 Dec",
    circleId: "SW-604",
    particulars: "Livelihood Loan Disbursal · LN-906",
    channel: "Co-op Bank NEFT",
    amount: 85000,
    type: "DR",
  },
  {
    id: "TX-4404",
    date: "05 Dec",
    circleId: "SW-719",
    particulars: "Monthly Thrift Deposit · Batch #19",
    channel: "Cash-to-Bank",
    amount: 19200,
    type: "CR",
  },
];

export const adminOnboardingSeed: AdminOnboardingRequest[] = [
  {
    ref: "SWS-CIR-7712",
    mode: "Sanga Circle",
    name: "Revathi Balan",
    phone: "+91 98422 17712",
    sangaName: "Mullai Women Collective",
    district: "Salem",
    createdAt: "Today, 10:15 AM",
    status: "New",
  },
  {
    ref: "SWS-BNK-3304",
    mode: "Bank Linkage",
    name: "Murugesan K.",
    phone: "+91 94431 83304",
    sangaName: "Amaravathi Farmers Sanga",
    district: "Karur",
    createdAt: "Yesterday",
    status: "Scheduled",
  },
];
