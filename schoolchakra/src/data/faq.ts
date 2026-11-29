import type { HelpCategorySlug, HelpRoleTag } from './help-center';

export type FaqCategoryId = HelpCategorySlug | 'pilot-pricing';

export interface FaqCategoryMeta {
  id: FaqCategoryId;
  title: string;
  shortTitle: string;
  description: string;
  guideLink?: {
    label: string;
    to: string;
  };
}

export interface FaqEntry {
  id: string;
  category: FaqCategoryId;
  audience: HelpRoleTag | 'Prospective Schools';
  question: string;
  answer: string;
  keywords: string[];
  articleRef?: {
    category: HelpCategorySlug;
    slug: string;
    title: string;
  };
  relatedLink?: {
    label: string;
    to: string;
  };
}

export const FAQ_CATEGORIES: FaqCategoryMeta[] = [
  {
    id: 'getting-started',
    title: 'Getting Started & Navigation',
    shortTitle: 'Getting Started',
    description:
      'Role workspaces, logging in with ERP IDs, rate limits, and finding tools in the sidebar and top bar.',
    guideLink: { label: 'Open Getting Started Guide', to: '/help/getting-started' },
  },
  {
    id: 'school-admin',
    title: 'School Administration',
    shortTitle: 'School Admin',
    description:
      'Setup Mode, school branding & UPI settings, academic calendar, user lifecycle, CSV imports, classes, timetables, notices, and reports.',
    guideLink: { label: 'Open School Admin Guide', to: '/help/school-admin' },
  },
  {
    id: 'teacher',
    title: 'Teacher Workflows',
    shortTitle: 'Teacher',
    description:
      'Posting notices, viewing weekly timetables, assigned class rosters, marking/locking/finalizing attendance, and assignments.',
    guideLink: { label: 'Open Teacher Guide', to: '/help/teacher' },
  },
  {
    id: 'student',
    title: 'Student Portal & Payments',
    shortTitle: 'Student',
    description:
      'Daily attendance status, enrolled subjects, timetable, homework submission, fee PDFs, and paying via UPI with UTR proof.',
    guideLink: { label: 'Open Student Guide', to: '/help/student' },
  },
  {
    id: 'accounts',
    title: 'Accounts & Fee Operations',
    shortTitle: 'Accounts',
    description:
      'Accounts dashboard, searching student balances, creating invoices, recording payments, UPI verification, QR receipts, and Fee Insights.',
    guideLink: { label: 'Open Accounts Guide', to: '/help/accounts' },
  },
  {
    id: 'common-help',
    title: 'Shared Tools & Support',
    shortTitle: 'Shared Tools',
    description:
      'Global Search rules, Notification Center, My Profile permissions, signing out, and in-app bug reporting.',
    guideLink: { label: 'Open Common Help Guide', to: '/help/common-help' },
  },
  {
    id: 'pilot-pricing',
    title: 'Pilot Program, Pricing & Security',
    shortTitle: 'Pilot & Security',
    description:
      'Founding Pilot terms, upcoming subscription plans, onboarding checklist, tenant data isolation, and operational safeguards.',
    guideLink: { label: 'Explore Pilot Program', to: '/pilot-program' },
  },
];

export const ALL_FAQ_ENTRIES: FaqEntry[] = [
  // ─── GETTING STARTED (3 articles) ───────────────────────────────────────────
  {
    id: 'gs-workspaces-roles',
    category: 'getting-started',
    audience: 'All Roles',
    question: 'What workspaces are included in SchoolChakra, and how are roles separated?',
    answer:
      'SchoolChakra organizes school operations into four role-specific workspaces: School Admin (campus setup, users, bulk imports, calendar, timetables, attendance, assignments, fees, and reports), Teacher (daily attendance, personal timetable, assigned class rosters, homework assignments, and notices), Student (daily attendance status, notices, subjects, timetable, assignment submissions, and fee/UPI payments), and Accounts (financial KPIs, student fee summaries, invoicing, payment recording, UPI verification, PDF receipts, and Fee Insights). Everyone signs in on the same screen and is redirected automatically to their role workspace.',
    keywords: ['workspaces', 'roles', 'school admin', 'teacher', 'student', 'accounts', 'portal'],
    articleRef: {
      category: 'getting-started',
      slug: 'intro-to-schoolchakra',
      title: 'Introduction to SchoolChakra & Role Workspaces',
    },
  },
  {
    id: 'gs-school-branding-isolation',
    category: 'getting-started',
    audience: 'All Roles',
    question: 'Does each school see its own branding and isolated data after signing in?',
    answer:
      'Yes. Once you sign in with your ERP ID, SchoolChakra detects your school automatically, applies your school’s uploaded logo and accent theme color across menus and buttons, and keeps every student, attendance, timetable, notice, and fee record strictly isolated to your school.',
    keywords: ['branding', 'logo', 'theme', 'isolation', 'multi-tenant', 'school'],
    articleRef: {
      category: 'getting-started',
      slug: 'intro-to-schoolchakra',
      title: 'Introduction to SchoolChakra & Role Workspaces',
    },
  },
  {
    id: 'gs-first-login-erp-id',
    category: 'getting-started',
    audience: 'All Roles',
    question: 'How do I log in to SchoolChakra for the first time, and do I need a school code?',
    answer:
      'No separate school code field is required at login. Obtain your school-issued ERP ID (such as STU001 or your school code prefix plus a number) and initial password from your School Administrator, enter them on the login screen, and click Sign in. Accounts created in bulk or without a custom password start with the default onboarding password. You can also open the View User Guide button directly from the login screen before signing in.',
    keywords: ['login', 'first login', 'erp id', 'password', 'school code', 'default password'],
    articleRef: {
      category: 'getting-started',
      slug: 'logging-in',
      title: 'Logging In to Your SchoolChakra Account',
    },
  },
  {
    id: 'gs-login-rate-limit-blocked',
    category: 'getting-started',
    audience: 'All Roles',
    question: 'Why am I seeing a login attempt limit or blocked sign-in message?',
    answer:
      'For security, SchoolChakra enforces a limit of 10 login attempts per 15 minutes from the same network address; if you see "Too many login attempts", wait 15 minutes before trying again. Additionally, sign-in is blocked with an explanatory message if your account has been disabled or archived, or if your school’s subscription has expired (for Teachers, Students, and Accounts staff)—contact your School Administrator in those cases.',
    keywords: ['rate limit', 'locked out', 'disabled', 'archived', 'expired', 'too many login attempts'],
    articleRef: {
      category: 'getting-started',
      slug: 'logging-in',
      title: 'Logging In to Your SchoolChakra Account',
    },
  },
  {
    id: 'gs-layout-controls-printing',
    category: 'getting-started',
    audience: 'All Roles',
    question: 'Where do I find navigation, search, notifications, and help tools, and how does printing behave?',
    answer:
      'Every signed-in screen includes a left sidebar with your role modules (accessed via the top-left hamburger menu on mobile) and bottom utility cards for Report an Issue and User Guide, plus a sticky top header containing Global Search, the Notification Bell, and your Profile Menu. When printing pages such as reports or receipts, the sidebar and top header hide automatically so only the main content prints.',
    keywords: ['sidebar', 'header', 'mobile menu', 'user guide', 'print', 'layout', 'navigation'],
    articleRef: {
      category: 'getting-started',
      slug: 'navigating-the-workspace',
      title: 'Understanding the Application Layout',
    },
  },

  // ─── SCHOOL ADMIN (11 articles) ────────────────────────────────────────────
  {
    id: 'admin-setup-mode',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'What is Setup Mode on the School Admin Dashboard, and when does it switch to the Operational Dashboard?',
    answer:
      'When a school is brand new (0 active students, 0 teachers, and 0 classes), the Admin Dashboard opens in Setup Mode with a 5-step Campus Setup Checklist guiding you through Classes & Sections, Teachers, Students, Timetable, and your first Notice. Steps 1–3 check off automatically as records are added, and as soon as classes, teachers, or students exist, the screen transitions to the full Operational Dashboard (where the Dispatch Announcement panel also becomes available).',
    keywords: ['setup mode', 'onboarding checklist', 'admin dashboard', 'new school', 'dispatch announcement'],
    articleRef: {
      category: 'school-admin',
      slug: 'admin-dashboard',
      title: 'School Admin Dashboard & First-Time Setup',
    },
  },
  {
    id: 'admin-operational-dashboard',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'What metrics and shortcuts are displayed on the Operational Admin Dashboard?',
    answer:
      'The Operational Dashboard shows today’s date and Academic Calendar status badge, 6 live KPI cards (Students, Teachers, Classes, Attendance rate, Collected Fees, and Pending Fees), Today’s Action Center (highlighting classes awaiting attendance and pending fee records), Recent Campus Activities, Student Class Distribution bars, a 7-day Attendance Trends chart, Financial Operations progress, Dispatch Announcement, and 6 Administrative Shortcuts.',
    keywords: ['kpi cards', 'action center', 'attendance trends', 'shortcuts', 'operational dashboard'],
    articleRef: {
      category: 'school-admin',
      slug: 'admin-dashboard',
      title: 'School Admin Dashboard & First-Time Setup',
    },
  },
  {
    id: 'admin-school-settings-branding-upi',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'How do I configure our school logo, theme color, and UPI details—and what are the limits?',
    answer:
      'Open the top-right Profile Menu and choose School Settings. You can pick a Theme Color (which updates accents across the school immediately), upload a School Logo (image files must be under 2 MB), enter a School Description, and set your Merchant Name (UPI) and School UPI ID (e.g., schoolname@okaxis) so students can use Pay via UPI. Note that the registered School Name field is read-only; contact support or your onboarding coordinator to change it.',
    keywords: ['school settings', 'logo', '2 mb', 'theme color', 'upi id', 'merchant name', 'school name'],
    articleRef: {
      category: 'school-admin',
      slug: 'school-settings',
      title: 'Configuring School Branding, Logo & UPI Settings',
    },
  },
  {
    id: 'admin-academic-calendar-rules',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'How does the Academic Calendar define working days, and what restrictions apply to overrides?',
    answer:
      'By default, SchoolChakra treats Monday through Saturday as Working Days and Sunday as a Holiday. Under Academic Calendar, School Admins can click + Add Override to declare a Holiday, Vacation date range, or special Working Day (such as a working Sunday), which updates Welcome Banner status badges and Working Days counts in Attendance Insights. Start Dates cannot be in the past, overlapping date ranges are blocked, and Holiday/Vacation entries require a Reason / Occasion.',
    keywords: ['academic calendar', 'holiday', 'vacation', 'working day', 'override', 'past date', 'overlap'],
    articleRef: {
      category: 'school-admin',
      slug: 'academic-calendar',
      title: 'Managing the Academic Calendar & Holidays',
    },
  },
  {
    id: 'admin-user-creation-passwords',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'How are ERP IDs and passwords handled when creating individual users?',
    answer:
      'In Sidebar → Users → + Add User, School Admins choose a role (STUDENT, TEACHER, ACCOUNTS, or ADMIN), enter Full Name, and assign required Class/Section (for Students) or optional Designation and Assigned Sections (for Teachers). ERP IDs are auto-generated sequentially upon creation and shown in the confirmation toast. Custom passwords must be at least 6 characters; leaving the password blank assigns the default onboarding password.',
    keywords: ['add user', 'erp id', 'password', '6 characters', 'student', 'teacher', 'accounts', 'admin'],
    articleRef: {
      category: 'school-admin',
      slug: 'user-management',
      title: 'Adding & Managing Students, Teachers & Staff',
    },
  },
  {
    id: 'admin-user-disable-archive-primary',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'What is the difference between disabling and archiving a user, and can a Primary Admin be disabled?',
    answer:
      'Disabling temporarily blocks sign-in while keeping the user easy to re-enable, and Archiving marks the account inactive without deleting historical attendance, assignment, or fee records. Both archived and disabled accounts remain visible in Users so they can be restored anytime via Enable or Restore. Accounts marked Primary Admin are protected and cannot be disabled or archived.',
    keywords: ['disable', 'archive', 'restore', 'primary admin', 'historical records', 'delete user'],
    articleRef: {
      category: 'school-admin',
      slug: 'user-management',
      title: 'Adding & Managing Students, Teachers & Staff',
    },
  },
  {
    id: 'admin-bulk-import-templates',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'How does bulk import work for Students, Teachers, and Fee Records, and how are errors handled?',
    answer:
      'Under Sidebar → Data Import, School Admins can download CSV templates and upload .xlsx, .xls, or .csv files across three tabs: Students (Student Name and Class required; missing classes/sections are created automatically), Teachers (Teacher Name required, with Assigned Sections like "10-A, 10-B" or "All Sections"), and Fee Records. Student and Teacher imports use all-or-nothing validation: if any row fails, nothing is partially saved and you can click Download Error Report (CSV) to inspect exact row and field errors. Empty files are rejected.',
    keywords: ['bulk import', 'csv', 'excel', 'xlsx', 'template', 'error report', 'all-or-nothing'],
    articleRef: {
      category: 'school-admin',
      slug: 'bulk-data-import',
      title: 'Importing Students, Teachers & Fees in Bulk',
    },
  },
  {
    id: 'admin-fee-import-wizard',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'How does the Fee Import Wizard match fee rows to students?',
    answer:
      'Students must already exist in SchoolChakra before importing Fee Records. The Fee Import Wizard matches spreadsheet rows by ERP ID first (or by Student Name + Class Name + Section if ERP ID is not matched), rejects rows where Amount Paid exceeds Total Fee, and displays a Financial Reconciliation Preview (Total Fee Invoices, Total Paid, and Outstanding Balance) before you confirm and commit the records.',
    keywords: ['fee import wizard', 'reconciliation', 'erp id', 'amount paid', 'fee records'],
    articleRef: {
      category: 'school-admin',
      slug: 'bulk-data-import',
      title: 'Importing Students, Teachers & Fees in Bulk',
    },
  },
  {
    id: 'admin-classes-sections-delete',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'How do I create Classes and Sections, and why might Delete Section be blocked?',
    answer:
      'In Sidebar → Academics, click + Add Class to create a grade/class and + Add Section inside a Class card to add sections (each section row expands to show enrolled student names and ERP IDs). You cannot delete a section while students, attendance marks, assignments, or timetable entries still reference it—reassign or remove dependent records first. Note that while Classes can be renamed inline, entire Classes cannot be deleted from the UI.',
    keywords: ['classes', 'sections', 'academics', 'delete section', 'rename class', 'roster'],
    articleRef: {
      category: 'school-admin',
      slug: 'academics-classes-sections',
      title: 'Setting Up Classes, Sections & Student Rosters',
    },
  },
  {
    id: 'admin-timetable-conflicts-editing',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'How does SchoolChakra prevent timetable double-booking, and how do I edit Class View vs. Teacher View?',
    answer:
      'In Sidebar → Time Table, School Admins first create Subjects (+ Subject, with optional code) and Period time slots (+ Period). When assigning a Subject and Teacher to a Monday–Saturday cell in Class View, SchoolChakra checks if that teacher is already scheduled in that day and period; if so, a conflict toast warns you and blocks the double-booking. Note that cell editing in Class View enables only after choosing both a Class and a Section, period timings can be edited by hovering a period in the left column, subject names cannot be edited/deleted after creation, and Teacher View lets you inspect any teacher’s full schedule and Free slots.',
    keywords: ['timetable', 'double booking', 'conflict', 'class view', 'teacher view', 'subjects', 'periods'],
    articleRef: {
      category: 'school-admin',
      slug: 'timetable-management',
      title: 'Building Clash-Free Weekly Timetables',
    },
  },
  {
    id: 'admin-notices-moderation',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'How do School Admins publish targeted notices, and can they edit or delete notices created by teachers?',
    answer:
      'From the Operational Dashboard’s Dispatch Announcement card, School Admins enter a Title and Content and select Teachers, Students, and/or Accounts pills (leaving all unchecked—or selecting all three—sends the notice to Everyone). Unlike Teachers, who can only edit or delete their own notices, School Administrators can view, edit, and delete any notice across the school from the Published School Notices grid.',
    keywords: ['notices', 'dispatch announcement', 'everyone', 'edit notice', 'delete notice', 'moderation'],
    articleRef: {
      category: 'school-admin',
      slug: 'admin-notices',
      title: 'Publishing & Managing School Notices',
    },
  },
  {
    id: 'admin-attendance-assignments-access',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'Where do School Administrators access Daily Attendance and Assignments if they are not in the Admin sidebar?',
    answer:
      'Attendance and Assignments are omitted from the Admin left sidebar to keep daily navigation focused. School Admins can jump straight into pending roll call via Dashboard → Today’s Action Center → Mark Attendance → (or visit /attendance directly) to mark, unlock, or finalize attendance for any Class and Section, and can access Assignments via notifications or /assignments directly to post assignments or check View Submissions.',
    keywords: ['admin attendance', 'admin assignments', 'action center', 'sidebar', 'mark attendance'],
    articleRef: {
      category: 'school-admin',
      slug: 'admin-attendance-assignments',
      title: 'Reviewing Daily Attendance & Assignments',
    },
  },
  {
    id: 'admin-fees-access',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'Can School Administrators manage student fees, invoices, and UPI approvals directly?',
    answer:
      'Yes. School Administrators share full access to Sidebar → Fees with Accounts staff, including Student Fee Summary, Transaction History, + Add Transaction (Create Invoice and Record Payment), PDF invoice/receipt downloads, and the Verification tab for approving or rejecting student UPI submissions.',
    keywords: ['admin fees', 'invoices', 'payments', 'upi verification', 'accounts'],
    articleRef: {
      category: 'school-admin',
      slug: 'admin-fees-overview',
      title: 'Managing Student Fees, Invoices & UPI Verification',
    },
  },
  {
    id: 'admin-reports-insights-rules',
    category: 'school-admin',
    audience: 'School Admin',
    question: 'What do Attendance Insights and Fee Insights show, and why might numbers show 0 or omit invoices?',
    answer:
      'Under Sidebar → Reports, School Admins get two tabs powered by Date Range presets (Today, This Week, This Month, Last Month, This Year, or Custom Range up to 5 years) plus optional Class and Section filters. Attendance Insights shows Working Days, Total Present, Total Absent, Avg. Attendance Rate, Top 10 Attendance, and Low Attendance (Below 75%) alerts—if a filtered range contains only Sundays/holidays per your Academic Calendar, Working Days and Avg. Attendance Rate show 0. Fee Insights shows Expected Amount, Collected Amount, Outstanding, Collection Rate, Payment Methods, and Fee Defaulters—and includes only invoices that have a Due Date inside the selected range.',
    keywords: ['reports', 'attendance insights', 'fee insights', 'below 75%', 'working days', 'due date', 'defaulters'],
    articleRef: {
      category: 'school-admin',
      slug: 'reports-and-insights',
      title: 'Viewing Attendance & Fee Insights Reports',
    },
  },

  // ─── TEACHER (5 articles) ──────────────────────────────────────────────────
  {
    id: 'teacher-notices-permissions',
    category: 'teacher',
    audience: 'Teacher',
    question: 'Can teachers post announcements on their Dashboard, and which notices can they edit or delete?',
    answer:
      'Yes. From the Teacher Dashboard’s Post an Announcement card, teachers can enter a Subject title and details, select Target Audience pills (Teachers, Students, Accounts, or leave all unselected / select all three to send to Everyone), and click Publish Notice. Teachers can hover over notices they authored to Edit or Delete them, while notices published by the School Admin or other Teachers are read-only.',
    keywords: ['teacher dashboard', 'post announcement', 'publish notice', 'edit notice', 'delete notice'],
    articleRef: {
      category: 'teacher',
      slug: 'teacher-dashboard-notices',
      title: 'Teacher Dashboard & Posting Announcements',
    },
  },
  {
    id: 'teacher-timetable-view',
    category: 'teacher',
    audience: 'Teacher',
    question: 'How do teachers check their weekly teaching timetable, and what if it says "No time table found."?',
    answer:
      'Teachers open Sidebar → Time Table to view a read-only Monday–Saturday grid showing each period’s timings, Subject Name, and Class - Section (with unscheduled periods labeled Free). Because timetables are configured by the School Administrator, teachers should contact their Admin if a slot needs updating or if "No time table found." appears.',
    keywords: ['teacher timetable', 'free periods', 'no time table found', 'schedule', 'read-only'],
    articleRef: {
      category: 'teacher',
      slug: 'teacher-timetable',
      title: 'Viewing Your Weekly Teaching Timetable',
    },
  },
  {
    id: 'teacher-assigned-classes-vs-timetable',
    category: 'teacher',
    audience: 'Teacher',
    question: 'Why do some classes appear in Daily Attendance but not under Academics for teachers?',
    answer:
      'Sidebar → Academics lists only the classes and sections where you are assigned as Class Teacher (allowing you to expand each section row and view enrolled student names and ERP IDs). In contrast, Daily Attendance combines your Class Teacher sections with subject sections from your weekly timetable that are scheduled on the selected day of the week.',
    keywords: ['assigned classes', 'academics', 'class teacher', 'student roster', 'timetable classes'],
    articleRef: {
      category: 'teacher',
      slug: 'teacher-assigned-classes',
      title: 'Viewing Assigned Classes & Student Rosters',
    },
  },
  {
    id: 'teacher-attendance-lifecycle',
    category: 'teacher',
    audience: 'Teacher',
    question: 'How does the Save Temp, Lock Attendance, Unlock, and 48-hour Final Save workflow work?',
    answer:
      'When marking roll call in Sidebar → Attendance, students default to Present (with Mark All Present and Mark All Absent buttons for bulk updates). Teachers can click Save Temp to save a draft, or Lock Attendance to mark the register LOCKED and protect against accidental edits. Before finalization, teachers can click Unlock to make corrections and lock again, or click Final Save to mark it FINAL SAVED (Permanently Saved). Any locked record automatically finalizes after 48 hours during the nightly update and cannot be modified afterward. If you try to leave an unlocked register with unsaved edits, your browser prompts for confirmation.',
    keywords: ['save temp', 'lock attendance', 'unlock', 'final save', '48 hours', 'draft', 'unsaved changes'],
    articleRef: {
      category: 'teacher',
      slug: 'teacher-attendance',
      title: 'Marking, Locking & Finalizing Daily Attendance',
    },
  },
  {
    id: 'teacher-attendance-scope-dates',
    category: 'teacher',
    audience: 'Teacher',
    question: 'Why does a teacher only see certain classes in the attendance dropdown, and can future dates be marked?',
    answer:
      'Teacher workspaces are scoped so roll call stays fast and avoids accidental edits to unrelated classes: the Assigned Classes dropdown only includes your Class Teacher sections plus subject classes scheduled on the selected Date’s day of the week. The Date picker defaults to today and allows past dates up to today, while future dates cannot be selected.',
    keywords: ['attendance dropdown', 'scoped classes', 'date picker', 'future dates', 'teacher attendance'],
    articleRef: {
      category: 'teacher',
      slug: 'teacher-attendance',
      title: 'Marking, Locking & Finalizing Daily Attendance',
    },
  },
  {
    id: 'teacher-assignments-create-review',
    category: 'teacher',
    audience: 'Teacher',
    question: 'How do teachers post assignments and review submissions, and can a posted assignment be edited?',
    answer:
      'In Sidebar → Assignments (or Dashboard → Post Assignment), click + New Assignment, fill in Title, Instructions, Due Date, Class, and Section, and optionally attach a JPG, JPEG, PNG, PDF, DOC, or DOCX file before clicking Post Assignment. Students in that section are notified immediately, and teachers can click View Submissions on any card to open student files or links via View. Note that once an assignment is posted, there is no edit or delete option—verify all details before posting.',
    keywords: ['assignments', 'new assignment', 'view submissions', 'edit assignment', 'attachments', 'homework'],
    articleRef: {
      category: 'teacher',
      slug: 'teacher-assignments',
      title: 'Creating Assignments & Reviewing Student Submissions',
    },
  },

  // ─── STUDENT (5 articles) ──────────────────────────────────────────────────
  {
    id: 'student-dashboard-status-history',
    category: 'student',
    audience: 'Student',
    question: 'Where can students see today’s attendance status, pending assignments, and notices?',
    answer:
      'On the Student Dashboard (Sidebar → Dashboard), the Notice Board on the left shows announcements marked EVERYONE or STUDENT ONLY, while the My Status card on the right displays Today’s Attendance (PRESENT, ABSENT, or NOT MARKED) and your Pending Assignments count (which drops by 1 whenever you submit a due assignment). Note that students currently view today’s attendance on My Status, while a dedicated attendance history page is marked as coming soon.',
    keywords: ['student dashboard', 'my status', 'today attendance', 'attendance history', 'pending assignments'],
    articleRef: {
      category: 'student',
      slug: 'student-dashboard',
      title: 'Student Dashboard, Notices & Daily Status',
    },
  },
  {
    id: 'student-empty-subjects-timetable',
    category: 'student',
    audience: 'Student',
    question: 'Why might a student’s Subjects (Academics) or Time Table appear empty?',
    answer:
      'A student’s subject cards in Sidebar → Academics are built automatically from their section’s weekly schedule in Sidebar → Time Table. If subjects or timetable periods appear empty, your School Administrator has not yet assigned your Class, Section, or weekly timetable entries.',
    keywords: ['student subjects', 'student timetable', 'empty', 'academics', 'assigned teachers'],
    articleRef: {
      category: 'student',
      slug: 'student-academics-timetable',
      title: 'Checking Enrolled Subjects & Weekly Timetable',
    },
  },
  {
    id: 'student-assignment-submission',
    category: 'student',
    audience: 'Student',
    question: 'How do students submit assignments, and can they replace a submission afterward?',
    answer:
      'Open Sidebar → Assignments, use View Resource if your teacher attached a file, and click Turn In Work on the assignment card. In the Submit Assignment dialog, either paste a URL (such as a Google Drive or Google Docs link) or upload a JPG, JPEG, PNG, PDF, DOC, or DOCX file (if both are provided, the uploaded file is used), then click Turn In. Submissions are one-time only—once the card updates to ✓ Submitted, you cannot edit, unsubmit, or replace your submission.',
    keywords: ['turn in work', 'submit assignment', 'replace submission', 'file formats', 'google drive', 'student homework'],
    articleRef: {
      category: 'student',
      slug: 'student-assignments',
      title: 'Viewing Homework & Submitting Assignments',
    },
  },
  {
    id: 'student-fees-pdf-downloads',
    category: 'student',
    audience: 'Student',
    question: 'Where can students check pending fees and download official PDF invoices and receipts?',
    answer:
      'Students open Sidebar → Fees to see their private Student Fee Summary (Total Billed, Amount Due, Due Date, and status: NO FEES, PAID, PARTIAL, PENDING, or OVERDUE). Switching to Transaction History (or clicking View History) lists every invoice and payment, where clicking the View Document icon opens the formatted A4 PDF with school logo, status watermark, and verification QR code—with a Download PDF button on desktop and direct download on mobile.',
    keywords: ['student fees', 'pending fees', 'download pdf', 'invoice pdf', 'receipt pdf', 'transaction history'],
    articleRef: {
      category: 'student',
      slug: 'student-fees-pdfs',
      title: 'Viewing Fee Balances & Downloading PDF Invoices and Receipts',
    },
  },
  {
    id: 'student-upi-workflow-approval',
    category: 'student',
    audience: 'Student',
    question: 'How do students pay fees via UPI, and are invoices marked Paid immediately after submitting a UTR?',
    answer:
      'In Sidebar → Fees → Transaction History, click Pay via UPI on an unpaid or partially paid invoice to view the exact remaining balance, scan the QR code (desktop) or tap Pay Now with UPI App (mobile), and complete the transfer. Then click I have made the payment, enter your UTR / Transaction Reference No (e.g., 12-digit UPI UTR) and optional payment screenshot, and click Submit Verification. Invoices are not marked Paid automatically—the row moves to Verification Pending until Accounts staff or your School Admin verify the UTR against bank records.',
    keywords: ['pay via upi', 'utr', 'qr code', 'verification pending', 'student upi', 'manual verification'],
    articleRef: {
      category: 'student',
      slug: 'student-upi-payments',
      title: 'Paying Fees via UPI & Submitting Your UTR',
    },
  },
  {
    id: 'student-upi-rejected-or-unconfigured',
    category: 'student',
    audience: 'Student',
    question: 'What happens if a student’s UPI submission is rejected or the school UPI ID is not configured?',
    answer:
      'If Accounts staff reject a UPI submission, it appears in red in Transaction History and the Pay via UPI button reappears on the invoice so the student can submit a corrected payment or UTR. If clicking Pay via UPI shows a message that the school UPI ID is not configured, the School Admin needs to add Merchant Name (UPI) and School UPI ID in School Settings; in the meantime, contact the School Administration or Accounts desk.',
    keywords: ['rejected payment', 'upi not configured', 'retry upi', 'school settings'],
    articleRef: {
      category: 'student',
      slug: 'student-upi-payments',
      title: 'Paying Fees via UPI & Submitting Your UTR',
    },
  },

  // ─── ACCOUNTS (5 articles) ─────────────────────────────────────────────────
  {
    id: 'accounts-dashboard-import-note',
    category: 'accounts',
    audience: 'Accounts',
    question: 'What does the Accounts Dashboard track, and why is Bulk Data Import restricted to Admins?',
    answer:
      'The Accounts Dashboard displays 4 financial KPI cards (Total Collected, Total Outstanding, Overdue Invoices, and Payments Received This Month with a 4-week Collection Trend Chart), Collection Health Status ratings (>80% Healthy, 60–80% Needs Attention, <60% Critical), Today’s Priorities shortcuts, Pending Invoice Overview (top 5 largest unpaid invoices), a read-only Notices accordion, and a 15-item Recent Activity timeline. Note that Bulk Data Import is restricted to School Administrators—if an Accounts user needs spreadsheet records imported, a School Admin must run Data Import.',
    keywords: ['accounts dashboard', 'collection health', 'import data', 'access denied', 'kpis', 'recent activity'],
    articleRef: {
      category: 'accounts',
      slug: 'accounts-dashboard',
      title: 'Accounts Dashboard & Daily Priorities',
    },
  },
  {
    id: 'accounts-search-edit-delete-invoices',
    category: 'accounts',
    audience: 'Accounts',
    question: 'How do Accounts staff look up student balances, edit transactions, and handle deleting an invoice?',
    answer:
      'In Sidebar → Fees, the Student Fee Summary tab lets you search by name or ERP ID and filter by status pills (NO FEES, PAID, PARTIAL, PENDING, OVERDUE), then click Create Invoice or View History (which opens Transaction History pre-filtered to that student’s ERP ID). In Transaction History, you can edit amount, due date, billing month/year, mode, reference, or remarks while keeping the student and linked invoice locked. Deleting an invoice with linked payments deletes all associated payment records as well, so always double-check before confirming. If a saved change does not appear immediately, reload the page.',
    keywords: ['fee summary', 'transaction history', 'edit invoice', 'delete invoice', 'delete payment', 'reload'],
    articleRef: {
      category: 'accounts',
      slug: 'fee-summary-history',
      title: 'Searching Student Balances & Transaction History',
    },
  },
  {
    id: 'accounts-invoices-and-desk-payments',
    category: 'accounts',
    audience: 'Accounts',
    question: 'How do Accounts staff create fee invoices and record Cash, Online, Cheque, or Card payments?',
    answer:
      'Click + Add Transaction in Sidebar → Fees and toggle between Create Invoice (select Student, Amount in ₹, Billing Month, Billing Year, plus optional Due Date and Remarks—generating an INV-YYYY-MM-... number and notifying the student) and Record Payment (select Student, Outstanding Invoice, Amount Paid, Payment Mode among Cash, Online Transfer, Cheque, or Credit/Debit Card, and optional Reference No. and Remarks). Remember to set a Due Date on invoices so they appear in Fee Insights and Fee Defaulters reports. If an older invoice is missing from Outstanding Invoice, search the student in Transaction History first before opening Add Transaction.',
    keywords: ['create invoice', 'record payment', 'add transaction', 'cash', 'cheque', 'card', 'due date'],
    articleRef: {
      category: 'accounts',
      slug: 'invoices-and-payments',
      title: 'Creating Fee Invoices & Recording Payments',
    },
  },
  {
    id: 'accounts-upi-verification-pdfs',
    category: 'accounts',
    audience: 'Accounts',
    question: 'How do Accounts staff verify student UPI payments and issue QR-verifiable PDF receipts?',
    answer:
      'Open Sidebar → Fees → Verification tab to inspect pending student UPI submissions (searchable by student name, ERP ID, or UTR number), verify the UTR No. against your bank statement and view any uploaded screenshot, and click Approve or Reject. Approved transfers mark the payment SUCCESS, update the invoice balance, and notify the student; if another staff member already processed the payment, SchoolChakra alerts you. Official A4 PDF invoices and receipts with school logo, status watermark, and QR verification code are available via the View Document icon in Transaction History.',
    keywords: ['upi verification', 'approve', 'reject', 'utr', 'qr code', 'pdf receipt', 'verification tab'],
    articleRef: {
      category: 'accounts',
      slug: 'upi-verification-receipts',
      title: 'Verifying Student UPI Payments & Issuing PDF Receipts',
    },
  },
  {
    id: 'accounts-fee-insights-reports',
    category: 'accounts',
    audience: 'Accounts',
    question: 'What does Fee Insights show for Accounts staff, and can Accounts view Attendance Insights?',
    answer:
      'In Sidebar → Reports, Accounts users open directly on Fee Insights (Attendance Insights is not available to Accounts). Filter by Date Range presets or Custom Range plus optional Class and Section, then click Apply Filters to view Expected Amount, Collected Amount, Outstanding, Collection Rate, Payment Methods breakdown, and the Fee Defaulters table (highlighting overdue days in red when over 30 days). Only invoices with a Due Date inside your selected Date Range are included.',
    keywords: ['fee insights', 'defaulters', 'payment methods', 'collection rate', 'attendance insights', 'due date'],
    articleRef: {
      category: 'accounts',
      slug: 'fee-insights-reports',
      title: 'Analyzing Fee Insights & Overdue Defaulters',
    },
  },

  // ─── COMMON HELP (4 articles) ──────────────────────────────────────────────
  {
    id: 'common-global-search',
    category: 'common-help',
    audience: 'All Roles',
    question: 'How does Global Search work, and why can’t Teachers or Accounts staff open user profiles from search results?',
    answer:
      'The Global Search bar in the top header begins searching once you enter at least 3 characters (1–2 characters will not trigger a search) and supports Up/Down arrow keys plus Enter and Escape. Results are scoped strictly to your role: Admins search all users, invoices, payments, and notices; Teachers search students, teachers, teacher notices, and assignments they created; Students search student notices and section assignments; Accounts search students, invoices, and payments. While Teachers and Accounts see matching student and teacher names, detailed user profile pages are reserved for School Admins so clicking a person result does not open a profile page for non-admin roles.',
    keywords: ['global search', '3 characters', 'keyboard', 'profile page', 'role scope'],
    articleRef: {
      category: 'common-help',
      slug: 'global-search',
      title: 'Using Global Search',
    },
  },
  {
    id: 'common-notifications-center',
    category: 'common-help',
    audience: 'All Roles',
    question: 'How do the Notification Bell and Notification Center manage unread alerts?',
    answer:
      'The top-right Notification Bell displays an unread badge (99+ above 99). Clicking the bell opens a popover with your 5 most recent notifications and automatically marks those 5 displayed items as read; clicking any item jumps directly to the related Dashboard notice, Assignment, or Fee screen. Click View All Notifications → (or Profile Menu → Notification History) to open Notification Center grouped into Today, Yesterday, This Week, and Older, where Mark all as read clears remaining unread NEW badges.',
    keywords: ['notifications', 'bell', 'unread badge', 'mark all as read', 'notification history'],
    articleRef: {
      category: 'common-help',
      slug: 'notifications-center',
      title: 'Managing Notifications & Alerts',
    },
  },
  {
    id: 'common-profile-readonly-logout',
    category: 'common-help',
    audience: 'All Roles',
    question: 'Can Teachers, Students, or Accounts staff edit their own profile details in My Profile?',
    answer:
      'No. While all users can open Top-right Profile Menu → My Profile to inspect their ERP ID, School & Code, Role, avatar, and class/section details (and use Log out with a confirmation dialog to end their session), profile fields are read-only for Teachers, Students, and Accounts users. Only School Administrators can update staff and student profile details from Sidebar → Users.',
    keywords: ['my profile', 'edit profile', 'read-only', 'log out', 'sign out', 'erp id'],
    articleRef: {
      category: 'common-help',
      slug: 'profile-and-sign-out',
      title: 'Viewing Your Profile & Signing Out',
    },
  },
  {
    id: 'common-reporting-issues',
    category: 'common-help',
    audience: 'All Roles',
    question: 'Where can signed-in users report a bug or operational issue?',
    answer:
      'Every signed-in user has a "Found a bug?" card at the bottom of the left sidebar with a Report an Issue button. Clicking it opens a modal where you enter an Issue Title, a step-by-step Description, and optionally attach up to 3 screenshots (JPG, JPEG, PNG, or documents) before clicking Submit Report—no need to leave your current page. Prospective schools can also reach us via the Contact page.',
    keywords: ['report an issue', 'bug', 'screenshots', 'support', 'feedback', 'sidebar'],
    articleRef: {
      category: 'common-help',
      slug: 'reporting-issues',
      title: 'Reporting an Issue in SchoolChakra',
    },
  },

  // ─── PILOT PROGRAM, PRICING & SECURITY ─────────────────────────────────────
  {
    id: 'pilot-cost-and-commitment',
    category: 'pilot-pricing',
    audience: 'Prospective Schools',
    question: 'What does participating in the SchoolChakra Pilot Program cost, and can a school opt out anytime?',
    answer:
      'Participation in the current Pilot Program is completely free of cost—there are no setup fees, participation fees, or subscription charges during this stage, and no obligation to purchase a plan later. Schools can opt out at any time with no cancellation penalty or required reason. Note that free pilot participation applies to the current pilot stage while the platform is actively evolving and does not guarantee permanent free access once commercial plans launch.',
    keywords: ['pilot program', 'free', 'cost', 'opt out', 'cancel', 'commitment', 'pricing'],
    relatedLink: { label: 'Read Pilot Program Details', to: '/pilot-program' },
  },
  {
    id: 'pilot-upcoming-plans',
    category: 'pilot-pricing',
    audience: 'Prospective Schools',
    question: 'When will pricing details for Free, Starter, Growth, and Enterprise plans be available?',
    answer:
      'Pricing and feature breakdowns for our upcoming plans (Free, Starter, Growth, and Enterprise) are coming soon. In the meantime, interested schools can join through the free Founding School Pilot Program or contact our team directly for a 20-minute walkthrough.',
    keywords: ['upcoming plans', 'free', 'starter', 'growth', 'enterprise', 'pricing'],
    relatedLink: { label: 'View Pricing Page', to: '/pricing' },
  },
  {
    id: 'pilot-onboarding-preparation',
    category: 'pilot-pricing',
    audience: 'Prospective Schools',
    question: 'Do we need technical expertise to onboard, and what should our school prepare?',
    answer:
      'No dedicated IT team is required—SchoolChakra includes a built-in Setup Mode checklist, structured CSV templates, and an in-app User Guide, and Founding Pilot schools receive guided setup and assisted CSV migration. Before onboarding, gather your required items: school name and identity info, active classes and sections, student records, teacher and staff records, and subject names/codes (optional items like timetables, historical fee records, and your school logo/brand color can be added during setup).',
    keywords: ['onboarding', 'getting started', 'preparation checklist', 'csv migration', 'technical expertise'],
    relatedLink: { label: 'View Getting Started Guide', to: '/getting-started' },
  },
  {
    id: 'pilot-security-isolation-data',
    category: 'pilot-pricing',
    audience: 'Prospective Schools',
    question: 'How does SchoolChakra protect school data boundaries, and what happens to data if we leave the pilot?',
    answer:
      'SchoolChakra is designed around school-level tenant isolation—student, attendance, timetable, notice, and fee records are scoped strictly to each school across permission and data-access layers, reinforced by role-based workspaces, non-destructive user archival, 48-hour attendance auto-finalization, timetable conflict checks, and QR-verifiable receipts. Note that exact post-opt-out data retention, export, and deletion procedures for the Pilot Program are currently being finalized, so please confirm those details with our team during your initial discussion.',
    keywords: ['security', 'data isolation', 'data ownership', 'export', 'opt out', 'retention'],
    relatedLink: { label: 'Read Security & Data Ownership', to: '/security' },
  },
];
