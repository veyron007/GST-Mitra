const nowIso = () => new Date().toISOString();

const officialReferences = {
  registration: {
    label: 'GST Portal registration guide',
    url: 'https://tutorial.gst.gov.in/userguide/registration/Apply_for_Registration_Normal_Taxpayer.htm'
  },
  gstr1: {
    label: 'GST Portal Form GSTR-1 guide',
    url: 'https://tutorial.gst.gov.in/userguide/returns/GSTR_1.htm'
  },
  gstr3b: {
    label: 'GST Portal Form GSTR-3B guide',
    url: 'https://tutorial.gst.gov.in/userguide/returns/GSTR3B.htm'
  },
  composition: {
    label: 'GST Portal composition scheme guide',
    url: 'https://tutorial.gst.gov.in/userguide/registration/Composition_Scheme.htm'
  },
  itc: {
    label: 'CBIC input tax credit rules',
    url: 'https://cbic-gst.gov.in/input-tax-credit-rules.html'
  },
  invoice: {
    label: 'CBIC tax invoice rules',
    url: 'https://cbic-gst.gov.in/gst-invoice-rules.html'
  },
  eway: {
    label: 'CBIC e-way bill rules',
    url: 'https://cbic-gst.gov.in/ewaybill-rules.html'
  },
  einvoice: {
    label: 'GST e-invoice and e-way bill guide',
    url: 'https://einvoice6.gst.gov.in/content/e-invoicing-and-e-way-bill-how-to-generate-ewb-along-with-irn/'
  },
  taxpayerSearch: {
    label: 'GST Portal taxpayer search guide',
    url: 'https://tutorial.gst.gov.in/userguide/taxpayersdashboard/Search_Taxpayer_manual.htm'
  }
};

export const sampleModules = [
  {
    id: 'gst-basics',
    title: 'GST Basics for Small Businesses',
    description: 'A plain-language foundation for GSTIN, taxable supply, invoices, returns, ledgers, and the official portal workflow.',
    language: 'en',
    category: 'GST Fundamentals',
    level: 'beginner',
    previewImageUrl: '/images/gst-basics.png',
    estimatedMins: 45,
    isPublished: true,
    publishedAt: nowIso(),
    officialReferences: [officialReferences.registration, officialReferences.invoice, officialReferences.gstr3b],
    lessons: [
      {
        id: 'lesson-gst-intro',
        title: 'What GST Means for Your Business',
        summary: 'A practical introduction to GST and business compliance.',
        type: 'VIDEO',
        videoUrl: '/videos/placeholder.mp4',
        captionUrl: '/captions/gst-basics-en.vtt',
        order: 1,
        durationSec: 420
      },
      {
        id: 'lesson-gst-invoice',
        title: 'Create a Correct GST Invoice',
        summary: 'Invoice fields, GSTIN checks, HSN/SAC basics, and tax breakup.',
        type: 'ARTICLE',
        content: 'A practical GST invoice should identify the supplier, recipient, GSTIN where applicable, invoice number and date, place of supply, taxable value, rate, tax amount, and the CGST/SGST/IGST split.\n\nBefore issuing invoices, verify the recipient GSTIN, keep numbering consistent, and preserve invoice copies for reconciliation. If the invoice is generated under a special situation, such as demand or detention provisions, check official wording requirements before dispatch.',
        order: 2,
        durationSec: 360
      },
      {
        id: 'lesson-gst-portal-habits',
        title: 'Portal Habits that Prevent Mistakes',
        summary: 'Monthly checks that reduce avoidable notices and mismatches.',
        type: 'ARTICLE',
        content: 'Use the official GST Portal as the source of truth for registration status, returns dashboard, ledgers, notices, and acknowledgements.\n\nA useful routine is to check pending returns, download filed-return acknowledgements, reconcile sales with GSTR-1, review GSTR-2B before claiming ITC, and save challan or payment references. Treat app reminders as support, not as a replacement for official portal verification.',
        order: 3,
        durationSec: 420
      }
    ],
    quizzes: [
      {
        id: 'quiz-gst-basics',
        title: 'GST Basics Check',
        passingPct: 70,
        questions: [
          {
            id: 'q1',
            prompt: 'Which identifier is required on a GST invoice?',
            type: 'multiple_choice',
            explanation: 'GSTIN identifies the registered supplier or recipient.',
            answers: [
              { id: 'a1', text: 'GSTIN', isCorrect: true },
              { id: 'a2', text: 'Passport number', isCorrect: false },
              { id: 'a3', text: 'Driving licence', isCorrect: false }
            ]
          },
          {
            id: 'q2',
            prompt: 'GST return filing can be ignored if sales are low.',
            type: 'true_false',
            explanation: 'Registered taxpayers must follow return obligations even for nil or low sales.',
            answers: [
              { id: 'a4', text: 'True', isCorrect: false },
              { id: 'a5', text: 'False', isCorrect: true }
            ]
          },
          {
            id: 'q-gst-basics-3',
            prompt: 'Which portal should be treated as the source of truth for return status and acknowledgements?',
            type: 'multiple_choice',
            explanation: 'Learning apps can guide and remind, but the official GST Portal is authoritative for taxpayer status and filings.',
            answers: [
              { id: 'a-gst-basics-3-1', text: 'Official GST Portal', isCorrect: true },
              { id: 'a-gst-basics-3-2', text: 'A saved spreadsheet only', isCorrect: false },
              { id: 'a-gst-basics-3-3', text: 'A forwarded message', isCorrect: false }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'registration-application',
    title: 'GST Registration and Onboarding',
    description: 'Understand Part A, TRN, OTP verification, Part B, Aadhaar authentication, ARN tracking, and common document gaps.',
    language: 'en',
    category: 'Registration',
    level: 'beginner',
    previewImageUrl: '/images/registration.png',
    estimatedMins: 50,
    isPublished: true,
    publishedAt: nowIso(),
    officialReferences: [officialReferences.registration, officialReferences.taxpayerSearch],
    lessons: [
      {
        id: 'lesson-registration-path',
        title: 'Registration Path on the GST Portal',
        summary: 'Where to start and what the TRN/ARN stages mean.',
        type: 'VIDEO',
        videoUrl: '/videos/placeholder.mp4',
        captionUrl: '/captions/gst-basics-en.vtt',
        order: 1,
        durationSec: 480
      },
      {
        id: 'lesson-registration-documents',
        title: 'Documents and Verification Readiness',
        summary: 'A checklist for PAN, contact details, place of business, promoters, bank, and authorization.',
        type: 'ARTICLE',
        content: 'A registration application commonly requires accurate PAN-linked legal details, state and district, email and mobile OTP verification, principal place of business details, promoter or partner information, authorized signatory details, goods or services information, and supporting uploads.\n\nUse the Temporary Reference Number to resume the saved application. After submission, track the Application Reference Number and respond quickly if the tax officer asks for clarification.',
        order: 2,
        durationSec: 540
      }
    ],
    quizzes: [
      {
        id: 'quiz-registration',
        title: 'Registration Readiness Check',
        passingPct: 75,
        questions: [
          {
            id: 'q-registration-1',
            prompt: 'What does a TRN help you do during registration?',
            type: 'multiple_choice',
            explanation: 'The Temporary Reference Number lets an applicant return to the saved registration application workflow.',
            answers: [
              { id: 'a-registration-1-1', text: 'Resume a saved application', isCorrect: true },
              { id: 'a-registration-1-2', text: 'Replace PAN validation permanently', isCorrect: false },
              { id: 'a-registration-1-3', text: 'File GSTR-3B without login', isCorrect: false }
            ]
          },
          {
            id: 'q-registration-2',
            prompt: 'If a clarification notice is issued, the applicant should ignore it until the next return period.',
            type: 'true_false',
            explanation: 'Clarification notices should be answered through the GST Portal workflow within the applicable time.',
            answers: [
              { id: 'a-registration-2-1', text: 'True', isCorrect: false },
              { id: 'a-registration-2-2', text: 'False', isCorrect: true }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'filing-returns',
    title: 'Filing GST Returns with Confidence',
    description: 'Prepare outward supplies, understand GSTR-1 and GSTR-3B, reconcile auto-drafted values, and avoid late-filing surprises.',
    language: 'en',
    category: 'Returns',
    level: 'intermediate',
    previewImageUrl: '/images/gst-returns.png',
    estimatedMins: 65,
    isPublished: true,
    publishedAt: nowIso(),
    officialReferences: [officialReferences.gstr1, officialReferences.gstr3b],
    lessons: [
      {
        id: 'lesson-return-calendar',
        title: 'Return Calendar and Due Dates',
        summary: 'Understand the filing rhythm and reminder strategy.',
        type: 'VIDEO',
        videoUrl: '/videos/placeholder.mp4',
        captionUrl: '/captions/returns-en.vtt',
        order: 1,
        durationSec: 480
      },
      {
        id: 'lesson-gstr1-outward-supplies',
        title: 'GSTR-1: Outward Supplies',
        summary: 'How sales, invoices, credit notes, debit notes, and e-invoice data flow into GSTR-1.',
        type: 'ARTICLE',
        content: 'GSTR-1 is the statement of outward supplies for normal and casual registered taxpayers. It captures sales and related document details for a tax period and may be filed monthly or quarterly depending on eligibility and option.\n\nBefore filing, review B2B invoices, B2C summaries, amendments, credit notes, debit notes, export or zero-rated entries where relevant, and any e-invoice data auto-populated into the dashboard.',
        order: 2,
        durationSec: 520
      },
      {
        id: 'lesson-gstr3b-summary-return',
        title: 'GSTR-3B: Summary Return and Payment',
        summary: 'What to review before declaring liability and using cash/credit ledgers.',
        type: 'ARTICLE',
        content: 'GSTR-3B is a summary return used to declare GST liability and discharge payment for a tax period. The portal can generate assisted values from GSTR-1/1A and GSTR-2B, but the taxpayer must still review and edit where required.\n\nFor monthly filers, the common GSTR-3B due date is the 20th of the following month. Quarterly filers follow notified state or UT groups, commonly the 22nd or 24th after the quarter. Always verify current due dates on the official portal before filing.',
        order: 3,
        durationSec: 620
      }
    ],
    quizzes: [
      {
        id: 'quiz-returns',
        title: 'Return Filing Readiness',
        passingPct: 75,
        questions: [
          {
            id: 'q3',
            prompt: 'What should be reconciled before return filing?',
            type: 'multiple_choice',
            explanation: 'Reconciling purchase invoices helps prevent input tax credit mismatches.',
            answers: [
              { id: 'a6', text: 'Purchase invoices and ITC data', isCorrect: true },
              { id: 'a7', text: 'Only petty cash slips', isCorrect: false },
              { id: 'a8', text: 'Office seating plan', isCorrect: false }
            ]
          },
          {
            id: 'q-returns-2',
            prompt: 'GSTR-1 mainly reports which kind of data?',
            type: 'multiple_choice',
            explanation: 'GSTR-1 is the statement of outward supplies for the tax period.',
            answers: [
              { id: 'a-returns-2-1', text: 'Outward supplies', isCorrect: true },
              { id: 'a-returns-2-2', text: 'Employee attendance', isCorrect: false },
              { id: 'a-returns-2-3', text: 'Office rent agreement only', isCorrect: false }
            ]
          },
          {
            id: 'q-returns-3',
            prompt: 'System-generated GSTR-3B values should be reviewed before filing.',
            type: 'true_false',
            explanation: 'The GST Portal provides assisted values, but taxpayer review remains important.',
            answers: [
              { id: 'a-returns-3-1', text: 'True', isCorrect: true },
              { id: 'a-returns-3-2', text: 'False', isCorrect: false }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'input-tax-credit',
    title: 'Input Tax Credit and Reconciliation',
    description: 'Learn what to check before claiming ITC, how to read supplier data, and how to prevent avoidable mismatches.',
    language: 'en',
    category: 'Input Tax Credit',
    level: 'intermediate',
    previewImageUrl: '/images/input-tax-credit.png',
    estimatedMins: 58,
    isPublished: true,
    publishedAt: nowIso(),
    officialReferences: [officialReferences.itc, officialReferences.gstr3b],
    lessons: [
      {
        id: 'lesson-itc-foundation',
        title: 'ITC Eligibility Basics',
        summary: 'Documents, supplier reporting, receipt of goods/services, and ledger discipline.',
        type: 'ARTICLE',
        content: 'Input tax credit should be claimed only after checking eligibility, invoice or debit-note support, receipt of goods or services, tax payment and supplier reporting conditions, and any blocked-credit situations.\n\nOperationally, keep purchase invoices organized, match supplier GSTIN and invoice numbers, compare purchase books with GSTR-2B, and escalate mismatches before the return is filed.',
        order: 1,
        durationSec: 560
      },
      {
        id: 'lesson-itc-workpaper',
        title: 'Build an ITC Workpaper',
        summary: 'A simple working file for purchases, reversals, and follow-up.',
        type: 'ARTICLE',
        content: 'A practical ITC workpaper can include supplier GSTIN, invoice number, invoice date, taxable value, tax amount, GSTR-2B status, eligibility status, reversal reason if any, and follow-up owner.\n\nReview high-value invoices first, then missing suppliers, then blocked or partly eligible credits. Save the workpaper with the filed return acknowledgement for audit readiness.',
        order: 2,
        durationSec: 430
      }
    ],
    quizzes: [
      {
        id: 'quiz-itc',
        title: 'ITC Reconciliation Check',
        passingPct: 75,
        questions: [
          {
            id: 'q-itc-1',
            prompt: 'Which record is most useful for checking supplier-reported ITC data before GSTR-3B?',
            type: 'multiple_choice',
            explanation: 'GSTR-2B helps taxpayers review supplier-reported input tax credit data before claiming ITC.',
            answers: [
              { id: 'a-itc-1-1', text: 'GSTR-2B', isCorrect: true },
              { id: 'a-itc-1-2', text: 'Employee roster', isCorrect: false },
              { id: 'a-itc-1-3', text: 'Shop signage photo', isCorrect: false }
            ]
          },
          {
            id: 'q-itc-2',
            prompt: 'Every purchase invoice automatically gives full ITC.',
            type: 'true_false',
            explanation: 'Eligibility, documentation, blocked-credit rules, and supplier reporting must be checked.',
            answers: [
              { id: 'a-itc-2-1', text: 'True', isCorrect: false },
              { id: 'a-itc-2-2', text: 'False', isCorrect: true }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'gst-invoicing-einvoice',
    title: 'GST Invoicing and E-Invoicing',
    description: 'Create compliant invoices, understand credit/debit notes, and learn how IRN and e-way bill generation connect.',
    language: 'en',
    category: 'Invoicing',
    level: 'intermediate',
    previewImageUrl: '/images/invoicing.png',
    estimatedMins: 54,
    isPublished: true,
    publishedAt: nowIso(),
    officialReferences: [officialReferences.invoice, officialReferences.einvoice],
    lessons: [
      {
        id: 'lesson-invoice-fields',
        title: 'Invoice Fields that Matter',
        summary: 'The fields that help buyers claim ITC and help sellers file correctly.',
        type: 'ARTICLE',
        content: 'Invoice quality affects return filing, buyer ITC, payment follow-up, and audit readiness. Capture the correct GSTIN, legal/trade name, invoice date and number, place of supply, HSN/SAC where applicable, tax rate, taxable value, and the right tax split.\n\nCredit notes and debit notes should be linked to the commercial reason and reconciled with the period in which they are reported.',
        order: 1,
        durationSec: 500
      },
      {
        id: 'lesson-einvoice-eway-connection',
        title: 'E-Invoice, IRN, and E-Way Bill Linkage',
        summary: 'How invoice registration can support transport document generation.',
        type: 'ARTICLE',
        content: 'For businesses covered by e-invoicing, invoice details are reported to an Invoice Registration Portal and an Invoice Reference Number is generated. Where transport details are provided, e-way bill details can be generated or populated along with the invoice workflow.\n\nThresholds and applicability can change, so learners should verify e-invoicing coverage from official notifications or the GST e-invoice portal before changing operations.',
        order: 2,
        durationSec: 460
      }
    ],
    quizzes: [
      {
        id: 'quiz-invoicing',
        title: 'Invoice Quality Check',
        passingPct: 70,
        questions: [
          {
            id: 'q-invoice-1',
            prompt: 'What does IRN stand for in the e-invoice workflow?',
            type: 'multiple_choice',
            explanation: 'IRN is the Invoice Reference Number generated through the e-invoice workflow.',
            answers: [
              { id: 'a-invoice-1-1', text: 'Invoice Reference Number', isCorrect: true },
              { id: 'a-invoice-1-2', text: 'Internal Rent Note', isCorrect: false },
              { id: 'a-invoice-1-3', text: 'Input Refund Notice', isCorrect: false }
            ]
          },
          {
            id: 'q-invoice-2',
            prompt: 'Incorrect place of supply can affect the CGST/SGST/IGST split.',
            type: 'true_false',
            explanation: 'Place of supply helps determine whether a supply is intra-state or inter-state.',
            answers: [
              { id: 'a-invoice-2-1', text: 'True', isCorrect: true },
              { id: 'a-invoice-2-2', text: 'False', isCorrect: false }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'eway-bill-logistics',
    title: 'E-Way Bill for Goods Movement',
    description: 'A logistics-friendly module for when e-way bills are needed, what Part A/B contain, and how transporters fit in.',
    language: 'en',
    category: 'Logistics',
    level: 'intermediate',
    previewImageUrl: '/images/eway-bill.png',
    estimatedMins: 48,
    isPublished: true,
    publishedAt: nowIso(),
    officialReferences: [officialReferences.eway, officialReferences.einvoice],
    lessons: [
      {
        id: 'lesson-eway-trigger',
        title: 'When to Think About an E-Way Bill',
        summary: 'Movement value, invoice support, transporter role, and consolidated e-way bills.',
        type: 'ARTICLE',
        content: 'E-way bill rules are relevant when goods move under invoice, bill of supply, or delivery challan, especially when consignment value crosses the applicable threshold. CBIC rules commonly refer to the Rs. 50,000 value trigger, with exceptions and special cases.\n\nBefore dispatch, check supplier, recipient, item, value, vehicle/transporter, and route details. Transporters may also generate or update e-way bill details depending on the movement workflow.',
        order: 1,
        durationSec: 520
      },
      {
        id: 'lesson-eway-controls',
        title: 'Dispatch Controls for Teams',
        summary: 'A small checklist for warehouses, shops, and transport coordinators.',
        type: 'ARTICLE',
        content: 'A strong dispatch control is simple: verify invoice data, confirm GSTIN and place of delivery, generate or update the e-way bill before movement, share the document with the driver/transporter, and retain proof of delivery.\n\nIf return filing defaults block e-way bill generation, resolve pending filings before dispatch planning. Keep escalation paths clear for urgent shipments.',
        order: 2,
        durationSec: 440
      }
    ],
    quizzes: [
      {
        id: 'quiz-eway',
        title: 'E-Way Bill Dispatch Check',
        passingPct: 70,
        questions: [
          {
            id: 'q-eway-1',
            prompt: 'Which document is commonly used as the basis for generating an e-way bill?',
            type: 'multiple_choice',
            explanation: 'The e-way bill can be generated on the basis of an invoice, bill of supply, or delivery challan, as applicable.',
            answers: [
              { id: 'a-eway-1-1', text: 'Invoice or delivery challan', isCorrect: true },
              { id: 'a-eway-1-2', text: 'Only a visiting card', isCorrect: false },
              { id: 'a-eway-1-3', text: 'Only an internal attendance sheet', isCorrect: false }
            ]
          },
          {
            id: 'q-eway-2',
            prompt: 'E-way bill planning should happen before goods movement.',
            type: 'true_false',
            explanation: 'The document workflow should be completed before or at the required point of movement.',
            answers: [
              { id: 'a-eway-2-1', text: 'True', isCorrect: true },
              { id: 'a-eway-2-2', text: 'False', isCorrect: false }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'composition-scheme',
    title: 'Composition Scheme Essentials',
    description: 'Understand the composition levy workflow, operational restrictions, billing behavior, and return discipline.',
    language: 'en',
    category: 'Composition',
    level: 'beginner',
    previewImageUrl: '/images/composition.png',
    estimatedMins: 42,
    isPublished: true,
    publishedAt: nowIso(),
    officialReferences: [officialReferences.composition],
    lessons: [
      {
        id: 'lesson-composition-fit',
        title: 'Is Composition a Fit?',
        summary: 'How small taxpayers can think about simplicity versus limitations.',
        type: 'ARTICLE',
        content: 'The composition scheme can simplify compliance for eligible taxpayers, but it comes with restrictions. Businesses should check eligibility, nature of supplies, customer expectations, inter-state implications, and whether buyers need input tax credit.\n\nDo not choose composition just because it sounds simpler. Compare customer profile, margins, input taxes, and growth plans before opting in.',
        order: 1,
        durationSec: 420
      },
      {
        id: 'lesson-composition-portal',
        title: 'Opting Through the Portal',
        summary: 'What the GST Portal pre-fills and what taxpayers must review.',
        type: 'ARTICLE',
        content: 'The GST Portal composition workflow can auto-populate taxpayer identity and jurisdiction details. Review business details, goods/services eligibility, declarations, and effective dates carefully before submission.\n\nIf earlier registration data contains goods or services that are not eligible, warnings may appear. Resolve those issues before relying on composition-based planning.',
        order: 2,
        durationSec: 380
      }
    ],
    quizzes: [
      {
        id: 'quiz-composition',
        title: 'Composition Scheme Check',
        passingPct: 70,
        questions: [
          {
            id: 'q-composition-1',
            prompt: 'Why should buyer profile matter before opting for composition?',
            type: 'multiple_choice',
            explanation: 'Buyers who expect input tax credit may be affected by a supplier choosing composition.',
            answers: [
              { id: 'a-composition-1-1', text: 'Because eligible ITC expectations can affect sales', isCorrect: true },
              { id: 'a-composition-1-2', text: 'Because buyer names are never recorded', isCorrect: false },
              { id: 'a-composition-1-3', text: 'Because composition removes all tax obligations', isCorrect: false }
            ]
          },
          {
            id: 'q-composition-2',
            prompt: 'Composition eligibility should be verified before opting in.',
            type: 'true_false',
            explanation: 'Eligibility and restrictions are central to composition planning.',
            answers: [
              { id: 'a-composition-2-1', text: 'True', isCorrect: true },
              { id: 'a-composition-2-2', text: 'False', isCorrect: false }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'notices-and-compliance',
    title: 'Notices, Late Filing, and Compliance Recovery',
    description: 'Recognize common compliance signals, organize responses, and rebuild filing discipline after a missed deadline.',
    language: 'en',
    category: 'Compliance',
    level: 'advanced',
    previewImageUrl: '/images/compliance.png',
    estimatedMins: 46,
    isPublished: true,
    publishedAt: nowIso(),
    officialReferences: [officialReferences.gstr3b, officialReferences.registration],
    lessons: [
      {
        id: 'lesson-compliance-signals',
        title: 'What to Watch on the Dashboard',
        summary: 'Pending returns, notices, ARN status, and filing acknowledgements.',
        type: 'ARTICLE',
        content: 'A compliance dashboard routine should include checking pending returns, notices, registration clarifications, ledger balances, and acknowledgement downloads. For missed returns, prioritize official portal status and exact tax periods before planning remediation.\n\nDo not rely on memory for due dates or notices. Capture screenshots or acknowledgements, assign owners, and track each item to closure.',
        order: 1,
        durationSec: 460
      },
      {
        id: 'lesson-recovery-plan',
        title: 'Build a Recovery Plan After Late Filing',
        summary: 'A calm sequence for data cleanup, payment, filing, and evidence.',
        type: 'ARTICLE',
        content: 'Start by listing every pending period and form. Reconcile sales, purchases, tax liability, ITC, and payments. Then file in the right order, save acknowledgements, and update future reminders.\n\nLate filing may attract fees, interest, or other action depending on the facts. For material exposure, involve a qualified GST professional before final submission.',
        order: 2,
        durationSec: 430
      }
    ],
    quizzes: [
      {
        id: 'quiz-compliance',
        title: 'Compliance Recovery Check',
        passingPct: 80,
        questions: [
          {
            id: 'q-compliance-1',
            prompt: 'What should be the first step after discovering missed GST returns?',
            type: 'multiple_choice',
            explanation: 'A period-wise list prevents accidental omission and helps plan filing order.',
            answers: [
              { id: 'a-compliance-1-1', text: 'List every pending period and form', isCorrect: true },
              { id: 'a-compliance-1-2', text: 'Delete old invoices', isCorrect: false },
              { id: 'a-compliance-1-3', text: 'Ignore the portal dashboard', isCorrect: false }
            ]
          },
          {
            id: 'q-compliance-2',
            prompt: 'Filed-return acknowledgements should be saved for records.',
            type: 'true_false',
            explanation: 'Acknowledgements help prove filing status and support later reviews.',
            answers: [
              { id: 'a-compliance-2-1', text: 'True', isCorrect: true },
              { id: 'a-compliance-2-2', text: 'False', isCorrect: false }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'rural-entrepreneurship',
    title: 'ग्रामीण उद्यमियों के लिए GST',
    description: 'स्थानीय दुकानदारों, कारीगरों, स्वयं सहायता समूहों और पहली बार डिजिटल फाइलिंग करने वालों के लिए व्यावहारिक उदाहरण।',
    language: 'hi',
    category: 'Inclusive Learning',
    level: 'beginner',
    previewImageUrl: '/images/rural-gst.png',
    estimatedMins: 48,
    isPublished: true,
    publishedAt: nowIso(),
    officialReferences: [officialReferences.registration, officialReferences.gstr3b],
    lessons: [
      {
        id: 'lesson-rural-records',
        title: 'फाइलिंग आसान बनाने वाले सरल रिकॉर्ड',
        summary: 'दैनिक बिक्री, खरीद बिल, भुगतान प्रमाण और मोबाइल रिमाइंडर।',
        type: 'ARTICLE',
        content: 'दैनिक बिक्री की छोटी नोटबुक रखें, खरीद बिलों की फोटो या स्कैन सुरक्षित रखें, और रिटर्न की तारीख से पहले मोबाइल रिमाइंडर लगाएँ।\n\nअगर इंटरनेट कमजोर है, तो बिलों और बिक्री का डेटा ऑफलाइन लिखकर रखें और कनेक्शन मिलते ही पोर्टल स्थिति जाँचें। अंतिम तारीख और फाइलिंग स्थिति हमेशा आधिकारिक GST Portal पर सत्यापित करें।',
        order: 1,
        durationSec: 300
      },
      {
        id: 'lesson-rural-help',
        title: 'सहायता कब लें',
        summary: 'GST सुविधा केंद्र, कर सलाहकार, और दस्तावेज तैयार रखने की आदत।',
        type: 'ARTICLE',
        content: 'पंजीकरण, नोटिस, बड़ी ITC mismatch, या लगातार देरी जैसी स्थिति में योग्य GST professional या अधिकृत सहायता केंद्र से मदद लें।\n\nसहायता लेने से पहले PAN, GSTIN, मोबाइल/ईमेल, पिछले रिटर्न, खरीद-बिक्री बिल, चालान और नोटिस की प्रति साथ रखें।',
        order: 2,
        durationSec: 360
      }
    ],
    quizzes: [
      {
        id: 'quiz-rural-gst',
        title: 'रिकॉर्ड रखने की जाँच',
        passingPct: 70,
        questions: [
          {
            id: 'q-rural-1',
            prompt: 'कम इंटरनेट वाले क्षेत्र में कौन सी आदत सबसे उपयोगी है?',
            type: 'multiple_choice',
            explanation: 'ऑफलाइन रिकॉर्ड बाद में पोर्टल पर डेटा जाँचने में मदद करता है।',
            answers: [
              { id: 'a-rural-1-1', text: 'दैनिक बिक्री और बिल का ऑफलाइन रिकॉर्ड रखना', isCorrect: true },
              { id: 'a-rural-1-2', text: 'सभी बिल फेंक देना', isCorrect: false },
              { id: 'a-rural-1-3', text: 'सिर्फ याददाश्त पर निर्भर रहना', isCorrect: false }
            ]
          }
        ]
      }
    ]
  }
];

const sampleFaqs = [
  {
    id: 'faq-registration',
    question: {
      en: 'Who needs GST registration?',
      hi: 'GST पंजीकरण किसे चाहिए?',
      gar: 'GST पंजीकरण कसकू चाही?',
      kum: 'GST पंजीकरण कक चाहीं?'
    },
    answer: {
      en: 'Businesses crossing the applicable turnover threshold, interstate suppliers, and certain e-commerce sellers generally need GST registration.',
      hi: 'लागू टर्नओवर सीमा पार करने वाले कारोबार, अंतरराज्यीय आपूर्तिकर्ता और कुछ ई-कॉमर्स विक्रेताओं को आमतौर पर GST पंजीकरण चाहिए।',
      gar: 'लागू कारोबार सीमा पार करन वाला व्यापार, राज्य बाहर सप्लाई करन वाला अर कुछ ई-कॉमर्स विक्रेता कु GST पंजीकरण चाही।',
      kum: 'लागू कारोबार सीमा पार करन वाल व्यापारी, राज्य बाहर सप्लाई करन वाल और कुछ ई-कॉमर्स विक्रेता कू GST पंजीकरण चाहीं।'
    }
  },
  {
    id: 'faq-late-fee',
    question: {
      en: 'What happens if I file late?',
      hi: 'देर से फाइल करने पर क्या होता है?',
      gar: 'देरी स फाइल करन पर क्या होल?',
      kum: 'देरि स फाइल करन पर के होल?'
    },
    answer: {
      en: 'Late filing may attract late fees and interest. The portal can send reminders, but always verify dates with the official GST portal.',
      hi: 'देर से फाइलिंग पर लेट फीस और ब्याज लग सकता है। पोर्टल रिमाइंडर भेज सकता है, पर तारीखें आधिकारिक GST पोर्टल से सत्यापित करें।',
      gar: 'देरी स फाइल करन पर लेट फीस अर ब्याज लग सकदा। तारीख आधिकारिक GST पोर्टल मा जरूर देखौ।',
      kum: 'देरि स फाइल करन पर लेट फीस अर ब्याज लाग सकछ। तारीख आधिकारिक GST पोर्टल में जरूर देखौ।'
    }
  },
  {
    id: 'faq-gstr1',
    question: {
      en: 'What is GSTR-1 used for?',
      hi: 'GSTR-1 किसके लिए उपयोग होता है?',
      gar: 'GSTR-1 काखातिर काम आंणू छ?',
      kum: 'GSTR-1 काक लिए काम आवछ?'
    },
    answer: {
      en: 'GSTR-1 reports outward supplies for a tax period. Review invoices, credit notes, debit notes, amendments and e-invoice data before filing.',
      hi: 'GSTR-1 किसी टैक्स अवधि की outward supplies बताता है। फाइलिंग से पहले invoices, credit/debit notes, amendments और e-invoice data जाँचें।',
      gar: 'GSTR-1 टैक्स अवधि की outward supplies बतौंद। फाइल करन स पैलि invoice, credit/debit note अर e-invoice data देखौ।',
      kum: 'GSTR-1 टैक्स अवधि की outward supplies बतूंछ। फाइल करन स पैल invoice, credit/debit note अर e-invoice data देखौ।'
    }
  },
  {
    id: 'faq-gstr3b',
    question: {
      en: 'What is GSTR-3B?',
      hi: 'GSTR-3B क्या है?',
      gar: 'GSTR-3B क्या छ?',
      kum: 'GSTR-3B के छ?'
    },
    answer: {
      en: 'GSTR-3B is a summary return for declaring GST liability and discharging payment. System-generated values should still be reviewed before filing.',
      hi: 'GSTR-3B GST liability घोषित करने और payment discharge करने वाला summary return है। system-generated values को भी फाइलिंग से पहले जाँचें।',
      gar: 'GSTR-3B GST liability अर payment खातर summary return छ। system-generated value फाइलिंग स पैलि जरूर देखौ।',
      kum: 'GSTR-3B GST liability अर payment खातर summary return छ। system-generated value फाइलिंग स पैल जरूर देखौ।'
    }
  },
  {
    id: 'faq-itc',
    question: {
      en: 'How should I check input tax credit?',
      hi: 'Input tax credit कैसे जाँचें?',
      gar: 'Input tax credit कसि जाँचू?',
      kum: 'Input tax credit कसि जाँचूं?'
    },
    answer: {
      en: 'Match purchase invoices with supplier-reported data such as GSTR-2B, check eligibility and blocked credits, and keep a follow-up list for mismatches.',
      hi: 'Purchase invoices को GSTR-2B जैसे supplier-reported data से मिलाएँ, eligibility और blocked credits जाँचें, और mismatches की follow-up list रखें।',
      gar: 'Purchase invoice कू GSTR-2B जैंसा supplier data स मिलौ, eligibility देखौ अर mismatch की list राखौ।',
      kum: 'Purchase invoice कू GSTR-2B जैंसा supplier data स मिलाओ, eligibility देखो अर mismatch की list राखो।'
    }
  },
  {
    id: 'faq-eway',
    question: {
      en: 'When should I plan an e-way bill?',
      hi: 'E-way bill की योजना कब बनानी चाहिए?',
      gar: 'E-way bill कब बनाण की सोचणी चाही?',
      kum: 'E-way bill कब बनाण की सोचण चाहीं?'
    },
    answer: {
      en: 'Plan before goods movement, especially when consignment value crosses the applicable threshold. Check invoice, recipient, vehicle and transporter details.',
      hi: 'Goods movement से पहले e-way bill की योजना बनाएँ, खासकर जब consignment value लागू सीमा पार करती हो। invoice, recipient, vehicle और transporter details जाँचें।',
      gar: 'माल चलण स पैलि e-way bill सोचौ, खासकर value सीमा पार होली। invoice, recipient, vehicle अर transporter detail देखौ।',
      kum: 'माल चलण स पैल e-way bill सोचो, खासकर value सीमा पार हो। invoice, recipient, vehicle अर transporter detail देखो।'
    }
  },
  {
    id: 'faq-composition',
    question: {
      en: 'Is composition scheme always better for small businesses?',
      hi: 'क्या composition scheme छोटे कारोबार के लिए हमेशा बेहतर है?',
      gar: 'Composition scheme छोटा व्यापार खातर हमेशा ठीक छ?',
      kum: 'Composition scheme छोट व्यापार खातर हमेशा ठीक छ?'
    },
    answer: {
      en: 'Not always. Check eligibility, supply type, customer ITC expectations, growth plans and restrictions before opting for composition.',
      hi: 'हमेशा नहीं। composition चुनने से पहले eligibility, supply type, customer ITC expectations, growth plan और restrictions जाँचें।',
      gar: 'हमेशा नी। Composition चुनन स पैलि eligibility, supply type, customer ITC अर restriction देखौ।',
      kum: 'हमेशा नी। Composition चुनन स पैल eligibility, supply type, customer ITC अर restriction देखो।'
    }
  },
  {
    id: 'faq-einvoice',
    question: {
      en: 'What is an IRN in e-invoicing?',
      hi: 'E-invoicing में IRN क्या है?',
      gar: 'E-invoicing मा IRN क्या छ?',
      kum: 'E-invoicing में IRN के छ?'
    },
    answer: {
      en: 'IRN means Invoice Reference Number. Covered taxpayers generate it through the e-invoice workflow; applicability should be verified from official sources.',
      hi: 'IRN का अर्थ Invoice Reference Number है। covered taxpayers इसे e-invoice workflow से generate करते हैं; applicability official sources से verify करें।',
      gar: 'IRN मतलब Invoice Reference Number। लागू taxpayer यो e-invoice workflow स बनौंद; applicability official source स देखौ।',
      kum: 'IRN मतलब Invoice Reference Number। लागू taxpayer यो e-invoice workflow स बनूंछ; applicability official source स देखो।'
    }
  },
  {
    id: 'faq-registration-docs',
    question: {
      en: 'What should I keep ready before GST registration?',
      hi: 'GST registration से पहले क्या तैयार रखें?',
      gar: 'GST registration स पैलि क्या तैयार राखूं?',
      kum: 'GST registration स पैल के तैयार राखूं?'
    },
    answer: {
      en: 'Keep PAN-linked legal details, mobile and email access, principal place of business proof, promoter/signatory details, bank information and business activity details ready.',
      hi: 'PAN-linked legal details, mobile/email access, principal place proof, promoter/signatory details, bank information और business activity details तैयार रखें।',
      gar: 'PAN detail, mobile/email, business place proof, promoter/signatory detail, bank information अर business activity ready राखौ।',
      kum: 'PAN detail, mobile/email, business place proof, promoter/signatory detail, bank information अर business activity ready राखो।'
    }
  },
  {
    id: 'faq-official-source',
    question: {
      en: 'Can I rely only on this learning portal for compliance?',
      hi: 'क्या compliance के लिए सिर्फ इस learning portal पर निर्भर रह सकते हैं?',
      gar: 'Compliance खातर खाली यो portal पर भरोसो कर सकूं?',
      kum: 'Compliance खातर खाली यो portal पर भरोसो कर सकूं?'
    },
    answer: {
      en: 'Use GST Mitra for learning, practice and reminders. For filing, notices, due dates and legal decisions, verify on the official GST Portal or consult a qualified professional.',
      hi: 'GST Mitra को learning, practice और reminders के लिए उपयोग करें। filing, notices, due dates और legal decisions के लिए official GST Portal या qualified professional से verify करें।',
      gar: 'GST Mitra सीखण अर reminder खातर छ। Filing, notice, due date अर legal फैसला official GST Portal या professional स verify करौ।',
      kum: 'GST Mitra सीखण अर reminder खातर छ। Filing, notice, due date अर legal फैसला official GST Portal या professional स verify करो।'
    }
  }
];

class MemoryRepository {
  constructor() {
    this.users = [];
    this.modules = structuredClone(sampleModules);
    this.progress = [];
    this.chatLogs = [];
  }

  async createUser(user) {
    const record = {
      id: `user-${Date.now()}-${this.users.length}`,
      role: 'LEARNER',
      preferredLanguage: 'en',
      createdAt: nowIso(),
      updatedAt: nowIso(),
      ...user
    };
    this.users.push(record);
    return record;
  }

  async findUserByEmail(email) {
    return this.users.find((user) => user.email.toLowerCase() === email.toLowerCase()) || null;
  }

  async findUserById(id) {
    return this.users.find((user) => user.id === id) || null;
  }

  async listUsers() {
    return this.users;
  }

  async listModules({ language, includeDrafts = false } = {}) {
    return this.modules
      .filter((module) => includeDrafts || module.isPublished)
      .filter((module) => !language || module.language === language || module.language === 'en')
      .map((module) => ({
        ...module,
        progress: undefined
      }));
  }

  async getModuleById(id) {
    return this.modules.find((module) => module.id === id) || null;
  }

  async createModule(data) {
    const module = {
      id: data.slug || `module-${Date.now()}`,
      isPublished: false,
      lessons: [],
      quizzes: [],
      createdAt: nowIso(),
      updatedAt: nowIso(),
      ...data,
      publishedAt: data.isPublished ? nowIso() : null
    };
    this.modules.unshift(module);
    return module;
  }

  async updateProgress(userId, payload) {
    const existing = this.progress.find((entry) => {
      return entry.userId === userId && entry.moduleId === payload.moduleId && (entry.lessonId || null) === (payload.lessonId || null);
    });
    const record = {
      id: existing?.id || `progress-${Date.now()}-${this.progress.length}`,
      userId,
      moduleId: payload.moduleId,
      lessonId: payload.lessonId || null,
      completed: Boolean(payload.completed),
      scorePct: payload.scorePct ?? existing?.scorePct ?? null,
      lastPositionSec: payload.lastPositionSec ?? existing?.lastPositionSec ?? 0,
      completedAt: payload.completed ? nowIso() : existing?.completedAt || null,
      updatedAt: nowIso()
    };

    if (existing) {
      Object.assign(existing, record);
      return existing;
    }

    this.progress.push(record);
    return record;
  }

  async listProgressByUser(userId) {
    return this.progress.filter((entry) => entry.userId === userId);
  }

  async createChatLog(data) {
    const record = {
      id: `chat-${Date.now()}-${this.chatLogs.length}`,
      createdAt: nowIso(),
      ...data
    };
    this.chatLogs.push(record);
    return record;
  }

  async listFaqs(locale = 'en') {
    return sampleFaqs.map((faq) => ({
      id: faq.id,
      question: faq.question[locale] || faq.question.en,
      answer: faq.answer[locale] || faq.answer.en
    }));
  }
}

class PrismaRepository {
  constructor() {
    this.ready = import('@prisma/client').then(({ PrismaClient }) => {
      this.prisma = new PrismaClient();
      return this.prisma;
    });
  }

  async client() {
    return this.prisma || this.ready;
  }

  async createUser(user) {
    const prisma = await this.client();
    return prisma.user.create({ data: user });
  }

  async findUserByEmail(email) {
    const prisma = await this.client();
    return prisma.user.findUnique({ where: { email } });
  }

  async findUserById(id) {
    const prisma = await this.client();
    return prisma.user.findUnique({ where: { id } });
  }

  async listUsers() {
    const prisma = await this.client();
    return prisma.user.findMany({ select: { id: true, email: true, name: true, phone: true, preferredLanguage: true } });
  }

  async listModules({ language, includeDrafts = false } = {}) {
    const prisma = await this.client();
    return prisma.module.findMany({
      where: {
        ...(includeDrafts ? {} : { isPublished: true }),
        ...(language ? { OR: [{ language }, { language: 'en' }] } : {})
      },
      include: {
        lessons: { orderBy: { order: 'asc' } },
        quizzes: {
          include: {
            questions: {
              orderBy: { order: 'asc' },
              include: { answers: { orderBy: { order: 'asc' } } }
            }
          }
        }
      },
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }]
    });
  }

  async getModuleById(id) {
    const prisma = await this.client();
    return prisma.module.findUnique({
      where: { id },
      include: {
        lessons: { orderBy: { order: 'asc' } },
        quizzes: {
          include: {
            questions: {
              orderBy: { order: 'asc' },
              include: { answers: { orderBy: { order: 'asc' } } }
            }
          }
        }
      }
    });
  }

  async createModule(data) {
    const prisma = await this.client();
    return prisma.module.create({
      data: {
        ...data,
        publishedAt: data.isPublished ? new Date() : null
      },
      include: { lessons: true, quizzes: true }
    });
  }

  async updateProgress(userId, payload) {
    const prisma = await this.client();
    return prisma.progress.upsert({
      where: {
        userId_moduleId_lessonId: {
          userId,
          moduleId: payload.moduleId,
          lessonId: payload.lessonId || null
        }
      },
      create: {
        userId,
        moduleId: payload.moduleId,
        lessonId: payload.lessonId || null,
        completed: Boolean(payload.completed),
        scorePct: payload.scorePct,
        lastPositionSec: payload.lastPositionSec || 0,
        completedAt: payload.completed ? new Date() : null
      },
      update: {
        completed: Boolean(payload.completed),
        scorePct: payload.scorePct,
        lastPositionSec: payload.lastPositionSec || 0,
        completedAt: payload.completed ? new Date() : null
      }
    });
  }

  async listProgressByUser(userId) {
    const prisma = await this.client();
    return prisma.progress.findMany({ where: { userId }, orderBy: { updatedAt: 'desc' } });
  }

  async createChatLog(data) {
    const prisma = await this.client();
    return prisma.chatLog.create({ data });
  }

  async listFaqs(locale = 'en') {
    return sampleFaqs.map((faq) => ({
      id: faq.id,
      question: faq.question[locale] || faq.question.en,
      answer: faq.answer[locale] || faq.answer.en
    }));
  }
}

export function createRepository() {
  if (process.env.USE_MOCK_DB === 'true' || !process.env.DATABASE_URL) {
    return new MemoryRepository();
  }

  return new PrismaRepository();
}
