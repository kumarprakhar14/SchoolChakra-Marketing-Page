export type PolicyBlock =
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'list';
      items: string[];
    }
  | {
      type: 'callout';
      text: string;
    };

export interface PolicySubsection {
  id: string;
  number: string;
  title: string;
  blocks: PolicyBlock[];
}

export interface PolicySection {
  id: string;
  number: string;
  title: string;
  blocks: PolicyBlock[];
  subsections?: PolicySubsection[];
}

export interface ShortVersionItem {
  label: string;
  text: string;
}

export const PRIVACY_POLICY_META = {
  status: 'Draft · Under review',
  lastUpdated: '12 December 2026',
} as const;

export const PRIVACY_SHORT_VERSION: ShortVersionItem[] = [
  {
    label: 'School-managed information',
    text: "Schools determine why student, parent/guardian, teacher and staff information is collected and used through SchoolChakra. We process this information to provide and operate the services, in accordance with the school's documented instructions and applicable agreements.",
  },
  {
    label: 'Information we collect',
    text: 'Depending on how the services are used, this may include account details, contact information, academic records, attendance, fee information, communications, notification information and technical information needed to operate and secure the services.',
  },
  {
    label: "Children's information",
    text: "We do not use children's personal information for targeted advertising, individual behavioural profiling or training general-purpose AI models. Schools are responsible for providing required notices and obtaining verifiable parental or guardian consent before authorising the processing of children's personal information.",
  },
  {
    label: 'Push notifications',
    text: "SchoolChakra may use browser or device push services to deliver school-related notifications. Push subscriptions and notification records may be associated with a user's account and school. Logging out does not necessarily remove a push subscription from a browser or device.",
  },
  {
    label: 'No sale of personal information',
    text: 'We do not sell personal information.',
  },
  {
    label: 'Third-party providers',
    text: 'We use service providers to host, operate and support SchoolChakra. They may process information on our behalf or in accordance with their own applicable terms and privacy practices.',
  },
  {
    label: 'Communications',
    text: 'We use WhatsApp, email and supported push-notification services for relevant service communications and, where affirmative consent has been provided, marketing communications through WhatsApp and email.',
  },
  {
    label: 'Retention',
    text: 'We retain school-managed data after contract termination for up to 12 months, subject to contractual instructions and applicable legal requirements. Unconverted demo enquiries are retained for up to 24 months after the last meaningful interaction.',
  },
  {
    label: 'Privacy requests',
    text: 'Requests relating to school-managed records should generally be directed to the relevant school. You may also contact us for assistance or for matters concerning information we process independently.',
  },
];

export const PRIVACY_POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'introduction-and-scope',
    number: '1',
    title: 'Introduction and scope',
    blocks: [
      {
        type: 'paragraph',
        text: 'SchoolChakra ("SchoolChakra", "we", "us" or "our") provides digital tools and services designed to help schools manage their day-to-day administrative, academic and operational activities.',
      },
      {
        type: 'paragraph',
        text: 'This Privacy Policy explains how we collect, receive, use, store, disclose and otherwise process personal information when you:',
      },
      {
        type: 'list',
        items: [
          'Visit a SchoolChakra website or related online property.',
          "Use SchoolChakra's web or mobile applications.",
          'Access or interact with a school account managed through SchoolChakra.',
          'Receive or interact with notifications delivered through SchoolChakra.',
          'Communicate with us through email, WhatsApp, contact forms, demo enquiries or support channels.',
          'Interact with us as a school representative, prospective customer, service provider or other business contact.',
        ],
      },
      {
        type: 'paragraph',
        text: 'This Policy applies to personal information processed by SchoolChakra in connection with these activities. It should be read alongside applicable service agreements, school agreements and data-processing terms.',
      },
      {
        type: 'paragraph',
        text: "Where a school provides its own privacy notice or instructions governing information processed through SchoolChakra, that school's notice and instructions may also apply.",
      },
    ],
  },
  {
    id: 'role-and-responsibility',
    number: '2',
    title: 'Our role and responsibility in data processing',
    blocks: [
      {
        type: 'paragraph',
        text: 'Our role depends on the purpose for which personal information is processed.',
      },
    ],
    subsections: [
      {
        id: 'school-managed-information-role',
        number: '2.1',
        title: 'School-managed information',
        blocks: [
          {
            type: 'paragraph',
            text: 'Schools generally determine the purposes for which information about their students, parents or guardians, teachers and staff is collected and used through SchoolChakra.',
          },
          {
            type: 'paragraph',
            text: 'For this information:',
          },
          {
            type: 'list',
            items: [
              'The school generally acts as the Data Fiduciary or equivalent controller under applicable data-protection law.',
              "SchoolChakra generally acts as a Data Processor or equivalent service provider, processing information on the school's behalf and in accordance with its documented instructions and applicable contractual terms.",
              'The school is responsible for determining the lawful basis for processing, providing appropriate privacy notices and obtaining required permissions and verifiable parental or guardian consent.',
              'SchoolChakra provides reasonable assistance to schools in meeting their applicable data-protection responsibilities.',
            ],
          },
          {
            type: 'paragraph',
            text: 'The school remains responsible for ensuring that it is authorised to provide personal information to SchoolChakra and to instruct us to process it.',
          },
        ],
      },
      {
        id: 'independent-processing-role',
        number: '2.2',
        title: 'Information processed for our own purposes',
        blocks: [
          {
            type: 'paragraph',
            text: 'SchoolChakra may independently determine the purposes and means of processing certain information, including:',
          },
          {
            type: 'list',
            items: [
              'Website enquiries and prospective customer information.',
              'Business communications and relationship management.',
              'Billing, subscription and contractual records.',
              'Direct support and grievance communications.',
              'Information required to protect the security and integrity of our services.',
              'Relevant technical records and diagnostics used for service operation and security.',
            ],
          },
          {
            type: 'paragraph',
            text: 'For these activities, SchoolChakra may act as an independent Data Fiduciary or controller, as applicable.',
          },
        ],
      },
      {
        id: 'school-authorisation-and-children',
        number: '2.3',
        title: "School authorisation and children's information",
        blocks: [
          {
            type: 'paragraph',
            text: "Before a school authorises SchoolChakra to process children's personal information, the school must provide the required notices and obtain verifiable consent from the parent or lawful guardian, as required by applicable law.",
          },
          {
            type: 'paragraph',
            text: 'We may request confirmation or evidence that the school has fulfilled these responsibilities. Where a school fails to provide required authorisation or evidence, SchoolChakra may restrict or suspend the relevant processing until the issue is addressed, subject to applicable law and contractual arrangements.',
          },
          {
            type: 'paragraph',
            text: 'The specific process, evidence requirements and timelines may be further defined in the applicable school agreement or Data Processing Agreement (DPA).',
          },
        ],
      },
    ],
  },
  {
    id: 'information-we-collect',
    number: '3',
    title: 'Information we collect',
    blocks: [
      {
        type: 'paragraph',
        text: "The information processed depends on the services used, the school's configuration and the nature of the interaction.",
      },
    ],
    subsections: [
      {
        id: 'account-and-identity-information',
        number: '3.1',
        title: 'Account and identity information',
        blocks: [
          {
            type: 'paragraph',
            text: 'This may include:',
          },
          {
            type: 'list',
            items: [
              'Name and contact details.',
              'Email address and phone number.',
              'School affiliation and role.',
              'Login credentials and account-related information.',
              'User or institutional identifiers.',
              'Account status and relevant access information.',
            ],
          },
        ],
      },
      {
        id: 'school-managed-records',
        number: '3.2',
        title: 'School-managed information',
        blocks: [
          {
            type: 'paragraph',
            text: 'When a school uses SchoolChakra, it may provide or generate information relating to:',
          },
          {
            type: 'list',
            items: [
              'Students and their parents or guardians.',
              'Teachers, administrators and other school staff.',
              'Classes, sections, subjects and timetables.',
              'Attendance and academic performance.',
              'Assignments, assessments and examination records.',
              'Fee structures, payments and outstanding balances.',
              'Notices, calendars and school activities.',
              'Emergency contacts and relevant student information.',
              'Photographs and other files uploaded by or on behalf of the school.',
              'Health, medical or special-needs information where the school determines that such information is necessary and lawfully authorised.',
            ],
          },
          {
            type: 'paragraph',
            text: 'The school is responsible for ensuring that the information it provides is relevant, accurate and lawfully collected.',
          },
        ],
      },
      {
        id: 'website-and-business-enquiry',
        number: '3.3',
        title: 'Website and business enquiry information',
        blocks: [
          {
            type: 'paragraph',
            text: 'When you contact us, request a demonstration or express interest in SchoolChakra, we may collect:',
          },
          {
            type: 'list',
            items: [
              'Your name and contact details.',
              'School or organisation name.',
              'Your designation or role.',
              'Information about your school or operational requirements.',
              'Details you voluntarily include in your enquiry.',
              'Demo booking details and related correspondence.',
            ],
          },
        ],
      },
      {
        id: 'communications-and-support',
        number: '3.4',
        title: 'Communications and support information',
        blocks: [
          {
            type: 'paragraph',
            text: 'When you communicate with us through email, WhatsApp or other supported channels, we may process:',
          },
          {
            type: 'list',
            items: [
              'Contact details.',
              'Message content and attachments voluntarily shared.',
              'Communication timestamps and delivery-related information.',
              'Support requests, feedback and correspondence history.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Please do not share passwords, authentication codes, confidential student records or unnecessary sensitive personal information through informal communication channels.',
          },
        ],
      },
      {
        id: 'push-notification-information',
        number: '3.5',
        title: 'Push notification information',
        blocks: [
          {
            type: 'paragraph',
            text: 'SchoolChakra may use browser or device push-notification services to deliver school-related notices, announcements, reminders and other service communications.',
          },
          {
            type: 'paragraph',
            text: 'When push notifications are enabled or subscribed to, we may process information such as:',
          },
          {
            type: 'list',
            items: [
              'Push subscription endpoints associated with a browser or device.',
              'Subscription encryption keys and related technical subscription information.',
              'The user account and school associated with the subscription.',
              'Notification content or identifiers needed to deliver a notification.',
              'Notification delivery records and logs.',
              'Notification read receipts or interaction status, where supported.',
              'Notification preferences or settings associated with the user.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Push subscription endpoints and encryption keys are technical information used to address and deliver notifications through the relevant push service. They are not ordinary contact details and should be treated as sensitive technical information.',
          },
          {
            type: 'paragraph',
            text: 'Push notifications may be delivered through browser or device push services operated by providers such as Google, Mozilla or Apple, depending on the browser, operating system and device being used.',
          },
          {
            type: 'callout',
            text: '**Logging out does not necessarily remove or unsubscribe a browser or device from an existing push subscription.** A subscription may remain associated with the browser or device after logout until it is explicitly removed, expires or is otherwise invalidated. As a result, notifications may still be delivered to a subscribed browser or device after a user has logged out.',
          },
          {
            type: 'paragraph',
            text: "This is particularly relevant when SchoolChakra is accessed on a shared computer, browser or device. Users should avoid enabling push notifications on devices they do not control or share with others. They should also review the browser or device's notification permissions when they no longer want that device to receive SchoolChakra notifications.",
          },
          {
            type: 'paragraph',
            text: 'SchoolChakra currently does not provide a dedicated in-application interface for users to manage all notification preferences or independently remove push subscriptions. Notification preferences may be stored and processed by the service, but users who need assistance changing notification-related settings should contact their school administrator or SchoolChakra through the relevant support or privacy contact.',
          },
        ],
      },
      {
        id: 'technical-and-service-operation',
        number: '3.6',
        title: 'Technical and service-operation information',
        blocks: [
          {
            type: 'paragraph',
            text: 'When our websites and applications are used, we may process technical information necessary to provide, maintain and secure the services. This may include account activity, login records, session timestamps and technical request information, to the extent collected by the relevant services and infrastructure providers.',
          },
          {
            type: 'paragraph',
            text: 'We do not currently collect aggregated or de-identified usage analytics for general usage analysis. If we introduce such analytics or additional collection practices in the future, we will update this Policy to explain the relevant information and purposes.',
          },
        ],
      },
      {
        id: 'information-not-intentionally-required',
        number: '3.7',
        title: 'Information we do not intentionally require',
        blocks: [
          {
            type: 'paragraph',
            text: 'We do not intentionally require users to provide personal information unrelated to the relevant school or business purpose. Schools should avoid uploading sensitive or excessive information that is not necessary for their use of SchoolChakra.',
          },
        ],
      },
    ],
  },
  {
    id: 'how-we-use-personal-information',
    number: '4',
    title: 'How we use personal information',
    blocks: [
      {
        type: 'paragraph',
        text: 'We process personal information only for relevant, specified and legitimate purposes, including:',
      },
      {
        type: 'list',
        items: [
          'Creating and managing user and school accounts.',
          'Providing school administration and management services.',
          'Supporting academic, attendance, fee and administrative workflows.',
          'Enabling authorised users to access relevant school information.',
          'Delivering school-related notices, announcements, reminders and other service notifications.',
          'Managing push subscriptions and processing notification delivery records, logs, read receipts and preferences.',
          'Maintaining service functionality and reliability.',
          'Responding to enquiries, demo requests and support issues.',
          'Managing subscriptions, billing and contractual obligations.',
          'Sending relevant service, account, security and administrative communications.',
          'Protecting the services against unauthorised access, misuse and security incidents.',
          'Meeting legal, regulatory and contractual obligations.',
          'Resolving disputes and enforcing applicable agreements.',
        ],
      },
      {
        type: 'paragraph',
        text: 'We do not sell personal information or use school-managed information, including student information, for targeted advertising, individual behavioural profiling or training general-purpose AI models.',
      },
      {
        type: 'paragraph',
        text: "We do not use children's personal information for purposes unrelated to the school services authorised by the school.",
      },
      {
        type: 'paragraph',
        text: 'We will not introduce materially different purposes for processing personal information without taking the steps required by applicable law, including providing updated notices or obtaining consent where required.',
      },
    ],
  },
  {
    id: 'school-responsibilities',
    number: '5',
    title: 'School-managed information and school responsibilities',
    blocks: [
      {
        type: 'paragraph',
        text: 'SchoolChakra is designed to process information on behalf of schools. The school determines which information is entered, which users are authorised and how the services are used for its institutional operations.',
      },
      {
        type: 'paragraph',
        text: 'Schools are responsible for:',
      },
      {
        type: 'list',
        items: [
          'Providing appropriate privacy notices to students, parents or guardians, teachers and staff.',
          'Establishing and documenting the lawful basis for collecting and processing personal information.',
          "Obtaining verifiable parental or lawful guardian consent before authorising the processing of children's personal information, where required.",
          'Ensuring that information entered into SchoolChakra is accurate, relevant and necessary.',
          'Authorising appropriate users and determining their access to school-managed information.',
          'Responding to requests concerning school-managed records, including access, correction and deletion requests.',
          'Providing updated notices and obtaining fresh consent where required by changes in the purpose of processing or applicable law.',
          'Informing users about the use of school-related notifications where applicable.',
          'Taking appropriate steps to ensure that school users access SchoolChakra from devices and browsers that they are authorised to use.',
        ],
      },
      {
        type: 'paragraph',
        text: 'SchoolChakra will process school-managed information in accordance with documented school instructions and applicable agreements. We will provide reasonable assistance to schools in responding to privacy requests and meeting their legal obligations.',
      },
      {
        type: 'paragraph',
        text: 'Where we identify an instruction that appears to conflict with applicable data-protection requirements, we may seek clarification from the school before carrying it out.',
      },
    ],
  },
  {
    id: 'childrens-personal-information',
    number: '6',
    title: "Children's personal information",
    blocks: [
      {
        type: 'paragraph',
        text: 'SchoolChakra may process personal information relating to students who are children under applicable law.',
      },
      {
        type: 'paragraph',
        text: "We recognise that children's information requires particular care and safeguards.",
      },
    ],
    subsections: [
      {
        id: 'parental-and-guardian-consent',
        number: '6.1',
        title: 'Parental and guardian consent',
        blocks: [
          {
            type: 'paragraph',
            text: "Before a school authorises the processing of a child's personal information through SchoolChakra, the school must provide the required notice and obtain verifiable consent from the child's parent or lawful guardian, as required by applicable law.",
          },
          {
            type: 'paragraph',
            text: 'Schools must maintain appropriate records of such notices and consent and provide confirmation or evidence when reasonably requested by SchoolChakra.',
          },
          {
            type: 'paragraph',
            text: 'Where applicable law requires verifiable consent from a lawful guardian for a person with a disability who has a lawful guardian under the relevant statutory criteria, the required consent must be obtained in accordance with those provisions. This requirement does not apply merely because a person has a disability.',
          },
        ],
      },
      {
        id: 'limited-and-school-related-use',
        number: '6.2',
        title: 'Limited and school-related use',
        blocks: [
          {
            type: 'paragraph',
            text: "We process children's personal information only for the school-related purposes authorised by the school and described in this Policy and applicable agreements.",
          },
          {
            type: 'paragraph',
            text: 'We do not:',
          },
          {
            type: 'list',
            items: [
              "Sell children's personal information.",
              "Use children's personal information for targeted advertising.",
              'Conduct individual behavioural profiling of children for advertising or unrelated purposes.',
              'Use school-managed information, including student information, to train general-purpose AI models.',
              "Process children's personal information in a manner likely to cause a detrimental effect on their well-being.",
            ],
          },
        ],
      },
      {
        id: 'photographs-and-uploaded-content',
        number: '6.3',
        title: 'Photographs and uploaded content',
        blocks: [
          {
            type: 'paragraph',
            text: 'Photographs and other media uploaded by schools are processed for the school-related purposes for which they are provided.',
          },
          {
            type: 'paragraph',
            text: 'We do not use student photographs for facial recognition or biometric identification.',
          },
          {
            type: 'paragraph',
            text: 'Schools are responsible for ensuring that they are authorised to upload and use student photographs and other media.',
          },
        ],
      },
      {
        id: 'sensitive-student-information',
        number: '6.4',
        title: 'Sensitive student information',
        blocks: [
          {
            type: 'paragraph',
            text: 'Where schools provide health, medical or special-needs information, they must ensure that such information is necessary, lawfully collected and appropriately authorised.',
          },
          {
            type: 'paragraph',
            text: "Schools should restrict access to such information to personnel who need it for legitimate school-related purposes. SchoolChakra processes this information in accordance with the school's documented instructions and applicable agreements.",
          },
        ],
      },
      {
        id: 'when-a-student-becomes-an-adult',
        number: '6.5',
        title: 'When a student becomes an adult',
        blocks: [
          {
            type: 'paragraph',
            text: 'When a student reaches the age of 18, or otherwise ceases to be a child under applicable law, the school must provide updated notices and obtain fresh consent where required.',
          },
          {
            type: 'paragraph',
            text: "The individual may thereafter exercise their own applicable privacy rights, subject to the law and the school's responsibilities concerning school-managed records.",
          },
        ],
      },
    ],
  },
  {
    id: 'access-control-and-data-security',
    number: '7',
    title: 'Access control and data security',
    blocks: [
      {
        type: 'paragraph',
        text: 'We implement technical and organisational measures intended to protect personal information against unauthorised access, alteration, disclosure, loss or destruction.',
      },
      {
        type: 'paragraph',
        text: 'Our current measures include:',
      },
      {
        type: 'list',
        items: [
          'Cryptographic protection for passwords and sensitive information.',
          'TLS 1.2 over HTTPS connections on port 443 to protect information transmitted between supported clients and our services.',
          'Access to personal information in accordance with applicable permissions and operational requirements.',
          'Use of infrastructure and service providers to support the operation of SchoolChakra.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Push subscription endpoints, encryption keys and related notification information are technical data used to deliver notifications. We treat this information as part of the information requiring appropriate protection.',
      },
      {
        type: 'paragraph',
        text: 'We periodically review our security practices and take reasonable steps to address identified risks.',
      },
      {
        type: 'paragraph',
        text: "Schools are responsible for maintaining the confidentiality of their users' credentials, authorising appropriate access and promptly informing us of suspected account compromise or unauthorised access.",
      },
      {
        type: 'paragraph',
        text: 'No method of electronic transmission or storage can be guaranteed to be completely secure. We therefore cannot promise absolute security, but we take reasonable measures proportionate to the nature of the information and the risks involved.',
      },
    ],
    subsections: [
      {
        id: 'security-incidents-and-breaches',
        number: '7.1',
        title: 'Security incidents and personal data breaches',
        blocks: [
          {
            type: 'paragraph',
            text: "If we become aware of a personal data breach involving information processed on behalf of a school, we will notify the affected school without undue delay and provide information reasonably available to us to support the school's response and legal obligations.",
          },
          {
            type: 'paragraph',
            text: 'The detailed notification process, cooperation requirements and contractual timelines may be set out in the applicable DPA.',
          },
          {
            type: 'paragraph',
            text: 'Where SchoolChakra independently acts as a Data Fiduciary, we will take the steps required under applicable law, including notifying affected individuals and relevant authorities where required.',
          },
        ],
      },
    ],
  },
  {
    id: 'data-sharing-and-third-party-services',
    number: '8',
    title: 'Data sharing and third-party services',
    blocks: [
      {
        type: 'paragraph',
        text: 'We do not sell personal information.',
      },
      {
        type: 'paragraph',
        text: 'We may share or make personal information available to third parties only where reasonably necessary for providing, operating, maintaining or supporting SchoolChakra, fulfilling contractual obligations, or complying with applicable law.',
      },
    ],
    subsections: [
      {
        id: 'service-providers',
        number: '8.1',
        title: 'Service providers',
        blocks: [
          {
            type: 'paragraph',
            text: 'We use third-party providers for services such as:',
          },
          {
            type: 'list',
            items: [
              'Cloud infrastructure, hosting and database services.',
              'File, photograph and media storage and delivery.',
              'Website and application infrastructure.',
              'Email and WhatsApp communications.',
              'Browser and device push-notification delivery.',
              'Demo booking and lead-management workflows.',
              'Payment processing, where applicable.',
              'Technical support and other operational services.',
            ],
          },
          {
            type: 'paragraph',
            text: 'These providers may process personal information on our behalf or in accordance with their own applicable terms and privacy practices, depending on their role.',
          },
          {
            type: 'paragraph',
            text: 'We seek to ensure that providers processing information on our behalf are subject to appropriate contractual and organisational safeguards and process information only for the relevant service purposes.',
          },
        ],
      },
      {
        id: 'current-infrastructure-providers',
        number: '8.2',
        title: 'Current infrastructure and service providers',
        blocks: [
          {
            type: 'paragraph',
            text: 'Our infrastructure and operational services include:',
          },
          {
            type: 'list',
            items: [
              '**Cloudflare:** Frontend and website-related infrastructure.',
              '**Render:** Backend application hosting.',
              '**Supabase:** Primary application database, hosted in the Mumbai, India region.',
              '**Cloudinary:** Uploaded file, photograph and digital asset storage and delivery.',
              '**Google:** Business and lead-management tools, including Google Sheets where used, and browser push services where applicable.',
              '**Mozilla:** Browser push services where applicable.',
              '**Apple:** Browser or device push services where applicable.',
              '**Cal.com:** Demo scheduling where used.',
              '**Meta/WhatsApp:** WhatsApp communication services.',
            ],
          },
          {
            type: 'paragraph',
            text: 'The providers and services used may change as SchoolChakra develops. The actual information shared with each provider depends on the relevant service and workflow.',
          },
        ],
      },
      {
        id: 'push-notification-service-providers',
        number: '8.3',
        title: 'Push-notification service providers',
        blocks: [
          {
            type: 'paragraph',
            text: 'To deliver browser or device push notifications, SchoolChakra may use push infrastructure operated by or associated with browser and operating-system providers, including Google, Mozilla and Apple.',
          },
          {
            type: 'paragraph',
            text: 'When a user subscribes to push notifications, the relevant push service may receive and process technical subscription information, such as a push endpoint and associated encryption information, to route notifications to the relevant browser or device.',
          },
          {
            type: 'paragraph',
            text: 'These providers process information in accordance with their own applicable terms and privacy policies. The information they receive and the location of processing may depend on the browser, operating system, device and provider configuration.',
          },
        ],
      },
      {
        id: 'subprocessor-information',
        number: '8.4',
        title: 'Subprocessor information',
        blocks: [
          {
            type: 'paragraph',
            text: 'We intend to publish a public list of relevant service providers and subprocessors on the SchoolChakra website, identifying their purposes and relevant processing details.',
          },
          {
            type: 'paragraph',
            text: 'Until that list is published, users and schools may contact us using the privacy contact details in this Policy to request information about relevant providers.',
          },
          {
            type: 'paragraph',
            text: "For school-managed information, material changes to subprocessors and the school's rights regarding such changes may be governed by the applicable DPA.",
          },
        ],
      },
      {
        id: 'legal-and-business-disclosures',
        number: '8.5',
        title: 'Legal and business-related disclosures',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may disclose personal information where required by law, court order, regulatory request or other legally binding process.',
          },
          {
            type: 'paragraph',
            text: 'If SchoolChakra undergoes a merger, acquisition, restructuring or transfer of business, relevant information may be disclosed or transferred only as necessary for that transaction and subject to applicable legal and contractual safeguards.',
          },
          {
            type: 'paragraph',
            text: "School-managed information will not be treated as freely transferable business assets for unrelated purposes. Where a proposed transaction materially affects a school's data, we will provide notice as required by applicable law or contract and respect applicable export, termination and other contractual rights.",
          },
        ],
      },
    ],
  },
  {
    id: 'cookies-and-similar-technologies',
    number: '9',
    title: 'Cookies and similar technologies',
    blocks: [
      {
        type: 'paragraph',
        text: 'Our websites and applications may use cookies or similar technologies where necessary for functions such as:',
      },
      {
        type: 'list',
        items: [
          'Maintaining website or application functionality.',
          'Supporting authentication and session management.',
          'Protecting services against misuse or unauthorised access.',
          'Remembering relevant service settings where supported.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Third-party infrastructure providers may also use technologies necessary to provide their services.',
      },
      {
        type: 'paragraph',
        text: 'We do not currently use personal information collected through SchoolChakra to conduct targeted advertising of children.',
      },
      {
        type: 'paragraph',
        text: 'Where optional cookies or similar technologies requiring consent are introduced, we will provide appropriate information and obtain consent where required by applicable law.',
      },
      {
        type: 'paragraph',
        text: 'Users may also manage cookies through their browser settings. Disabling certain cookies may affect the functionality of some services.',
      },
    ],
  },
  {
    id: 'communications-and-notifications',
    number: '10',
    title: 'WhatsApp, email, push notifications and other communications',
    blocks: [
      {
        type: 'paragraph',
        text: 'We communicate with schools, users and prospective customers through WhatsApp, email and supported push-notification services.',
      },
    ],
    subsections: [
      {
        id: 'marketing-communications',
        number: '10.1',
        title: 'Marketing communications',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may send promotional or marketing communications through WhatsApp and email only where you have provided affirmative consent.',
          },
          {
            type: 'paragraph',
            text: 'Submitting a demo enquiry, registering an account or using SchoolChakra does not, by itself, subscribe you to marketing communications.',
          },
          {
            type: 'paragraph',
            text: 'Marketing communications may include:',
          },
          {
            type: 'list',
            items: [
              'Product updates and announcements.',
              'Information about SchoolChakra features and improvements.',
              'Invitations to demonstrations or events.',
              'Relevant offers and service-related information.',
            ],
          },
          {
            type: 'paragraph',
            text: 'We do not intend to send unsolicited or irrelevant promotional messages.',
          },
        ],
      },
      {
        id: 'service-and-operational-communications',
        number: '10.2',
        title: 'Service and operational communications',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may send non-promotional communications necessary for operating the services or managing our relationship with you, including:',
          },
          {
            type: 'list',
            items: [
              'Account-related information.',
              'Security and access-related notifications.',
              'Subscription, billing and administrative information.',
              'Support responses.',
              'Important service updates.',
              'School notices, announcements and reminders.',
              'Other communications necessary to provide the service or meet legal obligations.',
            ],
          },
          {
            type: 'paragraph',
            text: 'These communications are distinct from optional marketing messages.',
          },
        ],
      },
      {
        id: 'push-notifications-and-permissions',
        number: '10.3',
        title: 'Push notifications and device/browser permissions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Where push notifications are enabled or subscribed to, SchoolChakra may deliver school-related notifications to the subscribed browser or device through supported push services.',
          },
          {
            type: 'paragraph',
            text: 'The delivery of these notifications depends on factors such as the subscription status, browser or device permissions, connectivity and the relevant push service.',
          },
          {
            type: 'paragraph',
            text: 'A push subscription may remain active after logout. Logging out of a SchoolChakra account does not necessarily unsubscribe the browser or device or revoke its permission to receive notifications.',
          },
          {
            type: 'paragraph',
            text: "Users accessing SchoolChakra on shared devices should take particular care before enabling push notifications. They should review the browser or device's notification permissions and disable SchoolChakra notifications when they no longer want that device to receive them.",
          },
          {
            type: 'paragraph',
            text: 'SchoolChakra currently does not provide a dedicated in-application interface for users to manage all notification preferences or independently remove push subscriptions. Users who need assistance with notification-related settings may contact their school administrator or SchoolChakra through the relevant support or privacy contact.',
          },
        ],
      },
      {
        id: 'withdrawal-of-marketing-consent',
        number: '10.4',
        title: 'Withdrawal of marketing consent',
        blocks: [
          {
            type: 'paragraph',
            text: 'You may withdraw your marketing consent at any time by:',
          },
          {
            type: 'list',
            items: [
              'Using an unsubscribe mechanism provided in the email.',
              'Replying STOP to a supported WhatsApp communication.',
              'Contacting us using the privacy contact details in this Policy.',
            ],
          },
          {
            type: 'paragraph',
            text: 'We will take reasonable steps to stop further marketing communications after receiving your request.',
          },
          {
            type: 'paragraph',
            text: 'We may retain limited information, such as your contact details and opt-out status, to ensure that your preference is respected and that you are not inadvertently re-subscribed.',
          },
        ],
      },
      {
        id: 'communications-and-personal-information',
        number: '10.5',
        title: 'Communications and personal information',
        blocks: [
          {
            type: 'paragraph',
            text: 'WhatsApp, email and push-service providers may process contact details, message contents, notification information and communication metadata to deliver and operate their services.',
          },
          {
            type: 'paragraph',
            text: 'Please avoid sending passwords, authentication codes, confidential student records or unnecessary sensitive personal information through informal communication channels.',
          },
        ],
      },
    ],
  },
  {
    id: 'data-retention-and-deletion',
    number: '11',
    title: 'Data retention, deletion and account closure',
    blocks: [
      {
        type: 'paragraph',
        text: 'We retain personal information only for as long as reasonably necessary for the purposes described in this Policy, applicable agreements and legal requirements.',
      },
      {
        type: 'paragraph',
        text: 'Retention periods may vary depending on the category of information and the purpose for which it is processed.',
      },
    ],
    subsections: [
      {
        id: 'retention-school-managed',
        number: '11.1',
        title: 'School-managed information',
        blocks: [
          {
            type: 'paragraph',
            text: "While a school subscription is active, school-managed information is retained to provide the services and fulfil the school's documented instructions.",
          },
          {
            type: 'paragraph',
            text: "Following termination or expiry of a school's subscription, SchoolChakra may retain school-managed information for up to 12 months to support agreed transition, audit and administrative requirements, subject to the school's contractual instructions and applicable legal retention requirements.",
          },
          {
            type: 'paragraph',
            text: 'Schools may request earlier deletion, subject to applicable legal requirements and any necessary retention obligations.',
          },
          {
            type: 'paragraph',
            text: 'Where applicable, schools should be given a reasonable opportunity to export their information before deletion.',
          },
        ],
      },
      {
        id: 'retention-website-enquiries',
        number: '11.2',
        title: 'Website and demo enquiries',
        blocks: [
          {
            type: 'paragraph',
            text: 'Information collected from prospective customers and demo enquiries may be retained for up to 24 months after the last meaningful interaction.',
          },
          {
            type: 'paragraph',
            text: 'After this period, the information will be deleted or anonymised unless continued retention is reasonably necessary for a legal obligation, dispute resolution or another legitimate documented purpose.',
          },
        ],
      },
      {
        id: 'retention-billing-and-contractual',
        number: '11.3',
        title: 'Billing and contractual information',
        blocks: [
          {
            type: 'paragraph',
            text: 'Billing, subscription, payment and contractual records may be retained for the periods required by applicable tax, accounting, financial and other legal obligations.',
          },
        ],
      },
      {
        id: 'retention-push-subscriptions',
        number: '11.4',
        title: 'Push subscriptions and notification records',
        blocks: [
          {
            type: 'paragraph',
            text: 'Push subscription information, including endpoints and associated encryption keys, may be retained while the relevant subscription remains registered or is required for notification delivery.',
          },
          {
            type: 'paragraph',
            text: 'Notification logs, read receipts and notification preferences may be retained for as long as reasonably necessary to support notification delivery, service operation, school administration, troubleshooting and applicable recordkeeping requirements.',
          },
          {
            type: 'paragraph',
            text: 'Logging out of SchoolChakra does not necessarily remove a push subscription. A subscription may remain associated with a browser or device until it is removed, expires or is otherwise invalidated.',
          },
          {
            type: 'paragraph',
            text: 'Where a user no longer wants a device to receive notifications, the user may disable the relevant browser or device notification permission and contact the school administrator or SchoolChakra for assistance with the associated subscription, where necessary.',
          },
        ],
      },
      {
        id: 'deletion-and-anonymisation',
        number: '11.5',
        title: 'Deletion and anonymisation',
        blocks: [
          {
            type: 'paragraph',
            text: 'After the applicable retention period, we will take reasonable steps to delete or anonymise personal information, subject to applicable legal requirements and technical limitations.',
          },
          {
            type: 'paragraph',
            text: 'Where a school requests or is entitled to deletion of school-managed information, we will process that request in accordance with the applicable agreement and legal obligations and notify the school when the relevant deletion has been completed, subject to any necessary exceptions.',
          },
        ],
      },
      {
        id: 'legal-and-operational-exceptions',
        number: '11.6',
        title: 'Legal and operational exceptions',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may retain limited information beyond the standard retention period where reasonably necessary to:',
          },
          {
            type: 'list',
            items: [
              'Comply with applicable law or regulatory obligations.',
              'Establish, exercise or defend legal claims.',
              'Investigate security incidents or prevent misuse.',
              'Maintain records of consent withdrawal or communication preferences.',
              'Fulfil other legally required retention obligations.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'international-data-transfers',
    number: '12',
    title: 'International data transfers',
    blocks: [
      {
        type: 'paragraph',
        text: 'SchoolChakra uses third-party infrastructure providers to host and operate its services.',
      },
      {
        type: 'paragraph',
        text: 'Our primary application database is hosted on Supabase infrastructure in the Mumbai, India region. Our frontend services use Cloudflare, and our backend services are hosted through Render.',
      },
      {
        type: 'paragraph',
        text: "Uploaded files, photographs and other digital assets are stored and managed through Cloudinary. Cloudinary's default storage configuration is understood to use infrastructure in the United States. The actual storage and processing location may depend on the account configuration and service arrangements.",
      },
      {
        type: 'paragraph',
        text: 'Our service providers, including browser and device push-service providers, may process information in other countries depending on their infrastructure, service configuration and operational requirements.',
      },
      {
        type: 'paragraph',
        text: 'We take reasonable steps to use appropriate contractual and organisational safeguards and to comply with applicable restrictions on international data transfers.',
      },
      {
        type: 'paragraph',
        text: 'We do not represent that all personal information processed through SchoolChakra is stored exclusively in India.',
      },
    ],
  },
  {
    id: 'privacy-rights-and-consent-management',
    number: '13',
    title: 'Privacy rights and consent management',
    blocks: [
      {
        type: 'paragraph',
        text: 'Depending on applicable law and the nature of the processing, individuals may have rights concerning their personal information.',
      },
      {
        type: 'paragraph',
        text: 'These may include:',
      },
      {
        type: 'list',
        items: [
          'The right to request information about personal information being processed.',
          'The right to request access to relevant personal information.',
          'The right to request correction or updating of inaccurate or incomplete information.',
          'The right to request erasure of personal information, subject to applicable retention obligations.',
          'The right to withdraw consent where processing is based on consent.',
          'The right to raise a grievance concerning the processing of personal information.',
          'The right to nominate another individual where recognised by applicable law.',
        ],
      },
    ],
    subsections: [
      {
        id: 'requests-school-managed',
        number: '13.1',
        title: 'Requests concerning school-managed information',
        blocks: [
          {
            type: 'paragraph',
            text: 'Where personal information is processed by SchoolChakra on behalf of a school, requests concerning student, parent/guardian, teacher or staff records should generally be directed to the relevant school.',
          },
          {
            type: 'paragraph',
            text: 'This is because the school determines the purposes and means of processing that information.',
          },
          {
            type: 'paragraph',
            text: 'SchoolChakra will provide reasonable assistance to the school in responding to valid requests in accordance with applicable agreements and legal obligations.',
          },
        ],
      },
      {
        id: 'requests-schoolchakra-processed',
        number: '13.2',
        title: 'Requests concerning information processed by SchoolChakra',
        blocks: [
          {
            type: 'paragraph',
            text: 'For information that SchoolChakra processes independently, including demo enquiries, business communications and other direct interactions, you may contact us using the details in this Policy.',
          },
          {
            type: 'paragraph',
            text: 'We may request reasonable information to verify your identity or authority before acting on a request.',
          },
        ],
      },
      {
        id: 'childrens-rights',
        number: '13.3',
        title: "Children's rights",
        blocks: [
          {
            type: 'paragraph',
            text: 'A parent or lawful guardian may exercise applicable rights on behalf of a child, subject to applicable law.',
          },
          {
            type: 'paragraph',
            text: 'When a student becomes an adult under applicable law, the individual may exercise their own rights concerning their personal information.',
          },
        ],
      },
      {
        id: 'withdrawal-of-consent',
        number: '13.4',
        title: 'Withdrawal of consent',
        blocks: [
          {
            type: 'paragraph',
            text: 'Where personal information is processed based on consent, you may withdraw that consent through the relevant school or by contacting SchoolChakra, depending on who determines the purpose of processing.',
          },
          {
            type: 'paragraph',
            text: 'Withdrawal does not affect the lawfulness of processing carried out before withdrawal. It may also not require deletion of information that must be retained under applicable law.',
          },
          {
            type: 'paragraph',
            text: 'We will take reasonable steps to ensure that withdrawal of consent is communicated to relevant service providers where they process the information on our behalf.',
          },
        ],
      },
      {
        id: 'notification-preferences-and-subscriptions',
        number: '13.5',
        title: 'Notification preferences and push subscriptions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Where notification preferences are stored or processed by SchoolChakra, users may contact their school administrator or SchoolChakra to request assistance with notification-related settings.',
          },
          {
            type: 'paragraph',
            text: 'Users may also manage browser or device notification permissions through the relevant browser or operating-system settings.',
          },
          {
            type: 'paragraph',
            text: "Disabling browser or device notifications may prevent further notifications from being displayed on that device. However, changing a device's permission does not necessarily delete all subscription records or notification information already held by SchoolChakra or the relevant push service provider.",
          },
        ],
      },
    ],
  },
  {
    id: 'applicable-laws-and-regulatory-compliance',
    number: '14',
    title: 'Applicable laws and regulatory compliance',
    blocks: [
      {
        type: 'paragraph',
        text: 'SchoolChakra operates in India and seeks to handle personal information in accordance with applicable data-protection and information-technology laws.',
      },
      {
        type: 'paragraph',
        text: 'Depending on the nature of the processing and the applicable commencement provisions, these may include:',
      },
      {
        type: 'list',
        items: [
          'The Information Technology Act, 2000, including Section 43A while it remains in force.',
          'The Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, while applicable.',
          'The Digital Personal Data Protection Act, 2023.',
          'The Digital Personal Data Protection Rules, 2025, as and when their respective provisions become operative.',
          'Other applicable laws, rules and regulatory requirements.',
        ],
      },
      {
        type: 'paragraph',
        text: 'The DPDP Act and Rules have phased commencement provisions. References in this Policy to obligations under that framework are intended to apply when the relevant provisions become operative.',
      },
      {
        type: 'paragraph',
        text: 'Nothing in this Policy should be interpreted as a claim that SchoolChakra has obtained a government certification or formal declaration of compliance with any particular data-protection framework.',
      },
      {
        type: 'paragraph',
        text: 'We will review and update our practices and this Policy as applicable legal requirements evolve.',
      },
    ],
  },
  {
    id: 'policy-updates-and-grievance-redressal',
    number: '15',
    title: 'Policy updates and grievance redressal',
    blocks: [],
    subsections: [
      {
        id: 'changes-to-this-policy',
        number: '15.1',
        title: 'Changes to this Policy',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may update this Privacy Policy from time to time to reflect changes in our services, information-processing practices, service providers or applicable legal requirements.',
          },
          {
            type: 'paragraph',
            text: 'Where a material change affects schools or school-managed information, we will provide notice to the relevant school administrator in advance where reasonably practicable and as required by applicable law or contract.',
          },
          {
            type: 'paragraph',
            text: 'Where a change requires fresh consent or an updated notice, we will take the steps required by applicable law rather than relying solely on continued use of SchoolChakra.',
          },
          {
            type: 'paragraph',
            text: 'The updated Policy will be published with a revised "Last updated" date.',
          },
        ],
      },
      {
        id: 'grievance-redressal',
        number: '15.2',
        title: 'Grievance redressal',
        blocks: [
          {
            type: 'paragraph',
            text: 'If you have a question, concern or grievance regarding the handling of personal information, you may contact us using the details below.',
          },
          {
            type: 'paragraph',
            text: 'We will:',
          },
          {
            type: 'list',
            items: [
              'Acknowledge your grievance within **7 working days** of receipt.',
              'Provide a reference or acknowledgement for tracking where appropriate.',
              'Make reasonable efforts to resolve the grievance within **30 days**.',
              'Resolve it within **90 days**, or within any shorter period required by applicable law.',
            ],
          },
          {
            type: 'paragraph',
            text: 'For school-managed information, we may coordinate with the relevant school where the issue concerns information processed on its behalf.',
          },
        ],
      },
      {
        id: 'escalation',
        number: '15.3',
        title: 'Escalation',
        blocks: [
          {
            type: 'paragraph',
            text: 'If your grievance is not resolved satisfactorily, you may have the right to pursue remedies available under applicable law.',
          },
          {
            type: 'paragraph',
            text: 'Where the relevant complaint mechanism of the Data Protection Board of India is operational and applicable to your complaint, you may approach the Board in accordance with the procedure prescribed under applicable law.',
          },
        ],
      },
      {
        id: 'contact-information',
        number: '15.4',
        title: 'Contact information',
        blocks: [
          {
            type: 'paragraph',
            text: 'For privacy requests, questions or grievances, contact:',
          },
          {
            type: 'list',
            items: [
              '**Organisation:** SchoolChakra',
              '**Privacy/Grievance email:** To be published',
              '**Business address:** Ataulah, Paliganj, Patna, Bihar - 804426',
              '**Website:** https://schoolchakra.com',
            ],
          },
        ],
      },
    ],
  },
];
