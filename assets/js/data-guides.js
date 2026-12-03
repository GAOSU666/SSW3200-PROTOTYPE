/* =====================================================================
   Data layer 4 — Guide content, FAQ & support categories
   Guides avoid inventing university policy. Placeholders {{uniName}},
   {{campusName}} and {{uniUrl}} are filled from the selected university.
   ===================================================================== */
window.GUIDES = [
  {
    id: 'visa_application',
    title: 'Student Pass (Visa) Application',
    short: 'Student pass guidance for new students',
    group: 'new',
    intro: 'Most international students enter Malaysia on a student pass processed through Education Malaysia Global Services (EMGS) and sponsored by the university. Start early — approval is not instant and timelines vary.',
    time: 'Typically several weeks. Confirm the current timeline with EMGS and {{uniName}}.',
    docs: [
      'Passport valid for the period required by EMGS, with blank pages',
      'University offer letter and acceptance confirmation',
      'Academic transcripts and certificates',
      'Passport-sized photographs on a plain background',
      'Medical screening report (where required at application stage)',
      'EMGS application and visa fees paid through the official channel'
    ],
    steps: [
      { t: 'Contact the International Student Office', d: 'Confirm the documents {{uniName}} requires and whether the university submits the EMGS application on your behalf.' },
      { t: 'Submit your documents', d: 'Send clear colour scans through the channel instructed by the university. Keep the originals for your arrival.' },
      { t: 'University submits to EMGS', d: 'The institution creates and sponsors the application. You will receive an application number to track progress.' },
      { t: 'Track the application status', d: 'Use the official EMGS tracking system. Do not book non-refundable travel until approval is confirmed.' },
      { t: 'Receive the eVAL / approval', d: 'Download and print the approval letter and single-entry visa (where applicable) before departure.' },
      { t: 'Complete arrival endorsement', d: 'After arrival, report to the university and follow instructions for passport submission and student pass endorsement.' }
    ],
    notes: [
      'Requirements, fees and validity periods change. Always verify with EMGS, the Immigration Department and {{uniName}}.',
      'Do not enter as a tourist expecting to convert your pass after arrival without written confirmation.',
      'Keep digital and printed copies of every submission and receipt.'
    ],
    office: 'International Student Office at {{uniName}}',
    links: [
      { label: 'EMGS official website', url: 'https://educationmalaysia.gov.my/' },
      { label: 'Immigration Department of Malaysia', url: 'https://www.imi.gov.my/' },
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'admission_guide',
    title: 'Admission & Enrolment Guide',
    short: 'Offer acceptance, student pass, arrival and registration',
    group: 'new',
    intro: 'This is the end-to-end guide for new students at {{uniName}}: accept your offer, pay the initial fees, apply for your student pass, prepare for arrival, complete medical screening, register at the university and start your studies. Student ID collection and portal activation are part of step 7.',
    time: 'From offer acceptance to the first week of classes. Start several months before your intake.',
    docs: [
      'Offer letter and any conditions attached to it',
      'Academic transcripts and certificates (originals and certified copies)',
      'English language proficiency evidence, if required',
      'Passport copy and personal details page',
      'Application or acceptance fee receipt (where applicable)',
      'Passport photographs for the student pass and student ID',
      'Medical screening report where required',
      'Insurance and accommodation details for arrival'
    ],
    steps: [
      { t: 'Accept Your Offer', d: 'Confirm your university admission in the official portal, check the programme, campus and intake, and meet any conditions in your offer letter.', guide: 'accept_offer' },
      { t: 'Initial Fee Payment', d: 'Pay the required admission or acceptance fees through the official university channel and keep the receipt.', guide: 'initial_fee_payment' },
      { t: 'Student Pass Application', d: 'Prepare and submit visa documents through {{uniName}} and EMGS: passport, offer letter, photographs, academic documents and medical report where required.', guide: 'visa_application' },
      { t: 'Pre-Arrival Preparation', d: 'Arrange insurance, flights and accommodation. Apply for airport pickup if your university offers it, and confirm your arrival terminal.', guide: 'pre_arrival_preparation' },
      { t: 'Airport Arrival', d: 'Follow your selected airport guide for immigration, baggage, customs and transport to your campus.', airport: true },
      { t: 'Medical Screening', d: 'Complete the required health checks at an approved panel clinic and make sure the results are submitted to EMGS or the university.', guide: 'medical_screening' },
      { t: 'University Registration', d: 'Complete registration and orientation, submit originals for verification, collect your student ID, activate your student portal and campus account, and register your courses.', guide: 'registration_guide' },
      { t: 'Start Your Studies', d: 'Register courses, check your timetable and attend your first classes. Use the university services guides for add/drop, examinations and results.', guide: 'start_studies' }
    ],
    notes: [
      'Complete the steps in order — later steps depend on offer acceptance, fee payment and student pass approval.',
      'Student ID collection and portal activation are handled during university registration; bring your passport and offer letter.',
      'Do not send original certificates by post unless the university explicitly requests it. Requirements and fees are set by {{uniName}} — verify on the official website.'
    ],
    office: 'Admissions Office / International Student Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' },
      { label: 'EMGS official website', url: 'https://educationmalaysia.gov.my/' },
      { label: 'Immigration Department of Malaysia', url: 'https://www.imi.gov.my/' }
    ]
  },
  {
    id: 'registration_guide',
    title: 'University Registration Guide',
    short: 'Report, submit documents and activate your student account',
    group: 'both',
    intro: 'Registration is the step that turns your offer into an active student record. It usually combines document verification, medical screening, student ID collection and course registration at {{uniName}}.',
    time: 'Often completed during the first week on campus; some steps have fixed deadlines.',
    docs: [
      'Passport and student pass / entry approval',
      'Offer letter and admission acceptance receipt',
      'Passport-sized photographs',
      'Medical screening report (as instructed)',
      'Fee payment receipt or sponsorship letter'
    ],
    steps: [
      { t: 'Report to the International Student Office', d: 'Confirm your arrival and collect the registration checklist for your programme and campus.' },
      { t: 'Complete medical screening', d: 'Attend the panel clinic or campus health centre if it has not been completed before arrival.' },
      { t: 'Submit and verify documents', d: 'Bring originals for verification and submit copies as instructed.' },
      { t: 'Collect your student ID', d: 'Your student card may be issued by Student Affairs after verification. It is needed for library and campus access.' },
      { t: 'Activate your student account', d: 'Set up the student portal, campus email and Wi-Fi access.' },
      { t: 'Register your courses', d: 'Register within the stated window — see the Course Registration guide.' }
    ],
    notes: [
      'Registration deadlines are usually strict; late registration may require approval or a fee.',
      'Keep every receipt and acknowledgement email.',
      'Steps and offices differ by campus — check the {{campusName}} instructions.'
    ],
    office: 'Student Affairs Office / International Student Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' },
      { label: 'EMGS medical screening information', url: 'https://educationmalaysia.gov.my/' }
    ]
  },
  {
    id: 'visa_renewal',
    title: 'Student Pass Renewal',
    short: 'Renew your student pass before it expires',
    group: 'existing',
    intro: 'Student passes are time-limited. Renewal is normally sponsored by {{uniName}} and processed through EMGS and the Immigration Department. Start well before your pass expires — overstaying carries penalties.',
    time: 'Several weeks. Begin about 3 months before expiry and confirm the current timeline with the International Student Office.',
    docs: [
      'Passport with sufficient validity for the new pass period',
      'Current student pass and previous approvals',
      'Renewal letter / confirmation from {{uniName}}',
      'Latest academic results or progress report',
      'Passport-sized photographs',
      'Medical screening report where required',
      'Renewal fee payment receipt'
    ],
    steps: [
      { t: 'Check your pass expiry date', d: 'Note the expiry date on your student pass sticker and plan at least 2–3 months ahead.' },
      { t: 'Request a renewal letter', d: 'Contact the International Student Office for the renewal checklist and the university letter.' },
      { t: 'Prepare and submit documents', d: 'Submit through the channel instructed by the university; keep copies of everything.' },
      { t: 'Attend medical screening if required', d: 'Use a panel clinic specified by EMGS or the university.' },
      { t: 'Track the renewal status', d: 'Use the official EMGS tracking system or follow updates from the International Student Office.' },
      { t: 'Collect your passport and new pass', d: 'Verify the new expiry date and keep a copy of the approval letter.' }
    ],
    notes: [
      'Overstaying is an immigration offence and can affect future applications.',
      'Do not travel outside Malaysia while your passport is with the authorities unless advised it is safe.',
      'Requirements and fees change — confirm with EMGS, the Immigration Department and {{uniName}}.'
    ],
    office: 'International Student Office at {{uniName}}',
    links: [
      { label: 'EMGS official website', url: 'https://educationmalaysia.gov.my/' },
      { label: 'Immigration Department of Malaysia', url: 'https://www.imi.gov.my/' },
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'course_registration',
    title: 'Course Registration',
    short: 'Register your courses for the semester',
    group: 'existing',
    intro: 'Course registration at {{uniName}} is done through the student portal within a published window. Plan your semester early so you can resolve timetable clashes and prerequisite issues before the deadline.',
    time: 'Registration window is announced each semester — usually a few days to two weeks.',
    docs: [
      'Student ID and portal login',
      'Programme structure / study plan',
      'Latest results and prerequisite information',
      'Fee statement showing clearance status',
      'Advisor or programme coordinator approval, where required'
    ],
    steps: [
      { t: 'Check the registration window', d: 'Note the opening and closing dates published by the faculty or registrar.' },
      { t: 'Review your programme structure', d: 'Identify core, elective and prerequisite courses for your semester.' },
      { t: 'Plan with your advisor', d: 'Confirm the load and sequence if your programme requires advisor approval.' },
      { t: 'Register in the student portal', d: 'Add the course sections and confirm the tutorial/lab groups.' },
      { t: 'Verify your timetable', d: 'Check for clashes and room changes after registration.' },
      { t: 'Confirm fee and status', d: 'Make sure your registration is recorded and fees are cleared by the deadline.' }
    ],
    notes: [
      'Late registration may require approval and can carry a fee.',
      'Minimum and maximum credit loads are set by your programme.',
      'Verify exact procedures on the {{uniName}} student portal or academic handbook.'
    ],
    office: 'Faculty Academic Office / Registrar at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'course_add_drop',
    title: 'Course Add / Drop',
    short: 'Change your registered courses within the add/drop period',
    group: 'existing',
    intro: 'Adding or dropping courses is usually allowed only during the official add/drop period. Changes can affect your credit load, timetable, fees and student pass conditions, so confirm before submitting.',
    time: 'Usually the first one to two weeks of the semester — verify the exact window.',
    docs: [
      'Student portal access',
      'Add/drop form (if required by the faculty)',
      'Advisor or programme coordinator approval',
      'Updated fee statement, if applicable'
    ],
    steps: [
      { t: 'Check the add/drop deadline', d: 'Confirm the dates and any faculty-specific restrictions.' },
      { t: 'Check prerequisites and load limits', d: 'Make sure the new course fits your study plan and does not breach credit limits.' },
      { t: 'Submit the request', d: 'Use the portal or the official form and obtain the required approvals.' },
      { t: 'Verify the updated timetable', d: 'Confirm the course appears correctly and there are no clashes.' },
      { t: 'Check any fee adjustment', d: 'Contact the finance office if the change affects your fees.' }
    ],
    notes: [
      'Dropping below the minimum credit load may affect your pass or sponsorship.',
      'Some courses cannot be dropped in the first semester of study.',
      'Procedures differ by faculty — follow the official {{uniName}} instructions.'
    ],
    office: 'Faculty Academic Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'fee_payment',
    title: 'Tuition Fee Payment',
    short: 'Pay university fees through official channels',
    group: 'both',
    intro: 'Fee amounts and due dates are set by {{uniName}}. Always pay through the official university channel shown on your fee statement — never to a personal bank account.',
    time: 'Before the published payment deadline each semester.',
    docs: [
      'Student ID and portal access',
      'Current fee statement / invoice',
      'Payment reference number',
      'Sponsorship or scholarship letter, if applicable'
    ],
    steps: [
      { t: 'View your fee statement', d: 'Open the student portal or finance system and check the amount and due date.' },
      { t: 'Confirm what is included', d: 'Check whether tuition, lab, insurance, hostel and other charges are itemised separately.' },
      { t: 'Pay through the official channel', d: 'Use the university payment gateway, official bank account or approved counter.' },
      { t: 'Keep your receipt', d: 'Save the transaction reference and receipt PDF until the payment is reflected in your account.' },
      { t: 'Verify clearance', d: 'Check the portal again after the stated processing time; contact finance if it is not updated.' }
    ],
    notes: [
      'Never transfer fees to an individual\'s personal account.',
      'Late payment may block course registration or examination entry.',
      'Payment channels differ by university — follow the official {{uniName}} finance page.'
    ],
    office: 'Finance / Bursary Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'exam_information',
    title: 'Examination Information',
    short: 'Exam slips, venues and rules',
    group: 'both',
    intro: 'Examination arrangements are published by the faculty or registrar. Check your exam slip, venue and timing well in advance, and follow the university\'s examination rules.',
    time: 'Check the exam timetable released each semester.',
    docs: [
      'Examination slip / statement of entry',
      'Student ID card',
      'Permitted stationery and calculator (if allowed)',
      'Approved medical certificate if you are unable to attend'
    ],
    steps: [
      { t: 'Download your exam slip', d: 'Confirm every registered course appears and there are no outstanding fee blocks.' },
      { t: 'Check venues and timing', d: 'Venues can change — recheck the timetable close to the exam date.' },
      { t: 'Follow examination rules', d: 'Arrive early, bring your student ID and leave prohibited items outside the hall.' },
      { t: 'Check results release', d: 'Use the official portal to view results on the published date.' },
      { t: 'Request a review if needed', d: 'Follow the official grade review or appeal procedure within the deadline.' }
    ],
    notes: [
      'Missing an exam without an accepted reason may result in a fail grade.',
      'Medical certificates must usually be submitted within a short window.',
      'Confirm exact rules with the {{uniName}} examinations unit.'
    ],
    office: 'Examinations Unit / Registrar at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'resit_application',
    title: 'Resit Application',
    short: 'Apply to resit a failed course',
    group: 'both',
    intro: 'Resit eligibility, fees and limits are set by {{uniName}}. Apply within the official window after results are released.',
    time: 'Application window is announced with the results — usually a short period.',
    docs: [
      'Latest results statement',
      'Resit application form / portal request',
      'Payment receipt for the resit fee',
      'Programme coordinator approval, where required'
    ],
    steps: [
      { t: 'Check eligibility', d: 'Confirm the course can be resit and how many attempts you have remaining.' },
      { t: 'Note the application window', d: 'Resit deadlines are strict and usually short.' },
      { t: 'Submit the application', d: 'Apply through the portal or the official form.' },
      { t: 'Pay the resit fee', d: 'Use the official payment channel and keep the receipt.' },
      { t: 'Confirm the schedule', d: 'Check the resit timetable, venue and any assessment components.' }
    ],
    notes: [
      'Repeated failures may affect progression or student pass sponsorship.',
      'Resit marks may be capped depending on university regulations.',
      'Verify all rules on the official {{uniName}} page.'
    ],
    office: 'Faculty Academic Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'student_id',
    title: 'Student ID Application',
    short: 'Get your student card and campus access',
    group: 'both',
    intro: 'Your student card identifies you on campus and is often required for library access, exams and facilities. It is usually issued after registration and document verification at {{uniName}}.',
    time: 'Usually within the first weeks after registration.',
    docs: [
      'Passport and student pass',
      'Offer letter or registration confirmation',
      'Recent passport-sized photograph',
      'Document verification slip, if issued'
    ],
    steps: [
      { t: 'Complete registration', d: 'Student cards are normally issued only after your registration is recorded.' },
      { t: 'Submit your photo', d: 'Follow the portal or counter instructions for the photo format.' },
      { t: 'Collect the card', d: 'Collect it from Student Affairs or the designated office; bring your passport.' },
      { t: 'Activate campus access', d: 'Test library, lab and building access where applicable.' },
      { t: 'Report loss or damage', d: 'Ask the issuing office about replacement procedures and any fee.' }
    ],
    notes: [
      'Carry your student ID on campus — it may be checked at exams and facilities.',
      'Do not lend your card to anyone.',
      'Issuing offices and timelines vary by campus.'
    ],
    office: 'Student Affairs Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'medical_screening',
    title: 'Medical Screening',
    short: 'Complete the required health screening',
    group: 'both',
    intro: 'International students may be required to complete a medical screening as part of the student pass process. Screening must be done at an approved panel clinic and the results are submitted through the official system.',
    time: 'Within the period specified by EMGS or your university.',
    docs: [
      'Passport and student pass / entry approval',
      'EMGS medical screening form, if provided',
      'Passport-sized photograph',
      'Payment receipt for the screening fee'
    ],
    steps: [
      { t: 'Check the requirement', d: 'Confirm with the International Student Office whether screening is needed before or after arrival.' },
      { t: 'Book a panel clinic', d: 'Use a clinic approved by EMGS or specified by {{uniName}}.' },
      { t: 'Attend the screening', d: 'Bring your documents and follow the clinic\'s instructions (some tests may require preparation).' },
      { t: 'Confirm submission', d: 'Panel clinics normally submit results directly to EMGS. Keep a copy for your records.' },
      { t: 'Follow up on results', d: 'If further tests are requested, complete them within the given deadline.' }
    ],
    notes: [
      'Screening at a non-panel clinic may not be accepted.',
      'Keep a copy of your report — some universities ask for it during registration.',
      'Requirements differ by nationality and pass type; verify with EMGS and {{uniName}}.'
    ],
    office: 'International Student Office at {{uniName}}',
    links: [
      { label: 'EMGS official website', url: 'https://educationmalaysia.gov.my/' },
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'accommodation_application',
    title: 'Accommodation Application',
    short: 'Apply for university housing or verify a private rental',
    group: 'both',
    intro: 'On-campus housing at {{uniName}} is usually limited and allocated through an application window. Private rentals near campus are arranged directly with the landlord or agent — verify everything before paying.',
    time: 'Housing applications usually open before each semester; private rentals depend on availability.',
    docs: [
      'Student ID or offer letter',
      'Completed housing application form',
      'Deposit or booking fee receipt',
      'Passport copy, if requested',
      'Guarantor details, if required'
    ],
    steps: [
      { t: 'Compare housing options', d: 'Check on-campus hostels, university-managed residences and private rentals near {{campusName}}.' },
      { t: 'Apply within the window', d: 'Submit the official housing application if you want a campus room.' },
      { t: 'Pay only through official channels', d: 'For campus housing, pay the deposit to the university. For private rentals, verify the landlord and property first.' },
      { t: 'Receive and confirm the offer', d: 'Check the room type, rental period, deposit terms and check-in date in writing.' },
      { t: 'Inspect the room on check-in', d: 'Photograph existing damage, confirm utilities and keep a signed inventory.' }
    ],
    notes: [
      'Never transfer money to a private landlord before verifying the property and identity.',
      'Read the tenancy agreement carefully, including deposit refund conditions.',
      'The listings inside this prototype are sample data — not real vacancies.'
    ],
    office: 'Housing / Student Affairs Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'leave_of_absence',
    title: 'Leave of Absence',
    short: 'Apply for approved leave from your programme',
    group: 'both',
    intro: 'A leave of absence must be approved by {{uniName}} and can affect your student pass, scholarship or minimum progression. Discuss it with your advisor and the International Student Office before applying.',
    time: 'Apply before the semester deadline set by the faculty.',
    docs: [
      'Leave of absence application form',
      'Supporting documents (medical certificate, official letter)',
      'Advisor / programme coordinator endorsement',
      'Fee clearance statement, if required'
    ],
    steps: [
      { t: 'Read the leave policy', d: 'Check eligibility, maximum duration and the effect on your programme.' },
      { t: 'Discuss with your advisor', d: 'Understand how the leave affects progression and scholarship conditions.' },
      { t: 'Submit the application', d: 'Apply through the faculty or registrar before the deadline.' },
      { t: 'Wait for written approval', d: 'Do not stop attending until approval is confirmed in writing.' },
      { t: 'Check pass implications', d: 'Consult the International Student Office — a long leave may affect your student pass.' },
      { t: 'Follow the return procedure', d: 'Confirm the re-registration steps before the next semester.' }
    ],
    notes: [
      'Unapproved absence can lead to academic penalties or pass cancellation.',
      'Scholarship conditions may differ from university policy.',
      'Verify all rules with {{uniName}} before submitting.'
    ],
    office: 'Faculty Office / International Student Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'course_add',
    title: 'Course Add',
    short: 'Add a course during the add/drop period',
    group: 'existing',
    intro: 'You can add a course only within the official add/drop window, subject to prerequisites, credit limits and seat availability at {{uniName}}.',
    time: 'Usually the first one to two weeks of the semester — confirm the exact window.',
    docs: [
      'Student portal access',
      'Programme structure / study plan',
      'Advisor or programme coordinator approval, if required'
    ],
    steps: [
      { t: 'Check the add/drop window', d: 'Confirm the opening and closing dates published by the faculty or registrar.' },
      { t: 'Check prerequisites and credit load', d: 'Make sure you meet prerequisites and will not exceed the maximum credit load.' },
      { t: 'Add the course section', d: 'Use the student portal or the official form to add the lecture, tutorial or lab group.' },
      { t: 'Confirm timetable and fees', d: 'Check for clashes and ask finance if the additional credits change your fees.' }
    ],
    notes: [
      'Seats may be limited and released on a first-come basis.',
      'Adding above the maximum credit load requires faculty approval.'
    ],
    office: 'Faculty Academic Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'course_drop',
    title: 'Course Drop',
    short: 'Drop a registered course within the allowed period',
    group: 'existing',
    intro: 'Dropping a course can affect your credit load, fees, scholarship and student pass. At {{uniName}}, drops are normally allowed only within the official add/drop or withdrawal period.',
    time: 'Add/drop window or the published withdrawal period — deadlines are strict.',
    docs: [
      'Student portal access',
      'Add/drop or withdrawal form if required',
      'Advisor or programme coordinator approval'
    ],
    steps: [
      { t: 'Check the drop deadline', d: 'Confirm whether you are in the add/drop period or the later withdrawal period, and what appears on your transcript.' },
      { t: 'Check minimum credit load', d: 'Dropping below the minimum load may affect your pass or scholarship.' },
      { t: 'Submit the drop request', d: 'Use the portal or official form and obtain any required approvals.' },
      { t: 'Confirm timetable and refunds', d: 'Verify the course is removed and ask finance about fee or refund effects.' }
    ],
    notes: [
      'Dropping after the withdrawal deadline may result in a fail grade.',
      'Some courses cannot be dropped in the first semester of study.'
    ],
    office: 'Faculty Academic Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'course_change',
    title: 'Course Change',
    short: 'Change a course or class group',
    group: 'existing',
    intro: 'A course change can mean swapping to another course or moving to a different lecture, tutorial or lab group. Approval depends on seat availability and programme rules at {{uniName}}.',
    time: 'During the add/drop period, subject to faculty approval.',
    docs: [
      'Student portal access',
      'Course change form if required',
      'Advisor or programme coordinator approval'
    ],
    steps: [
      { t: 'Confirm what you need to change', d: 'Decide whether you are changing the course itself or only the class/tutorial group.' },
      { t: 'Check availability and equivalence', d: 'Confirm seats exist and that the replacement course fits your programme structure.' },
      { t: 'Submit the change request', d: 'Apply through the portal or official form and obtain the required approvals.' },
      { t: 'Verify timetable and fees', d: 'Check the new section is registered correctly and whether fees change.' }
    ],
    notes: [
      'Group changes may be limited by lab capacity or timetabling.',
      'Changing a core course may require programme coordinator approval.'
    ],
    office: 'Faculty Academic Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'course_repetition',
    title: 'Course Repetition',
    short: 'Retake a failed course',
    group: 'existing',
    intro: 'Course repetition means registering and attending the course again after a fail. Eligibility, fees and grade replacement rules are set by {{uniName}}.',
    time: 'Apply when results are released or during the next registration window.',
    docs: [
      'Latest results statement',
      'Course repetition application form / portal request',
      'Payment receipt for the repetition fee'
    ],
    steps: [
      { t: 'Check results and eligibility', d: 'Confirm the course must be repeated and how many attempts you have remaining.' },
      { t: 'Check the application window', d: 'Repetition deadlines are usually announced with the results.' },
      { t: 'Apply and pay', d: 'Submit through the portal or official form and pay the repetition fee through the official channel.' },
      { t: 'Register and attend the course', d: 'Add the course during semester registration and attend classes and assessments.' }
    ],
    notes: [
      'Repeated courses may have capped grades or different GPA rules.',
      'Repeated failures can affect progression, scholarship and student pass sponsorship.'
    ],
    office: 'Faculty Academic Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'repeat_examination',
    title: 'Repeat Examination / Course',
    short: 'Re-sit an exam or repeat a course under university rules',
    group: 'existing',
    intro: 'A repeat examination is not the same as a resit. Depending on {{uniName}} regulations, you may need to repeat the course or sit a replacement examination without attending classes.',
    time: 'Announced after results are released — confirm the exact window.',
    docs: [
      'Latest results statement',
      'Repeat examination / course application form',
      'Payment receipt for the applicable fee'
    ],
    steps: [
      { t: 'Check the regulation that applies', d: 'Confirm whether your case requires a resit, a repeat examination or repeating the whole course.' },
      { t: 'Apply within the window', d: 'Submit the official application; late requests are usually rejected.' },
      { t: 'Pay the required fee', d: 'Use the official payment channel and keep the receipt.' },
      { t: 'Confirm the schedule', d: 'Check the examination timetable or course registration record and prepare accordingly.' }
    ],
    notes: [
      'Repeat attempts may be limited and may affect your GPA or progression.',
      'Verify the exact rules and fees with {{uniName}} before applying.'
    ],
    office: 'Faculty Academic Office / Examinations Unit at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'exam_results',
    title: 'Examination Results',
    short: 'Check your official results and transcripts',
    group: 'existing',
    intro: 'Results are published by {{uniName}} on the official student portal. Check your results, understand the grading scheme and request an official transcript when needed.',
    time: 'Results are released on the published date after each examination period.',
    docs: [
      'Student ID and portal login',
      'Examination slip or course registration record',
      'Fee clearance status (if results are blocked)'
    ],
    steps: [
      { t: 'Check the release date', d: 'Use the academic calendar or registrar announcement.' },
      { t: 'Open the official portal', d: 'Sign in and confirm every registered course appears with a grade.' },
      { t: 'Understand the grading scheme', d: 'Check grade points, GPA/CGPA rules and any incomplete or deferred status.' },
      { t: 'Request official documents', d: 'Apply for an official transcript or results letter through the registrar when required.' }
    ],
    notes: [
      'Screenshot or portal views are not official transcripts.',
      'Contact the registrar immediately if a registered course is missing from your results.'
    ],
    office: 'Registrar / Examinations Unit at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'grade_review',
    title: 'Appeal for Grade Review',
    short: 'Request a review of your grade',
    group: 'existing',
    intro: 'A grade review asks the university to check that marks were recorded and calculated correctly. It is not a request to change academic judgement, and grounds and deadlines are set by {{uniName}}.',
    time: 'A short window after results are released — check the exact deadline.',
    docs: [
      'Results statement',
      'Grade review / appeal form',
      'Evidence supporting the request (if accepted)',
      'Payment receipt if a review fee applies'
    ],
    steps: [
      { t: 'Check the grounds and deadline', d: 'Confirm what can be reviewed — for example calculation or recording errors.' },
      { t: 'Submit the request', d: 'Apply through the official form or portal before the deadline.' },
      { t: 'Pay any review fee', d: 'Use the official channel and keep the receipt.' },
      { t: 'Await the outcome', d: 'The faculty reviews the case and informs you of the decision in writing.' }
    ],
    notes: [
      'A review does not guarantee a grade change.',
      'Seek academic advice before appealing; late submissions are usually rejected.'
    ],
    office: 'Faculty Academic Office / Registrar at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'exam_timetable',
    title: 'Examination Timetable',
    short: 'Check exam dates, times and venues',
    group: 'existing',
    intro: 'The official examination timetable is published by {{uniName}}. Check your personal timetable, venue and reporting time, and recheck close to the exam date because rooms can change.',
    time: 'Published before each examination period.',
    docs: [
      'Student portal access',
      'Examination slip / statement of entry',
      'Student ID card for the exam venue'
    ],
    steps: [
      { t: 'Open the official timetable', d: 'Use the portal or registrar page rather than an unofficial copy.' },
      { t: 'Check each registered course', d: 'Confirm the date, start time, venue and seat or hall details.' },
      { t: 'Check for clashes and accessibility needs', d: 'Report clashes or request adjustments before the deadline.' },
      { t: 'Recheck before the exam', d: 'Venues and times can be updated — check again the day before.' }
    ],
    notes: [
      'Arrive early; late entry rules are set by the examinations unit.',
      'Bring your student ID and only permitted materials.'
    ],
    office: 'Examinations Unit at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'exam_absence',
    title: 'Absence from Examination',
    short: 'Apply when you cannot sit an exam',
    group: 'existing',
    intro: 'If illness or another serious circumstance prevents you from sitting an examination, you must notify {{uniName}} and submit supporting evidence within the official window. Unapproved absence may result in a fail or absent grade.',
    time: 'Notify as soon as possible — evidence is usually due within a few days.',
    docs: [
      'Medical certificate or supporting evidence',
      'Absence from examination form',
      'Student ID and examination details',
      'Any additional documents requested by the faculty'
    ],
    steps: [
      { t: 'Notify the faculty immediately', d: 'Contact the examinations unit or faculty office as soon as you know you cannot attend.' },
      { t: 'Submit the form and evidence', d: 'Follow the official procedure and keep copies of everything you submit.' },
      { t: 'Await the decision', d: 'The university decides whether the absence is approved and what alternative assessment applies.' },
      { t: 'Arrange the alternative assessment', d: 'If approved, confirm the replacement exam or assessment date and requirements.' }
    ],
    notes: [
      'Backdated medical certificates may not be accepted.',
      'An unapproved absence can result in a fail grade for the course.'
    ],
    office: 'Examinations Unit / Faculty Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'credit_transfer',
    title: 'Credit Transfer',
    short: 'Transfer credits from previous study',
    group: 'existing',
    intro: 'Credit transfer is assessed by {{uniName}} against the programme learning outcomes. Approval is not automatic and usually requires detailed course syllabi and official transcripts.',
    time: 'Apply before or during the first semester — deadlines vary.',
    docs: [
      'Official transcripts and certificates',
      'Course syllabi and learning outcomes for the previous courses',
      'Credit transfer application form',
      'Programme coordinator or faculty approval'
    ],
    steps: [
      { t: 'Check the credit transfer policy', d: 'Confirm eligibility, maximum transferable credits and residency requirements.' },
      { t: 'Prepare course syllabi', d: 'Provide detailed descriptions, contact hours and assessment methods for each course.' },
      { t: 'Submit the application', d: 'Apply through the official channel before the deadline.' },
      { t: 'Wait for the faculty decision', d: 'Credits may be approved, partially approved or rejected; check the recorded outcome.' }
    ],
    notes: [
      'Professional accreditation requirements may limit transfers.',
      'Keep originals of transcripts and syllabi; the university may verify them.'
    ],
    office: 'Faculty Academic Office / Registrar at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'study_plan',
    title: 'Study Plan',
    short: 'Plan the courses and credits needed to graduate',
    group: 'existing',
    intro: 'Your study plan maps the core, elective and prerequisite courses needed for graduation at {{uniName}}. Review it with your advisor so you do not miss a prerequisite or a semester-only course.',
    time: 'Review at the start of every semester, especially before course registration.',
    docs: [
      'Programme structure / curriculum handbook',
      'Latest results and registered courses',
      'Student portal study plan or degree audit'
    ],
    steps: [
      { t: 'Open your programme structure', d: 'Identify core, elective, industrial training and language requirements.' },
      { t: 'Check prerequisites and offerings', d: 'Confirm which courses run each semester and what must be completed first.' },
      { t: 'Draft a semester plan', d: 'Balance the credit load and avoid clashes; include backup electives.' },
      { t: 'Review with your advisor', d: 'Ask the programme coordinator to check your plan and graduation requirements.' }
    ],
    notes: [
      'Course offerings can change between semesters.',
      'Keep your plan updated after add/drop and credit transfer decisions.'
    ],
    office: 'Faculty Academic Office / Programme Coordinator at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'academic_warning',
    title: 'Academic Warning',
    short: 'What to do when your GPA or CGPA is below the requirement',
    group: 'existing',
    intro: 'An academic warning or probation means your GPA or CGPA has fallen below the level required by {{uniName}}. Act early: meet your advisor, adjust your study plan and understand the conditions for continuing.',
    time: 'Issued after results are released; response deadlines are set by the faculty.',
    docs: [
      'Results statement showing GPA/CGPA',
      'Academic warning or probation letter',
      'Study plan and advisor notes'
    ],
    steps: [
      { t: 'Understand your status', d: 'Read the warning letter and confirm the required GPA, deadline and any conditions.' },
      { t: 'Meet your academic advisor', d: 'Discuss what went wrong and plan a reduced or rebalanced course load.' },
      { t: 'Create an improvement plan', d: 'Identify support services, repeat options and courses to prioritise.' },
      { t: 'Appeal if there is an error', d: 'If the result or calculation is wrong, use the official appeal process immediately.' }
    ],
    notes: [
      'Repeated warnings can lead to probation or termination of studies.',
      'Academic status can affect scholarship and student pass sponsorship.'
    ],
    office: 'Faculty Academic Office / Student Affairs at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'academic_appeal',
    title: 'Academic Appeal',
    short: 'Appeal a formal academic decision',
    group: 'existing',
    intro: 'An academic appeal challenges a formal decision such as a grade outcome, progression status or termination. Grounds and deadlines are strict and set by {{uniName}}; appeals are not a second attempt at assessment.',
    time: 'Usually a short window after the written decision is issued.',
    docs: [
      'Written decision letter',
      'Academic appeal form',
      'Evidence supporting the stated grounds',
      'Advisor or student support statement, if permitted'
    ],
    steps: [
      { t: 'Check the permitted grounds', d: 'Confirm the decision can be appealed and on what basis (for example procedural error or new evidence).' },
      { t: 'Seek advice before submitting', d: 'Speak to student support or your advisor so your statement is clear and evidence-based.' },
      { t: 'Submit the appeal on time', d: 'Use the official form and attach all supporting documents.' },
      { t: 'Attend the hearing or review', d: 'Present your case as instructed and keep copies of every submission.' },
      { t: 'Review the outcome', d: 'Check the decision letter and whether a further internal appeal stage is available.' }
    ],
    notes: [
      'Appeals usually do not pause the original decision unless the university says so in writing.',
      'Late or unsupported appeals are commonly rejected.'
    ],
    office: 'Registrar / Academic Appeals Committee at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'insurance',
    title: 'Student Insurance',
    short: 'Arrange the health insurance required for your studies',
    group: 'both',
    intro: 'International students are usually required to hold valid health insurance during their studies, and some universities include cover in the enrolment package. Check {{uniName}}\'s requirement before buying a separate policy.',
    time: 'Arrange before arrival or during registration; renew before the policy expires.',
    docs: [
      'Passport and student pass / entry approval',
      'Offer letter or registration confirmation',
      'Existing insurance policy, if you already have one',
      'Payment receipt for the university insurance plan'
    ],
    steps: [
      { t: 'Check the university requirement', d: 'Confirm whether {{uniName}} provides insurance automatically or requires you to buy a panel plan.' },
      { t: 'Compare cover and panel hospitals', d: 'Check outpatient, hospitalisation, exclusions and which clinics are in the panel network.' },
      { t: 'Buy through an official channel', d: 'Use the university panel provider or a licensed insurer and keep the policy certificate.' },
      { t: 'Keep proof and renew on time', d: 'Carry your insurance card or digital certificate and renew before expiry.' }
    ],
    notes: [
      'Buying from an unverified agent can leave you without valid cover.',
      'Insurance does not replace the required medical screening for your student pass.'
    ],
    office: 'International Student Office / Student Affairs at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' },
      { label: 'EMGS official website', url: 'https://educationmalaysia.gov.my/' }
    ]
  },
  {
    id: 'accept_offer',
    title: 'Accept Your Offer',
    short: 'Confirm admission and secure your place',
    group: 'new',
    intro: 'Accepting your offer confirms that you will take up the place at {{uniName}}. Read the conditions carefully and complete acceptance before the deadline in your offer letter.',
    time: 'Before the acceptance deadline stated in your offer letter.',
    docs: [
      'Offer letter and any conditions attached to it',
      'Passport personal details page',
      'Academic transcripts or certificates requested by admissions',
      'Acceptance form or portal confirmation',
      'Deposit or acceptance fee receipt, where required'
    ],
    steps: [
      { t: 'Read the offer and conditions', d: 'Check the programme, campus, intake, fees, English requirements and any conditions you must meet.' },
      { t: 'Activate your applicant portal', d: 'Use the official admissions portal or the instructions in your offer email.' },
      { t: 'Accept the offer online', d: 'Complete the acceptance form and upload any documents requested by {{uniName}}.' },
      { t: 'Pay the acceptance deposit', d: 'Use only the official university payment channel and keep the receipt.' },
      { t: 'Receive written confirmation', d: 'Save the acceptance confirmation or updated offer for your student pass application.' },
      { t: 'Keep copies of everything', d: 'Store digital and printed copies of the offer, acceptance and payment proof.' }
    ],
    notes: [
      'Missing the acceptance deadline may result in your place being released.',
      'Do not pay a deposit to a personal account or an unverified agent.',
      'Conditions in the offer must be satisfied before enrolment.'
    ],
    office: 'Admissions Office / International Student Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'initial_fee_payment',
    title: 'Initial Fee Payment',
    short: 'Pay admission and acceptance fees through official channels',
    group: 'new',
    intro: 'The initial payment secures your admission and may include an acceptance deposit, EMGS-related fees or the first part of tuition. It is separate from later semester fee payments at {{uniName}}.',
    time: 'Within the deadline stated in your offer or invoice.',
    docs: [
      'Offer letter or admission invoice',
      'Applicant or student ID number',
      'Payment reference number',
      'Sponsorship or scholarship letter, if applicable'
    ],
    steps: [
      { t: 'Open the official invoice', d: 'Use the admissions portal or the invoice attached to your offer — not a forwarded message from an agent.' },
      { t: 'Check what the payment covers', d: 'Confirm whether it is an acceptance deposit, EMGS fee, insurance or tuition.' },
      { t: 'Pay through an official channel', d: 'Use the university payment gateway, official bank account or approved counter.' },
      { t: 'Keep the receipt and reference', d: 'Save the transaction reference and receipt until the payment appears in your record.' },
      { t: 'Confirm the payment is recorded', d: 'Check the applicant portal or ask admissions if the status is not updated.' }
    ],
    notes: [
      'Never transfer money to an individual\'s personal account.',
      'Deposits may be non-refundable — check the refund policy before paying.',
      'Keep proof of payment for your student pass and registration steps.'
    ],
    office: 'Finance / Admissions Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  },
  {
    id: 'pre_arrival_preparation',
    title: 'Pre-Arrival Preparation',
    short: 'Insurance, flights, accommodation and airport pickup',
    group: 'new',
    intro: 'Prepare your insurance, flights, accommodation and arrival details before you travel. Good preparation reduces problems at immigration and on your first day at {{uniName}}.',
    time: 'Start 4–8 weeks before departure, after your student pass is approved.',
    docs: [
      'Offer letter and eVAL / student pass approval',
      'Passport with the correct visa or entry approval',
      'Insurance policy or university insurance confirmation',
      'Flight itinerary and arrival terminal details',
      'Accommodation confirmation and airport pickup request (if offered)'
    ],
    steps: [
      { t: 'Book flights to the correct airport', d: 'Check the nearest airport and terminal for {{campusName}} and avoid non-refundable tickets before approval.' },
      { t: 'Arrange insurance', d: 'Confirm whether {{uniName}} provides cover or requires a panel insurance plan.' },
      { t: 'Secure accommodation', d: 'Apply for university housing or verify a private rental before paying any deposit.' },
      { t: 'Request airport pickup', d: 'If the university offers pickup, apply before the deadline and confirm the meeting point.' },
      { t: 'Prepare your documents', d: 'Keep your passport, eVAL, offer letter, insurance and accommodation details in your hand luggage.' },
      { t: 'Share your arrival details', d: 'Send your flight number and arrival time to the university or your accommodation host.' }
    ],
    notes: [
      'Do not book non-refundable travel before your student pass is approved.',
      'Insurance requirements differ by university and pass type.',
      'Keep digital and printed copies of all arrival documents.'
    ],
    office: 'International Student Office at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' },
      { label: 'EMGS official website', url: 'https://educationmalaysia.gov.my/' }
    ]
  },
  {
    id: 'start_studies',
    title: 'Start Your Studies',
    short: 'Orientation, course registration and first classes',
    group: 'new',
    intro: 'Your first weeks at {{uniName}} combine orientation, student account setup, course registration and the start of classes. Complete the administrative steps early so you can focus on studying.',
    time: 'During orientation and the first two weeks of the semester.',
    docs: [
      'Student ID card',
      'Student portal and campus email login',
      'Registration confirmation and offer letter',
      'Programme structure / study plan',
      'Class timetable'
    ],
    steps: [
      { t: 'Attend orientation', d: 'Join the international student briefing and campus orientation sessions.' },
      { t: 'Activate your accounts', d: 'Set up the student portal, campus email, Wi-Fi and learning management system.' },
      { t: 'Register your courses', d: 'Follow your study plan and register before the deadline — open the Course Registration guide.' },
      { t: 'Check your timetable and venues', d: 'Confirm lecture, tutorial and lab locations and resolve clashes.' },
      { t: 'Attend your first classes', d: 'Meet your lecturers, understand assessment methods and note important deadlines.' },
      { t: 'Know your support services', d: 'Locate the library, student affairs, clinic, IT helpdesk and international office.' }
    ],
    notes: [
      'Course registration deadlines are strict; late registration may require approval.',
      'Check the minimum and maximum credit load for your programme.',
      'Read the academic integrity and attendance policies early.'
    ],
    office: 'Faculty Academic Office / Student Affairs at {{uniName}}',
    links: [
      { label: '{{uniName}} official website', url: '{{uniUrl}}' }
    ]
  }
];

window.FAQS = [
  {
    q: 'How do I choose my airport and university?',
    a: 'Use Search to select your arrival airport and your university campus. Both selections are independent and are saved on this device. Airport guidance, university guidance, accommodation, nearby businesses and the campus map all update from these selections.'
  },
  {
    q: 'Why do I see a "select your university" prompt?',
    a: 'Location-based features (accommodation, nearby services, campus navigation and the airport-to-university route) need a university and campus. The app deliberately shows a prompt instead of guessing a campus.'
  },
  {
    q: 'Is the payment real?',
    a: 'No. Payment in this prototype is simulated. No card is charged and no bank or payment provider is connected. Entering demo card details only activates the demo subscription locally.'
  },
  {
    q: 'Are the accommodation listings and businesses real?',
    a: 'No. Every listing, business, opening hour and distance shown is clearly labelled sample data for prototype demonstration. Never use them to arrange a real rental or payment.'
  },
  {
    q: 'How do I switch between New Student and Existing Student mode?',
    a: 'Open Profile → Change Subscription Mode. The app shows your current plan, the new plan and the new monthly price (RM50 or RM5). Nothing changes until you confirm.'
  },
  {
    q: 'Where does the visa and university information come from?',
    a: 'Guides summarise the official process and link to EMGS, the Immigration Department and your university website. Requirements change, so always confirm with the official source before acting.'
  },
  {
    q: 'Does changing my university also change my airport?',
    a: 'No. Airport and university are independent. Changing your university updates university guidance, accommodation, businesses and campus navigation. Changing your airport updates only the airport guide and the airport-to-university route.'
  },
  {
    q: 'Why can’t I search airports in Existing Student Mode?',
    a: 'Airport arrival guidance is part of New Student Mode (RM50/month). Existing Student Mode (RM5/month) focuses on university services, course registration, examinations, results and campus life. You can change your mode from Profile if you need arrival guidance.'
  },
  {
    q: 'What does the Admission & Enrolment guide include?',
    a: 'It covers eight steps: accept your offer, initial fee payment, student pass application, pre-arrival preparation (insurance, flights and accommodation), airport arrival, medical screening, university registration (including student ID and portal activation) and starting your studies.'
  }
];

window.SUPPORT_CATEGORIES = [
  'Airport Arrival',
  'Visa',
  'Accommodation',
  'University Registration',
  'Campus Navigation',
  'Daily Services'
];

