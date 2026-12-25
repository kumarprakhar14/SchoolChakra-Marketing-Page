export type ResourceCategory =
  | 'All'
  | 'School Administration'
  | 'Attendance & Academics'
  | 'Fee & Financial Management'
  | 'Digital Transformation'
  | 'School Technology';

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'All',
  'School Administration',
  'Attendance & Academics',
  'Fee & Financial Management',
  'Digital Transformation',
  'School Technology',
];

export interface ResourceListItem {
  lead?: string;
  text: string;
}

export type ResourceContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'bullets'; items: ResourceListItem[] }
  | { type: 'ordered'; items: ResourceListItem[] }
  | { type: 'checklist'; items: string[] }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] };

export interface ResourceSection {
  id: string;
  heading: string;
  blocks: ResourceContentBlock[];
}

export interface ResourceCta {
  heading: string;
  body: string;
}

export interface ResourceFaqItem {
  question: string;
  answer: string;
}

export interface ResourceRelatedLink {
  label: string;
  description: string;
  to: string;
  kind: 'Module' | 'Solution' | 'Guide' | 'Help Center';
}

export interface ResourceItem {
  id: string;
  slug: string;
  category: Exclude<ResourceCategory, 'All'>;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  status: 'upcoming' | 'published';
  publishedAt?: string;
  readingTime: string;
  readingMinutes: number;
  isHowTo?: boolean;
  about: string[];
  keywords: string[];
  intro: string[];
  sections: ResourceSection[];
  faqs: ResourceFaqItem[];
  relatedLinks: ResourceRelatedLink[];
  cta: ResourceCta;
}

/**
 * Published editorial guides for the /resources route.
 * Source: docs/resources/article-1-6.md
 */
export const RESOURCE_ITEMS: ResourceItem[] = [
  {
    id: 'reduce-errors-school-fee-management',
    slug: 'reduce-errors-school-fee-management',
    category: 'Fee & Financial Management',
    publishedAt: '2026-11-20',
    title: 'How to Reduce Errors in School Fee Management',
    seoTitle: 'How to Reduce Errors in School Fee Management | SchoolChakra',
    seoDescription:
      'Stop school fee reconciliation errors with structured digital invoices, payment mode tracking, UPI UTR verification, and 1-tap PDF receipts for Indian schools.',
    excerpt:
      'Structured invoicing, clear payment mode tracking, and verifying UPI UTR references before issuing receipts.',
    status: 'published',
    readingTime: '2-3 min read',
    readingMinutes: 3,
    isHowTo: true,
    about: [
      'School fee management software',
      'UPI UTR verification for schools',
      'Digital PDF fee receipts',
      'School fee reconciliation',
      'School ERP software India',
    ],
    keywords: [
      'how to reduce errors in school fee management',
      'school fee management software',
      'school fee management system India',
      'school fee reconciliation',
      'UPI fee collection for schools',
      'verify UPI UTR reference school fees',
      'prevent fake UPI payment screenshots',
      'digital fee receipt PDF school',
      'structured school invoicing',
      'partial fee payment tracking',
      'school accounts management software',
      'overdue school fee tracking',
      'school fee register vs ERP',
      'online school fee tracking software',
      'CBSE school fee management software',
    ],
    intro: [
      'Managing school fees with paper registers and Excel sheets often leads to small mistakes that become big headaches. A missed entry, a wrong student ID, or an unverified UPI screenshot can cause hours of confusion during monthly reconciliation.',
      'Here is a simple, practical way to eliminate fee errors in your school office.',
    ],
    sections: [
      {
        id: 'structured-digital-invoices',
        heading: '1. Use Structured Digital Invoices Instead of Manual Totals',
        blocks: [
          {
            type: 'paragraph',
            text: 'When fees are calculated manually, discounts, late fines, and partial payments are easy to miscalculate.',
          },
          {
            type: 'paragraph',
            text: 'With structured invoicing:',
          },
          {
            type: 'bullets',
            items: [
              {
                text: 'Every student gets a clear, itemized bill (Tuition, Transport, Exam, etc.).',
              },
              {
                text: 'Balances update automatically when a partial payment is made.',
              },
              {
                text: 'Overdue accounts are flagged automatically — no manual highlighting needed.',
              },
            ],
          },
        ],
      },
      {
        id: 'separate-payment-modes',
        heading: '2. Separate Payment Modes Clearly',
        blocks: [
          {
            type: 'paragraph',
            text: 'Mixing Cash, UPI, Bank Transfer, and Cheque entries into one column makes end-of-day tallying stressful.',
          },
          {
            type: 'paragraph',
            text: "Always record the exact payment mode for every transaction. This lets your accountant match the day's cash drawer against cash receipts and match bank statements against online/UPI receipts in minutes.",
          },
        ],
      },
      {
        id: 'verify-upi-utr-references',
        heading: '3. Always Verify UPI UTR References Before Issuing Receipts',
        blocks: [
          {
            type: 'paragraph',
            text: 'Fake or duplicate payment screenshots are a growing problem. Before marking any online fee as Paid:',
          },
          {
            type: 'ordered',
            items: [
              {
                text: "Check the 12-digit UTR / Reference Number on the parent's payment confirmation.",
              },
              {
                text: 'Match that UTR against your school bank statement or verification queue.',
              },
              {
                text: 'Approve and issue the official receipt only after verification.',
              },
            ],
          },
        ],
      },
      {
        id: 'issue-digital-pdf-receipts',
        heading: '4. Issue 1-Tap Digital PDF Receipts',
        blocks: [
          {
            type: 'paragraph',
            text: 'Handwritten carbon-copy receipts take time, fade over time, and are easy to lose.',
          },
          {
            type: 'paragraph',
            text: 'Generating an instant digital PDF receipt gives both the school and the parent a permanent, tamper-proof record showing Invoice Number, Date, Paid Amount, and Balance Due (₹0.00).',
          },
        ],
      },
      {
        id: 'manual-registers-vs-structured-fee-erp',
        heading: 'Manual Registers vs. Structured Fee ERP',
        blocks: [
          {
            type: 'table',
            caption:
              'Comparison of paper registers and Excel sheets versus structured School Chakra Fee ERP across calculation, UPI tracking, receipts, and overdue follow-ups.',
            headers: ['Area', 'Paper / Excel', 'School Chakra ERP'],
            rows: [
              [
                'Fee Calculation',
                'Manual totals, prone to errors',
                'Auto-calculated balances & dues',
              ],
              [
                'UPI Tracking',
                'Hard to verify screenshots',
                'Built-in UTR verification tab',
              ],
              [
                'Receipts',
                'Slow handwritten slips',
                '1-tap PDF receipts in seconds',
              ],
              [
                'Overdue Follow-ups',
                'Manual phone calls',
                'Live Pending & Overdue filters',
              ],
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'How do schools verify UPI fee payments safely?',
        answer:
          "Before marking any online fee as Paid, match the 12-digit UTR or Reference Number on the parent's payment confirmation against your school bank statement or verification queue, then approve and issue the official receipt.",
      },
      {
        question: 'Why should schools separate Cash, UPI, Bank Transfer, and Cheque entries?',
        answer:
          "Recording the exact payment mode for each transaction prevents reconciliation confusion. Your accountant can match the cash drawer against cash receipts and verify bank statements against online and UPI receipts in minutes.",
      },
      {
        question: 'What details should a digital school fee PDF receipt include?',
        answer:
          'A permanent digital PDF receipt should clearly display the Invoice Number, payment Date, Paid Amount, and remaining Balance Due (such as ₹0.00 when fully paid) so both the school and parent have a reliable record.',
      },
    ],
    relatedLinks: [
      {
        label: 'Fees & Financial Management Module',
        description:
          'Structured invoicing, UPI UTR verification, QR PDF receipts, and overdue filters.',
        to: '/features#fee-financial-management',
        kind: 'Module',
      },
      {
        label: 'Solutions for Accounts Teams',
        description:
          'See how dedicated fee desks manage collections and reconciliation cleanly.',
        to: '/solutions#accounts',
        kind: 'Solution',
      },
      {
        label: 'Accounts Help Center Guides',
        description:
          'Step-by-step guides for invoices, payments, UTR checks, and Fee Insights.',
        to: '/help/accounts',
        kind: 'Help Center',
      },
    ],
    cta: {
      heading: "Ready to Simplify Your School's Fee Collection?",
      body: 'With School Chakra, your accounts team gets structured invoicing, clean payment mode tracking, UPI verification, and instant digital receipts — plus 1-click parent tracking and 100% free AI, app, and game-building education for your students.',
    },
  },
  {
    id: 'attendance-records-beyond-spreadsheets',
    slug: 'attendance-records-beyond-spreadsheets',
    category: 'Attendance & Academics',
    publishedAt: '2026-11-15',
    title: 'Why Attendance Records Need More Than a Spreadsheet',
    seoTitle: 'School Attendance Management Beyond Spreadsheets | SchoolChakra',
    seoDescription:
      'Replace fragile Excel attendance sheets with draft-and-lock workflows, automatic working-day sync, and real-time below-75% low-attendance alerts.',
    excerpt:
      'Preventing accidental register changes with draft-and-lock workflows, working-day calculations, and low-attendance alerts.',
    status: 'published',
    readingTime: '2-3 min read',
    readingMinutes: 3,
    isHowTo: false,
    about: [
      'School attendance management software',
      'Draft-and-lock attendance workflow',
      'Academic calendar working days',
      'Low attendance alerts below 75%',
      'Mobile attendance for teachers',
    ],
    keywords: [
      'why attendance records need more than a spreadsheet',
      'school attendance management software',
      'student attendance management system India',
      'online student attendance software',
      'digital attendance register for schools',
      'Excel attendance sheet vs school ERP',
      'draft and lock attendance workflow',
      'automatic working day calculation attendance',
      'below 75 percent attendance alert school',
      'low attendance watchlist software',
      'mobile attendance app for teachers',
      'replace paper attendance registers',
      'school attendance tracking software',
      'academic calendar synced attendance',
      'CBSE attendance percentage calculation',
    ],
    intro: [
      "Spreadsheets are great for basic lists, but they were never built for daily school attendance. One accidental keystroke can overwrite last week's data, formulas break easily, and calculating exact monthly percentages across 10+ classes takes hours.",
      'Moving beyond spreadsheets makes daily attendance faster, safer, and far more reliable.',
    ],
    sections: [
      {
        id: 'draft-and-lock-workflows',
        heading: '1. Prevent Accidental Edits with Draft-and-Lock Workflows',
        blocks: [
          {
            type: 'paragraph',
            text: "In an open Excel sheet, anyone with file access can accidentally change an earlier date's P to A without leaving a trace.",
          },
          {
            type: 'paragraph',
            text: 'A proper attendance system uses a Draft → Lock → Final Save workflow:',
          },
          {
            type: 'bullets',
            items: [
              {
                text: 'Teachers mark attendance on their phone in seconds (Save Temp if needed).',
              },
              {
                text: 'Once verified, they tap Lock & Final Save.',
              },
              {
                text: 'Past records stay protected from accidental edits, keeping audits 100% accurate.',
              },
            ],
          },
        ],
      },
      {
        id: 'automate-working-day-calculations',
        heading: '2. Automate Working-Day Calculations',
        blocks: [
          {
            type: 'paragraph',
            text: 'Manually counting how many days the school was open each month — minus Sundays, festivals, and sudden holidays — causes mismatched attendance percentages on report cards.',
          },
          {
            type: 'paragraph',
            text: 'When your attendance connects directly to your Academic Calendar, working days are calculated automatically. Teachers never have to count dates by hand.',
          },
        ],
      },
      {
        id: 'catch-low-attendance-early',
        heading: '3. Catch Low Attendance Early (Below 75%)',
        blocks: [
          {
            type: 'paragraph',
            text: 'By the time a spreadsheet reveals that a student has missed 12 days in a month, it is already too late.',
          },
          {
            type: 'paragraph',
            text: 'Automated Attendance Insights instantly highlight:',
          },
          {
            type: 'bullets',
            items: [
              {
                text: "Today's missing classes (so the principal knows which classes haven't submitted attendance yet).",
              },
              {
                text: 'Top Attendance students and Low Attendance (Below 75%) watchlists in real time.',
              },
            ],
          },
        ],
      },
      {
        id: 'keep-parents-informed',
        heading: '4. Keep Parents Informed Without Extra Calls',
        blocks: [
          {
            type: 'paragraph',
            text: 'Parents naturally worry about whether their child reached school safely. Digital attendance lets schools keep attendance records live and transparent, reducing morning front-desk inquiry calls.',
          },
        ],
      },
      {
        id: 'spreadsheet-vs-school-chakra-attendance',
        heading: 'Spreadsheet vs. School Chakra Attendance',
        blocks: [
          {
            type: 'table',
            caption:
              'Comparison of spreadsheet and paper attendance registers versus School Chakra ERP across roll-call speed, data safety, working days, and low-attendance alerts.',
            headers: ['Feature', 'Spreadsheet / Register', 'School Chakra ERP'],
            rows: [
              [
                'Daily Roll Call',
                '15+ mins per class',
                'Under 1 minute on mobile',
              ],
              [
                'Data Safety',
                'Easy to overwrite by mistake',
                'Protected Lock & Final Save',
              ],
              [
                'Working Days',
                'Counted manually',
                'Auto-synced with Academic Calendar',
              ],
              [
                'Low-Attendance Alerts',
                'Found at month-end',
                'Instant Below-75% watchlist',
              ],
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'How does a Draft, Lock, and Final Save attendance workflow prevent errors?',
        answer:
          'Teachers can save a temporary draft while taking roll call, review entries, and then tap Lock & Final Save. Once finalized, historical attendance stays protected from accidental edits in contrast to open Excel sheets.',
      },
      {
        question: 'How are monthly school working days calculated automatically?',
        answer:
          'When attendance syncs directly with the Academic Calendar, Sundays, festivals, and declared holidays are excluded automatically so teachers never need to count open school days manually for report cards.',
      },
      {
        question: 'How do principals spot missing or low attendance in real time?',
        answer:
          "Automated Attendance Insights display today's unsubmitted classes alongside real-time Top Attendance lists and Below-75% watchlists without waiting until the end of the month.",
      },
    ],
    relatedLinks: [
      {
        label: 'Attendance Management Module',
        description:
          'Explore Draft, Lock, Final Save registers, calendar sync, and <75% alerts.',
        to: '/features#attendance-management',
        kind: 'Module',
      },
      {
        label: 'Solutions for Teachers',
        description:
          'Fast, scoped mobile attendance registers, timetables, and assignments.',
        to: '/solutions#teacher',
        kind: 'Solution',
      },
      {
        label: 'Teacher Help Center Guides',
        description:
          'Step-by-step instructions for marking, locking, and reviewing attendance.',
        to: '/help/teacher',
        kind: 'Help Center',
      },
    ],
    cta: {
      heading: "Upgrade Your School's Daily Attendance",
      body: 'School Chakra gives teachers 1-tap mobile attendance, gives principals live class-by-class visibility, and includes 100% free AI, app, and game-building courses for every student at partner schools.',
    },
  },
  {
    id: 'excel-to-school-management-system',
    slug: 'excel-to-school-management-system',
    category: 'Digital Transformation',
    publishedAt: '2026-11-10',
    title: 'Moving from Excel to a School Management System',
    seoTitle: 'Moving from Excel to a School Management System | SchoolChakra',
    seoDescription:
      'Step-by-step guide to migrating school data from Excel to a school ERP: clean student rosters, map classes, set up roles, and run bulk CSV imports.',
    excerpt:
      'Key preparation steps for consolidating scattered student rosters, attendance logs, and fee sheets before migrating to a unified platform.',
    status: 'published',
    readingTime: '2-3 min read',
    readingMinutes: 3,
    isHowTo: true,
    about: [
      'School ERP data migration',
      'Digital transformation in schools',
      'Bulk CSV import for schools',
      'Unified school management system',
      'School administration digitization',
    ],
    keywords: [
      'moving from Excel to a school management system',
      'migrate school data from Excel to ERP',
      'school ERP data migration guide',
      'how to digitize school operations',
      'school digital transformation India',
      'replace Excel sheets with school software',
      'bulk CSV import school management system',
      'school Excel import template',
      'consolidate student fee attendance records',
      'school management system onboarding steps',
      'paperless school administration system',
      'clean school Excel data before import',
      'school ERP migration checklist',
      'cloud based school ERP India',
      'single source of truth school software',
    ],
    intro: [
      "Most schools start with Excel because it feels familiar. Over time, however, student lists sit on one computer, fee records on the accountant's laptop, and attendance in paper registers. When data lives in different places, errors and delays are guaranteed.",
      'Moving to a unified School Management System (ERP) does not have to be complicated if you prepare properly.',
    ],
    sections: [
      {
        id: 'gather-existing-files',
        heading: 'Step 1: Gather Your Existing Files in One Place',
        blocks: [
          {
            type: 'paragraph',
            text: 'Before importing anything, collect your three core datasets:',
          },
          {
            type: 'ordered',
            items: [
              {
                lead: 'Student Roster:',
                text: 'Names, admission/ERP IDs, classes, sections, and parent phone numbers.',
              },
              {
                lead: 'Staff & Teacher List:',
                text: 'Teacher names, subjects/roles, and contact details.',
              },
              {
                lead: 'Fee Records:',
                text: 'Total billed amount, paid amount, and pending balance per student.',
              },
            ],
          },
        ],
      },
      {
        id: 'clean-up-duplicates',
        heading: 'Step 2: Clean Up Duplicates and Missing Fields',
        blocks: [
          {
            type: 'paragraph',
            text: 'Take 30 minutes to fix small inconsistencies in your Excel sheets:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Remove duplicate student rows.' },
              {
                text: 'Make sure class names are uniform (for example, use Class 10 everywhere instead of mixing 10, X, and 10th).',
              },
              {
                text: 'Fill in missing parent mobile numbers or admission IDs so every record connects cleanly.',
              },
            ],
          },
        ],
      },
      {
        id: 'set-up-classes-and-calendar',
        heading: 'Step 3: Set Up Your Classes and Academic Calendar First',
        blocks: [
          {
            type: 'paragraph',
            text: 'Before uploading students, set up the basic structure inside your ERP:',
          },
          {
            type: 'bullets',
            items: [
              {
                text: 'Create your Classes and Sections (e.g., Class 1-10, Sections A & B).',
              },
              {
                text: 'Mark your Working Days and Holidays in the Academic Calendar.',
              },
              {
                text: 'Define your User Roles (Admin, Accounts, Teacher, Student) so everyone only sees what they need.',
              },
            ],
          },
        ],
      },
      {
        id: 'bulk-csv-excel-import-templates',
        heading: 'Step 4: Use Bulk CSV/Excel Import Templates',
        blocks: [
          {
            type: 'paragraph',
            text: "You do not need to type hundreds of students one by one. Download the ERP's ready-made CSV/Excel Template, paste your cleaned columns into it, and upload. A good system validates every row and flags mistakes before saving.",
          },
        ],
      },
      {
        id: 'why-schools-make-the-switch',
        heading: 'Why Schools Make the Switch',
        blocks: [
          {
            type: 'bullets',
            items: [
              {
                lead: 'One Single Source of Truth:',
                text: 'Admissions, attendance, fees, and reports stay synced.',
              },
              {
                lead: 'Zero Lost Data:',
                text: 'Cloud backups replace fragile local spreadsheets.',
              },
              {
                lead: 'Faster Daily Operations:',
                text: 'Principals see live school health on one dashboard in seconds.',
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which Excel files should a school prepare before migrating to an ERP?',
        answer:
          'Gather three core datasets first: your Student Roster (names, admission/ERP IDs, classes, sections, parent phone numbers), your Staff & Teacher List, and your Fee Records (total billed, paid, and pending balance per student).',
      },
      {
        question: 'Do schools need to type every student manually into the new system?',
        answer:
          "No. Use the ERP's ready-made bulk CSV/Excel import template, paste your cleaned columns into it, and upload. Validation flags formatting issues before saving.",
      },
      {
        question: 'Should classes and holidays be created before importing students?',
        answer:
          'Yes. Create your Classes and Sections, mark Working Days and Holidays in the Academic Calendar, and define User Roles (Admin, Accounts, Teacher, Student) before uploading your student records.',
      },
    ],
    relatedLinks: [
      {
        label: 'Getting Started & Onboarding Guide',
        description:
          'Review the 4-day assisted go-live flow and migration preparation checklist.',
        to: '/getting-started',
        kind: 'Guide',
      },
      {
        label: 'Founding School Pilot Program',
        description:
          'Get guided CSV migration support and explore SchoolChakra free of cost.',
        to: '/pilot-program',
        kind: 'Guide',
      },
      {
        label: 'School Admin Help Center Guides',
        description:
          'Walkthroughs for classes, bulk imports, role setup, and academic calendars.',
        to: '/help/school-admin',
        kind: 'Help Center',
      },
    ],
    cta: {
      heading: 'Ready to Move Beyond Excel?',
      body: 'School Chakra offers a guided Bulk Data Import Wizard for Students, Teachers, and Fee Records plus 1-click parent tracking and 100% free AI & coding education for partner school students.',
    },
  },
  {
    id: 'checklist-digitizing-student-records',
    slug: 'checklist-digitizing-student-records',
    category: 'School Administration',
    publishedAt: '2026-11-05',
    title: 'A Practical Checklist for Digitizing Student Records',
    seoTitle: 'Checklist for Digitizing Student Records (CSV) | SchoolChakra',
    seoDescription:
      'Use this practical CSV import checklist to standardize student admission IDs, class-section mappings, 10-digit parent numbers, and YYYY-MM-DD dates.',
    excerpt:
      'How to standardize student identifiers, class-section mappings, and contact details so CSV imports validate cleanly.',
    status: 'published',
    readingTime: '2-3 min read',
    readingMinutes: 3,
    isHowTo: true,
    about: [
      'Student record digitization',
      'School CSV import checklist',
      'Unique ERP and admission IDs',
      'Class and section mapping',
      'Student data formatting standards',
    ],
    keywords: [
      'checklist for digitizing student records',
      'digitize student records school',
      'student record management software India',
      'school CSV import checklist',
      'bulk student data import formatting',
      'standardize student admission IDs ERP',
      'class and section mapping Excel school',
      'YYYY-MM-DD date format CSV import',
      'clean parent mobile numbers Excel school',
      '10 row test import school ERP',
      'paperless student records school',
      'student database management system',
      'school office digitization checklist',
      'how to manage school records digitally',
      'prevent CSV import errors school ERP',
    ],
    intro: [
      "Digitizing student records is the first step toward a paperless school. When done cleanly, searching any student's attendance, fee history, or report card takes two seconds instead of digging through dusty filing cabinets.",
      'Use this practical checklist before running your CSV or Excel import so every record validates cleanly on the first try.',
    ],
    sections: [
      {
        id: 'standardize-student-identifiers',
        heading: '1. Standardize Student Identifiers (ERP / Admission IDs)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Every student must have a unique ID that never changes across years.',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Avoid reusing old admission numbers.' },
              {
                text: 'Keep one consistent format (for example, 1421001, 1421002).',
              },
              {
                text: 'Check that no two students share the same ID in your spreadsheet.',
              },
            ],
          },
        ],
      },
      {
        id: 'clean-up-class-section-mappings',
        heading: '2. Clean Up Class & Section Mappings',
        blocks: [
          {
            type: 'paragraph',
            text: 'Computers read `10-A`, `10 A`, and `Class 10 Sec A` as three different things. Before importing:',
          },
          {
            type: 'bullets',
            items: [
              {
                text: 'Pick one exact format for Class (e.g., `10`) and one column for Section (e.g., `A`).',
              },
              {
                text: "Confirm that every Class and Section in your Excel sheet already exists in your ERP's Academics setup.",
              },
            ],
          },
        ],
      },
      {
        id: 'verify-parent-contact-details',
        heading: '3. Verify Parent Contact Details & Formatting',
        blocks: [
          {
            type: 'paragraph',
            text: 'Clean contact records make parent communication effortless:',
          },
          {
            type: 'bullets',
            items: [
              {
                text: 'Ensure all mobile numbers are 10 digits without extra spaces, dashes, or text notes like "Father no." inside the number cell.',
              },
              {
                text: 'Double-check parent names and email addresses for typos.',
              },
            ],
          },
        ],
      },
      {
        id: 'format-dates-consistently',
        heading: '4. Format Dates Consistently',
        blocks: [
          {
            type: 'paragraph',
            text: 'Mixed date formats (`14/12/2026` vs. `12-14-26` vs. `Dec 14`) are the #1 reason bulk imports fail.',
          },
          {
            type: 'bullets',
            items: [
              {
                text: 'Format all Date of Birth and Admission Date columns uniformly (such as `YYYY-MM-DD`).',
              },
            ],
          },
        ],
      },
      {
        id: 'ten-row-test-import',
        heading: '5. Do a 10-Row Test Import First',
        blocks: [
          {
            type: 'paragraph',
            text: 'Instead of uploading 500 students at once:',
          },
          {
            type: 'ordered',
            items: [
              { text: 'Upload a small batch of 5 to 10 students first.' },
              {
                text: 'Check how their profiles, class mappings, and fee summaries look.',
              },
              {
                text: 'Once confirmed, upload the remaining rows in seconds.',
              },
            ],
          },
        ],
      },
      {
        id: 'quick-pre-import-checklist',
        heading: 'Quick Pre-Import Checklist',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Unique ERP / Admission ID for every student',
              'Exact matching Class & Section names',
              'Clean 10-digit parent mobile numbers',
              'Uniform date format (`YYYY-MM-DD`)',
              'No blank required rows or merged cells',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the most common reason bulk student CSV imports fail?',
        answer:
          'Mixed date formats (such as mixing 14/12/2026, 12-14-26, and Dec 14) are the #1 reason bulk imports fail. Standardize all Date of Birth and Admission Date columns to one uniform format like YYYY-MM-DD.',
      },
      {
        question: 'How should Class and Section values be formatted for school ERP import?',
        answer:
          'Keep Class and Section in separate, consistent columns (for example, 10 and A) and make sure each Class and Section already exists inside your ERP Academics setup before importing.',
      },
      {
        question: 'Why run a 5 to 10 row test import before uploading the full school?',
        answer:
          'Testing with a small batch lets you verify how student profiles, class mappings, and fee summaries render before committing hundreds of rows at once.',
      },
    ],
    relatedLinks: [
      {
        label: 'Student & User Management Module',
        description:
          'Unique ERP IDs, role-scoped profiles, and clean student lifecycle tracking.',
        to: '/features#student-user-management',
        kind: 'Module',
      },
      {
        label: 'Getting Started Checklist',
        description:
          'Prepare your school files and run guided imports in days.',
        to: '/getting-started',
        kind: 'Guide',
      },
      {
        label: 'School Admin Help Center Guides',
        description:
          'Detailed help for CSV import templates, users, and record validation.',
        to: '/help/school-admin',
        kind: 'Help Center',
      },
    ],
    cta: {
      heading: 'Digitize Your School in Minutes',
      body: "With School Chakra's Bulk Data Import, you can download clean templates, validate student records automatically, and unlock 1-click parent tracking plus 100% free student AI learning.",
    },
  },
  {
    id: 'preparing-school-new-academic-year',
    slug: 'preparing-school-new-academic-year',
    category: 'School Administration',
    publishedAt: '2026-11-01',
    title: 'Preparing Your School for a New Academic Year',
    seoTitle: 'Preparing Your School for a New Academic Year | SchoolChakra',
    seoDescription:
      'A 5-step digital readiness plan for a new school session: promote students, map subjects, lock academic calendars, build clash-free timetables & fees.',
    excerpt:
      'Structuring classes, sections, subject codes, academic calendars, and clash-free weekly timetables before term starts.',
    status: 'published',
    readingTime: '2-3 min read',
    readingMinutes: 3,
    isHowTo: true,
    about: [
      'New academic year school planning',
      'Student promotions and class sections',
      'Academic calendar setup',
      'Clash-free school timetable builder',
      'School fee structures and notices',
    ],
    keywords: [
      'preparing your school for a new academic year',
      'new academic session checklist school India',
      'school timetable management software',
      'clash-free weekly timetable school',
      'academic calendar management software',
      'student promotion checklist school ERP',
      'subject and teacher mapping school',
      'class section management software',
      'school fee structure setup new year',
      'school welcome notice announcement',
      'school administration planning guide',
      'school academic management software',
      'teacher timetable management software',
      'avoid timetable double booking school',
      'CBSE new session readiness checklist',
    ],
    intro: [
      'The first two weeks of a new academic session often feel chaotic: timetable clashes, missing subject teachers, unorganized class lists, and confusion over holidays. A little digital structure before Day 1 saves weeks of stress for principals and teachers.',
      'Here is a simple 5-step plan to get your school ready before the bell rings.',
    ],
    sections: [
      {
        id: 'finalize-classes-sections-promotions',
        heading: '1. Finalize Classes, Sections & Student Promotions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Start by updating your academic structure:',
          },
          {
            type: 'bullets',
            items: [
              {
                text: 'Archive passed-out batches and promote existing students to their next grade.',
              },
              {
                text: 'Create new sections early if admissions have grown.',
              },
              {
                text: 'Import newly admitted students using a bulk template so teachers have full rosters on Day 1.',
              },
            ],
          },
        ],
      },
      {
        id: 'map-subject-codes-and-teachers',
        heading: '2. Map Subject Codes & Teachers Clearly',
        blocks: [
          {
            type: 'paragraph',
            text: 'Before making a timetable, make sure every class has its subjects and assigned teachers clearly mapped:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'List core and elective subjects cleanly.' },
              {
                text: 'Assign primary class teachers (who will handle daily attendance) and subject teachers.',
              },
            ],
          },
        ],
      },
      {
        id: 'lock-academic-calendar-early',
        heading: '3. Lock Your Academic Calendar Early',
        blocks: [
          {
            type: 'paragraph',
            text: 'Publishing your Academic Calendar at the start of the year avoids confusion for both staff and parents:',
          },
          {
            type: 'bullets',
            items: [
              {
                text: 'Set default weekly working days (e.g., Monday to Saturday) and Sunday off.',
              },
              {
                text: 'Add planned gazetted holidays, exam weeks, and vacation overrides ahead of time.',
              },
            ],
          },
        ],
      },
      {
        id: 'build-clash-free-weekly-timetable',
        heading: '4. Build a Clash-Free Weekly Timetable',
        blocks: [
          {
            type: 'paragraph',
            text: 'Manual paper timetables often double-book a teacher into two classrooms at the same time.',
          },
          {
            type: 'paragraph',
            text: 'Using a digital Class View & Teacher View Timetable lets you:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Set standard period timings and lunch breaks once.' },
              {
                text: 'Assign teachers per period while instantly spotting any schedule overlaps.',
              },
            ],
          },
        ],
      },
      {
        id: 'fee-structures-and-announcements',
        heading: '5. Set Up Fee Structures & Announcements',
        blocks: [
          {
            type: 'paragraph',
            text: 'Configure your annual/monthly fee rules before invoices go out, and publish a clear Welcome & Schedule Notice on your school notice board so staff and parents start the year aligned.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'How do schools avoid double-booking teachers in a new session timetable?',
        answer:
          'A digital Class View and Teacher View timetable lets you set period timings and lunch breaks once, then assign teachers per period while immediately highlighting any schedule overlaps.',
      },
      {
        question: 'What should be configured in the Academic Calendar before Day 1?',
        answer:
          'Define default weekly working days (such as Monday to Saturday), weekly offs, planned gazetted holidays, exam weeks, and vacation overrides ahead of time so staff, parents, and attendance percentages stay aligned.',
      },
      {
        question: 'What order should schools follow to prepare for a new academic year?',
        answer:
          'Start with class sections and student promotions, map subjects and assigned teachers, lock the Academic Calendar, build a clash-free weekly timetable, and finish by setting fee structures and publishing a welcome notice.',
      },
    ],
    relatedLinks: [
      {
        label: 'Academics & Timetables Module',
        description:
          'Classes, sections, subject mapping, calendar overrides, and conflict-free timetables.',
        to: '/features#academic-management',
        kind: 'Module',
      },
      {
        label: 'Solutions for School Administrators',
        description:
          'Manage academic planning, promotions, and school-wide notices in one view.',
        to: '/solutions#admin',
        kind: 'Solution',
      },
      {
        label: 'Assignments & Notices Module',
        description:
          'Publish welcome notices and targeted announcements across roles and classes.',
        to: '/features#assignments-communication',
        kind: 'Module',
      },
    ],
    cta: {
      heading: 'Start the New Session Stress-Free',
      body: 'School Chakra brings Classes, Academic Calendar, Clash-Free Timetables, Fees, Attendance, and Notices into one simple dashboard — plus 100% free AI, app, and game-building education for your students.',
    },
  },
  {
    id: 'considerations-choosing-school-erp',
    slug: 'considerations-choosing-school-erp',
    category: 'School Technology',
    publishedAt: '2026-10-25',
    title: 'What to Consider Before Choosing a School ERP',
    seoTitle: 'What to Consider Before Choosing a School ERP | SchoolChakra',
    seoDescription:
      'A practical buyer guide for principals and school owners evaluating school ERP software: role separation, mobile usability, data ownership & clarity.',
    excerpt:
      'Evaluating role separation, data ownership, migration support, and operational clarity for administrators, teachers, students, and accounts teams.',
    status: 'published',
    readingTime: '2-3 min read',
    readingMinutes: 3,
    isHowTo: false,
    about: [
      'School ERP software evaluation',
      'Role-based access control for schools',
      'Mobile usability for teachers',
      'School data ownership and export',
      'School operations dashboard clarity',
    ],
    keywords: [
      'what to consider before choosing a school ERP',
      'how to choose school management software',
      'best school ERP software in India',
      'school ERP buying guide India',
      'school ERP software comparison checklist',
      'school ERP for private schools',
      'school ERP for small schools India',
      'role-based school management software',
      'mobile friendly school ERP for teachers',
      'school ERP data ownership and export',
      'school management dashboard clarity',
      'evaluate school software before buying',
      'school ERP migration support',
      'CBSE ICSE school ERP selection',
      'school management software demo checklist',
    ],
    intro: [
      'Many school software tools look impressive in a sales demo, only to feel confusing for teachers and accountants in daily use. Choosing the right School ERP is not about having 100 complicated buttons — it is about clarity, security, and ease of use.',
      'Here are the 5 most important things every school owner and principal should check before deciding.',
    ],
    sections: [
      {
        id: 'clear-role-separation',
        heading: '1. Clear Role Separation',
        blocks: [
          {
            type: 'paragraph',
            text: "Not every staff member should see sensitive school finances or edit everyone's records. Check that the ERP cleanly separates:",
          },
          {
            type: 'bullets',
            items: [
              {
                lead: 'Admin / Principal:',
                text: 'Full school overview, analytics, and settings.',
              },
              {
                lead: 'Accounts:',
                text: 'Fee collection, verification, and receipts only.',
              },
              {
                lead: 'Teachers:',
                text: 'Daily attendance, class schedules, and marks.',
              },
              {
                lead: 'Parents / Students:',
                text: 'Their own attendance, fees, notices, and performance.',
              },
            ],
          },
        ],
      },
      {
        id: 'true-mobile-usability',
        heading: '2. True Mobile Usability for Teachers',
        blocks: [
          {
            type: 'paragraph',
            text: 'Teachers rarely sit at a desktop computer during morning assembly. If marking attendance takes 10 clicks on a tiny desktop-only screen, teachers will go back to paper registers. Test how fast a teacher can mark attendance on a normal smartphone.',
          },
        ],
      },
      {
        id: 'easy-data-migration-ownership',
        heading: '3. Easy Data Migration & Ownership',
        blocks: [
          {
            type: 'paragraph',
            text: 'Ask two key questions before signing up:',
          },
          {
            type: 'bullets',
            items: [
              {
                text: '"Can we easily import our existing Excel student and fee sheets?"',
              },
              {
                text: '"Do we always own our data, with easy exports whenever we need them?"',
              },
            ],
          },
          {
            type: 'paragraph',
            text: "Avoid systems that lock your school's records inside proprietary formats.",
          },
        ],
      },
      {
        id: 'operational-clarity-over-clutter',
        heading: '4. Operational Clarity Over Clutter',
        blocks: [
          {
            type: 'paragraph',
            text: 'A good dashboard should tell a principal in 5 seconds:',
          },
          {
            type: 'bullets',
            items: [
              {
                text: 'How many students and teachers are active today?',
              },
              {
                text: 'Which classes have not marked attendance yet?',
              },
              {
                text: 'How much fee is collected vs. pending?',
              },
            ],
          },
        ],
      },
      {
        id: 'extra-value-students-parents',
        heading: '5. Extra Value for Students & Parents',
        blocks: [
          {
            type: 'paragraph',
            text: 'Modern ERPs should do more than just back-office accounting. Look for platforms that actively help parents stay connected and prepare students for the future.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Why is role separation essential in a school ERP?',
        answer:
          'Clear role separation protects sensitive financial and student records. Principals get full visibility, Accounts handles fees and receipts only, Teachers manage attendance, schedules, and marks, and Parents/Students view only their own data.',
      },
      {
        question: 'What data ownership questions should schools ask before signing up?',
        answer:
          'Ask whether you can easily import existing Excel student and fee sheets, and confirm that your school always owns its records with simple exports whenever needed rather than being locked into proprietary formats.',
      },
      {
        question: 'What should a principal see on a school ERP dashboard within 5 seconds?',
        answer:
          'A clear dashboard should immediately show how many students and teachers are active today, which classes have not marked attendance yet, and how much fee has been collected versus pending.',
      },
    ],
    relatedLinks: [
      {
        label: 'Security & Data Ownership',
        description:
          'Review multi-tenant isolation, role boundaries, and one-click export safeguards.',
        to: '/security',
        kind: 'Guide',
      },
      {
        label: 'Interactive Demo Workspace',
        description:
          'Explore Admin, Teacher, Accounts, and Student views across sample schools.',
        to: '/demo',
        kind: 'Guide',
      },
      {
        label: 'Pricing & Founding Pilot',
        description:
          'Learn about the free Founding School Pilot Program with zero setup fees.',
        to: '/pricing',
        kind: 'Guide',
      },
    ],
    cta: {
      heading: 'Why Schools Choose School Chakra',
      body: 'School Chakra combines clean, mobile-friendly School ERP operations (Fees, Attendance, Reports, Timetable, Bulk Import) with 1-click parent tracking and 100% free AI, app, and game-building education for every student at partner schools.',
    },
  },
];

export const PUBLISHED_RESOURCES = RESOURCE_ITEMS.filter(
  (item) => item.status === 'published'
);

export function getResourceBySlug(slug: string): ResourceItem | undefined {
  return PUBLISHED_RESOURCES.find((item) => item.slug === slug);
}

export function getAdjacentResources(slug: string): {
  prev: ResourceItem | null;
  next: ResourceItem | null;
} {
  const index = PUBLISHED_RESOURCES.findIndex((item) => item.slug === slug);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: index > 0 ? PUBLISHED_RESOURCES[index - 1] : null,
    next:
      index < PUBLISHED_RESOURCES.length - 1
        ? PUBLISHED_RESOURCES[index + 1]
        : null,
  };
}

export function getRelatedResources(
  article: ResourceItem,
  limit = 2
): ResourceItem[] {
  const sameCategory = PUBLISHED_RESOURCES.filter(
    (item) => item.slug !== article.slug && item.category === article.category
  );
  const otherCategories = PUBLISHED_RESOURCES.filter(
    (item) => item.slug !== article.slug && item.category !== article.category
  );
  return [...sameCategory, ...otherCategories].slice(0, limit);
}
