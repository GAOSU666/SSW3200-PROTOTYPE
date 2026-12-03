/* =====================================================================
   Data layer 1 — Plans & Airports
   Fares, facilities and contacts are NOT invented. Links point to
   official operators; demo content is labelled in the UI.
   ===================================================================== */
window.PLANS = {
  new: {
    id: 'new',
    name: 'New Student Mode',
    shortName: 'New Student',
    price: 50,
    tagline: 'For students preparing to arrive in Malaysia',
    features: [
      'Arrival Guide & airport transfer',
      'Admission & enrolment (8 steps)',
      'Student pass & visa application',
      'All Existing Student services'
    ]
  },
  existing: {
    id: 'existing',
    name: 'Existing Student Mode',
    shortName: 'Existing Student',
    price: 5,
    tagline: 'For students already studying in Malaysia',
    features: [
      'Visa renewal',
      'Course registration, add/drop & change',
      'Examinations, results & appeals',
      'University services & accommodation'
    ]
  }
};

window.PLAN_MATRIX = [
  { feature: 'Monthly Price', new: 'RM50', existing: 'RM5' },
  { feature: 'Airport Arrival Guide', new: true, existing: false },
  { feature: 'Admission & Enrolment Guide', new: true, existing: false },
  { feature: 'Visa Application Guide', new: true, existing: false },
  { feature: 'Visa Renewal Guide', new: true, existing: true },
  { feature: 'Course Registration & Changes', new: true, existing: true },
  { feature: 'Examination, Results & Appeals', new: true, existing: true },
  { feature: 'Insurance Guidance', new: true, existing: true },
  { feature: 'Registration Guide', new: true, existing: true },
  { feature: 'Campus Navigation', new: true, existing: true },
  { feature: 'Accommodation Guide', new: true, existing: true },
  { feature: 'Nearby Businesses', new: true, existing: true },
  { feature: 'Human Support', new: true, existing: true }
];

window.AIRPORTS = [
  {
    id: 'klia',
    code: 'KUL',
    name: 'Kuala Lumpur International Airport',
    short: 'KLIA',
    city: 'Sepang',
    state: 'Selangor',
    terminals: ['Terminal 1 (Main Terminal Building)', 'Terminal 2 (klia2)'],
    theme: 1,
    overview: 'Malaysia\'s main international gateway, located in Sepang, Selangor, roughly 45–60 km south of Kuala Lumpur. Terminal 1 handles full-service carriers while Terminal 2 (klia2) serves low-cost carriers. Both terminals have separate arrival halls, so check your arrival terminal before arranging transport.',
    facilities: [
      'Immigration and customs counters in both terminals',
      'Baggage reclaim and lost-and-found services',
      'SIM card counters and money exchange in arrival halls',
      'Food outlets and convenience stores',
      'Airport information counters and help desks',
      'Wheelchair and special assistance (request with your airline)'
    ],
    facilitiesNote: 'Facilities are terminal-specific. Confirm opening hours and locations at the airport information counter — this prototype does not reproduce live airport data.',
    arrivalSteps: [
      { t: 'Arrival at Airport', d: 'Land at Terminal 1 or Terminal 2 and follow the "Arrivals / Immigration" signs. Keep your passport, boarding pass and university documents in your hand luggage.' },
      { t: 'Immigration Check', d: 'Join the foreign passport queue. Present your passport, visa/eVAL or entry approval, and admission letter if requested.' },
      { t: 'Baggage Collection', d: 'Check the baggage claim screen for your flight and belt. Report damaged or missing baggage at the airline desk before leaving the hall.' },
      { t: 'Customs Clearance', d: 'Use the green channel for nothing to declare, or the red channel for restricted/declared goods.' },
      { t: 'Arrival Hall', d: 'Exit into the arrival hall. Buy a SIM card, withdraw cash, then continue by KLIA Ekspres, bus, taxi or e-hailing.' }
    ],
    immigration: {
      docs: [
        'Passport valid for at least 6 months (check the requirement for your nationality)',
        'Student pass approval / eVAL, or the correct entry pass for your visa category',
        'University offer letter and admission documents',
        'Printed accommodation and onward travel details',
        'Malaysia Digital Arrival Card (MDAC) confirmation, where applicable'
      ],
      note: 'Entry requirements depend on nationality and are updated by Malaysian authorities. Confirm with the Immigration Department of Malaysia, EMGS and your university before travelling.'
    },
    transport: [
      { name: 'KLIA Ekspres (Airport Train)', desc: 'Non-stop train from KLIA to KL Sentral.', destination: 'KL Sentral, Kuala Lumpur', link: { label: 'KLIA Ekspres official site', url: 'https://www.kliaekspres.com/' }, note: 'Fare and schedule: check the official site.' },
      { name: 'Airport Bus', desc: 'Express and local buses connect the terminals with KL Sentral and other city points.', destination: 'Kuala Lumpur and selected city points', link: { label: 'Malaysia Airports — transport info', url: 'https://www.malaysiaairports.com.my/' }, note: 'Operators and fares vary by terminal — verify before boarding.' },
      { name: 'Airport Taxi', desc: 'Metered or coupon taxis are available at official taxi counters in the arrival hall.', destination: 'Addresses in Peninsular Malaysia', link: { label: 'Airport taxi information', url: 'https://www.malaysiaairports.com.my/' }, note: 'Use official counters only; fares follow the airport taxi system.' },
      { name: 'E-hailing (Grab and others)', desc: 'Book through the app and meet the driver at the designated e-hailing pick-up point.', destination: 'Addresses within the app service area', link: { label: 'Grab Malaysia', url: 'https://www.grab.com/my/' }, note: 'The in-app quote is the confirmed price.' },
      { name: 'Private Pickup / University Arrangement', desc: 'Some universities offer airport pickup for new international students — apply in advance.', destination: 'Your campus', link: { label: 'Ask your university international office', url: 'university-guide.html' }, note: 'Confirm eligibility, cut-off dates and the meeting point.' }
    ],
    services: [
      { icon: 'sim', name: 'SIM Card', desc: 'Prepaid SIM counters in the arrival halls; passport registration required.' },
      { icon: 'cash', name: 'Money Exchange', desc: 'Currency exchange counters in both terminals. Compare rates first.' },
      { icon: 'wallet', name: 'ATM', desc: 'ATMs from major Malaysian banks on arrival and departure levels.' },
      { icon: 'food', name: 'Food', desc: 'Cafés and convenience stores across both terminals, some 24 hours.' },
      { icon: 'info', name: 'Information Counter', desc: 'Help with directions, transport and lost items.' },
      { icon: 'phone', name: 'Emergency Contact', desc: 'Emergency and security numbers are displayed at help desks and on signage.' }
    ],
    official: { label: 'Malaysia Airports (KLIA)', url: 'https://www.malaysiaairports.com.my/' },
    mapQuery: 'Kuala Lumpur International Airport',
    tip: 'Terminal 1 and Terminal 2 are separate buildings. Confirm your arrival terminal before arranging pickup.'
  },
  {
    id: 'pen',
    code: 'PEN',
    name: 'Penang International Airport',
    short: 'Penang Airport',
    city: 'Bayan Lepas',
    state: 'Penang',
    terminals: ['Single passenger terminal'],
    theme: 5,
    overview: 'The main airport serving Penang island, located in Bayan Lepas in the south of the island. It is a compact single-terminal airport and the usual arrival point for institutions in Penang and nearby mainland areas.',
    facilities: [
      'Single arrival hall with immigration and customs',
      'Baggage reclaim area',
      'SIM card and money exchange counters (limited hours)',
      'Food outlets and convenience stores',
      'Information counter inside the terminal',
      'Taxi and e-hailing pick-up outside arrivals'
    ],
    facilitiesNote: 'Penang Airport is smaller than KLIA and not every service operates 24 hours. Confirm with the airport information counter.',
    arrivalSteps: [
      { t: 'Arrival at Airport', d: 'Arrive at the single passenger terminal and follow the "Arrivals / Immigration" signs.' },
      { t: 'Immigration Check', d: 'Present your passport, entry approval/eVAL and university admission documents to the immigration officer.' },
      { t: 'Baggage Collection', d: 'Collect your baggage from the belt shown on the arrival screen.' },
      { t: 'Customs Clearance', d: 'Proceed through customs and declare restricted items in the red channel.' },
      { t: 'Arrival Hall', d: 'Meet your pickup or take a taxi, bus or e-hailing from the designated pick-up area.' }
    ],
    immigration: {
      docs: [
        'Passport valid for at least 6 months',
        'Student pass approval / eVAL or the correct entry pass',
        'University offer letter and admission documents',
        'Accommodation details for the arrival day',
        'Malaysia Digital Arrival Card (MDAC) confirmation, where applicable'
      ],
      note: 'Requirements are set by Malaysian immigration authorities and may change. Verify with the Immigration Department, EMGS and your university.'
    },
    transport: [
      { name: 'Public Bus', desc: 'Rapid Penang buses connect the airport with Komtar and other parts of the island.', destination: 'George Town / Komtar and selected routes', link: { label: 'Rapid Penang official site', url: 'https://www.rapidpg.com.my/' }, note: 'Routes and fares: check the operator website.' },
      { name: 'Airport Taxi', desc: 'Taxis are available from the official taxi counter in the arrival hall.', destination: 'Penang island and mainland destinations', link: { label: 'Malaysia Airports (Penang)', url: 'https://www.malaysiaairports.com.my/' }, note: 'Buy a taxi coupon at the counter where applicable.' },
      { name: 'E-hailing', desc: 'Pick-up at the designated e-hailing area outside the terminal.', destination: 'Service areas across Penang', link: { label: 'Grab Malaysia', url: 'https://www.grab.com/my/' }, note: 'The in-app fare is the confirmed price.' },
      { name: 'Private Pickup / University Arrangement', desc: 'Some institutions arrange pickup for new international students.', destination: 'Your campus', link: { label: 'Contact your university', url: 'university-guide.html' }, note: 'Confirm arrangements in advance.' }
    ],
    services: [
      { icon: 'sim', name: 'SIM Card', desc: 'Prepaid SIM kiosks in the arrival area; hours may be limited.' },
      { icon: 'cash', name: 'Money Exchange', desc: 'Exchange counters inside the terminal.' },
      { icon: 'wallet', name: 'ATM', desc: 'ATMs in the terminal building.' },
      { icon: 'food', name: 'Food', desc: 'Cafés and convenience stores inside the terminal.' },
      { icon: 'info', name: 'Information Counter', desc: 'Directions and transport help.' },
      { icon: 'phone', name: 'Emergency Contact', desc: 'Emergency numbers are displayed in the terminal.' }
    ],
    official: { label: 'Malaysia Airports (Penang)', url: 'https://www.malaysiaairports.com.my/' },
    mapQuery: 'Penang International Airport',
    tip: 'Penang Airport has no rail link — plan for bus, taxi or e-hailing.'
  },
  {
    id: 'bki',
    code: 'BKI',
    name: 'Kota Kinabalu International Airport',
    short: 'Kota Kinabalu Airport',
    city: 'Kota Kinabalu',
    state: 'Sabah',
    terminals: ['Terminal 1', 'Terminal 2'],
    theme: 2,
    overview: 'The main gateway to Sabah, located about 8 km from Kota Kinabalu city centre. Terminal 1 handles most international and domestic flights, while Terminal 2 mainly serves low-cost carriers. Check your arrival terminal carefully.',
    facilities: [
      'Immigration and customs clearance in Terminal 1',
      'Baggage reclaim areas',
      'SIM card and money exchange counters (limited hours)',
      'Food and beverage outlets',
      'Information counters',
      'Airport taxi and e-hailing pick-up'
    ],
    facilitiesNote: 'Facilities differ between Terminal 1 and Terminal 2. Confirm availability at the information counter on arrival.',
    arrivalSteps: [
      { t: 'Arrival at Airport', d: 'Land at Terminal 1 or Terminal 2 and follow the arrival signs.' },
      { t: 'Immigration Check', d: 'Present your passport, entry approval/eVAL and university documents.' },
      { t: 'Baggage Collection', d: 'Collect your baggage from the belt shown for your flight.' },
      { t: 'Customs Clearance', d: 'Proceed through customs and declare any restricted items.' },
      { t: 'Arrival Hall', d: 'Continue with an airport taxi, e-hailing or a pre-arranged university pickup.' }
    ],
    immigration: {
      docs: [
        'Passport valid for at least 6 months',
        'Student pass approval / eVAL or the correct entry pass',
        'University offer letter and admission documents',
        'Accommodation and onward travel details',
        'Malaysia Digital Arrival Card (MDAC) confirmation, where applicable'
      ],
      note: 'Sabah applies its own state immigration procedures for some pass types. Confirm your entry requirements with the Immigration Department of Malaysia and your university before travel.'
    },
    transport: [
      { name: 'Airport Taxi', desc: 'Official airport taxis operate from the designated taxi stand; buy a coupon where required.', destination: 'Kota Kinabalu city and surrounding areas', link: { label: 'Malaysia Airports (BKI)', url: 'https://www.malaysiaairports.com.my/' }, note: 'Fares follow the airport taxi system.' },
      { name: 'E-hailing', desc: 'Book at the designated pick-up point outside the terminal.', destination: 'Service areas in Kota Kinabalu', link: { label: 'Grab Malaysia', url: 'https://www.grab.com/my/' }, note: 'The app quote is the confirmed fare.' },
      { name: 'Public Bus', desc: 'Local bus services connect the airport area with parts of the city.', destination: 'Kota Kinabalu city', link: { label: 'Ask the airport information counter', url: 'https://www.malaysiaairports.com.my/' }, note: 'Routes and hours vary — verify locally.' },
      { name: 'Private Pickup / University Arrangement', desc: 'Universities in Sabah may arrange pickup for new international students.', destination: 'Your campus', link: { label: 'Contact your university', url: 'university-guide.html' }, note: 'Apply in advance and confirm the meeting point.' }
    ],
    services: [
      { icon: 'sim', name: 'SIM Card', desc: 'Prepaid SIM counters in the terminal; hours may be limited.' },
      { icon: 'cash', name: 'Money Exchange', desc: 'Exchange counters during operating hours.' },
      { icon: 'wallet', name: 'ATM', desc: 'ATMs inside the terminal building.' },
      { icon: 'food', name: 'Food', desc: 'Cafés and convenience stores in the terminal.' },
      { icon: 'info', name: 'Information Counter', desc: 'Help with transport, directions and airport services.' },
      { icon: 'phone', name: 'Emergency Contact', desc: 'Emergency numbers are posted at the information counter.' }
    ],
    official: { label: 'Malaysia Airports (BKI)', url: 'https://www.malaysiaairports.com.my/' },
    mapQuery: 'Kota Kinabalu International Airport',
    tip: 'Terminal 1 and Terminal 2 are separate. Confirm your arrival terminal before booking a pickup.'
  },
  {
    id: 'kch',
    code: 'KCH',
    name: 'Kuching International Airport',
    short: 'Kuching Airport',
    city: 'Kuching',
    state: 'Sarawak',
    terminals: ['Main terminal'],
    theme: 4,
    overview: 'The main airport for Kuching, Sarawak, located about 10 km south of the city centre. It serves domestic and limited international routes through a single main terminal.',
    facilities: [
      'Single arrival hall with immigration and customs',
      'Baggage reclaim area',
      'SIM card and money exchange counters (limited hours)',
      'Food outlets and convenience stores',
      'Information counter',
      'Airport taxi and e-hailing pick-up'
    ],
    facilitiesNote: 'Not every service is available 24 hours. Confirm details with the airport information counter.',
    arrivalSteps: [
      { t: 'Arrival at Airport', d: 'Arrive at the main terminal and follow the arrival signs.' },
      { t: 'Immigration Check', d: 'Present your passport, entry approval/eVAL and university admission documents.' },
      { t: 'Baggage Collection', d: 'Collect your baggage from the belt shown for your flight.' },
      { t: 'Customs Clearance', d: 'Proceed through customs and declare restricted items if required.' },
      { t: 'Arrival Hall', d: 'Take a taxi or e-hailing, or meet your university pickup.' }
    ],
    immigration: {
      docs: [
        'Passport valid for at least 6 months',
        'Student pass approval / eVAL or the correct entry pass',
        'University offer letter and admission documents',
        'Accommodation details for arrival day',
        'Malaysia Digital Arrival Card (MDAC) confirmation, where applicable'
      ],
      note: 'Sarawak applies its own state immigration procedures for some pass types. Confirm entry requirements with the Immigration Department of Malaysia and your university before travelling.'
    },
    transport: [
      { name: 'Airport Taxi', desc: 'Taxis are available at the airport taxi stand; buy a coupon where required.', destination: 'Kuching city and nearby areas', link: { label: 'Malaysia Airports (KCH)', url: 'https://www.malaysiaairports.com.my/' }, note: 'Fares follow the airport taxi system.' },
      { name: 'E-hailing', desc: 'Book at the designated pick-up point outside the terminal.', destination: 'Service areas in Kuching', link: { label: 'Grab Malaysia', url: 'https://www.grab.com/my/' }, note: 'The app quote is the confirmed fare.' },
      { name: 'Public Bus', desc: 'Local buses connect the airport with parts of Kuching.', destination: 'Kuching city', link: { label: 'Ask the information counter', url: 'https://www.malaysiaairports.com.my/' }, note: 'Routes and hours vary — verify locally.' },
      { name: 'Private Pickup / University Arrangement', desc: 'Institutions in Sarawak may arrange arrival pickup.', destination: 'Your campus', link: { label: 'Contact your university', url: 'university-guide.html' }, note: 'Confirm in advance.' }
    ],
    services: [
      { icon: 'sim', name: 'SIM Card', desc: 'Prepaid SIM counters during operating hours.' },
      { icon: 'cash', name: 'Money Exchange', desc: 'Exchange counters inside the terminal.' },
      { icon: 'wallet', name: 'ATM', desc: 'ATMs in the terminal building.' },
      { icon: 'food', name: 'Food', desc: 'Cafés and convenience stores.' },
      { icon: 'info', name: 'Information Counter', desc: 'Directions and transport help.' },
      { icon: 'phone', name: 'Emergency Contact', desc: 'Emergency numbers displayed in the terminal.' }
    ],
    official: { label: 'Malaysia Airports (KCH)', url: 'https://www.malaysiaairports.com.my/' },
    mapQuery: 'Kuching International Airport',
    tip: 'Kuching Airport has no rail link — use taxi, e-hailing or a pre-arranged pickup.'
  },
  {
    id: 'szb',
    code: 'SZB',
    name: 'Sultan Abdul Aziz Shah Airport (Subang SkyPark)',
    short: 'Subang SkyPark',
    city: 'Subang',
    state: 'Selangor',
    terminals: ['SkyPark Terminal'],
    theme: 6,
    overview: 'A city airport in Subang, Selangor, serving turboprop and selected jet operations. It is close to Subang Jaya and Bandar Sunway, which suits some private universities, but it handles far fewer international flights than KLIA.',
    facilities: [
      'Single SkyPark terminal with arrival facilities',
      'Baggage reclaim area',
      'Limited SIM card and money exchange services',
      'Cafés and convenience stores',
      'Information counter',
      'Taxi and e-hailing pick-up'
    ],
    facilitiesNote: 'This is a smaller city airport. International arrival services are limited — check with your airline and the airport information counter.',
    arrivalSteps: [
      { t: 'Arrival at Airport', d: 'Arrive at the SkyPark terminal and follow the arrival signs.' },
      { t: 'Immigration Check', d: 'Present your passport, entry approval/eVAL and university documents where international arrival facilities apply.' },
      { t: 'Baggage Collection', d: 'Collect your baggage from the arrival belt.' },
      { t: 'Customs Clearance', d: 'Proceed through customs.' },
      { t: 'Arrival Hall', d: 'Take a taxi or e-hailing to your campus — Subang Jaya is a short drive away.' }
    ],
    immigration: {
      docs: [
        'Passport valid for at least 6 months',
        'Student pass approval / eVAL or the correct entry pass',
        'University offer letter and admission documents',
        'Accommodation details for arrival day',
        'Malaysia Digital Arrival Card (MDAC) confirmation, where applicable'
      ],
      note: 'International arrival facilities at Subang are limited. Confirm with your airline, the Immigration Department and your university before booking a flight here.'
    },
    transport: [
      { name: 'E-hailing', desc: 'Book at the designated pick-up point at the terminal.', destination: 'Subang Jaya, Sunway and Klang Valley', link: { label: 'Grab Malaysia', url: 'https://www.grab.com/my/' }, note: 'The app quote is the confirmed fare.' },
      { name: 'Airport Taxi', desc: 'Taxis are available at the terminal taxi stand.', destination: 'Klang Valley destinations', link: { label: 'Subang SkyPark', url: 'https://www.subangskypark.com/' }, note: 'Fares follow the airport taxi system.' },
      { name: 'Public Bus', desc: 'Local bus and feeder services connect the airport with surrounding areas.', destination: 'Subang and nearby townships', link: { label: 'Ask the information counter', url: 'https://www.subangskypark.com/' }, note: 'Routes and hours vary — verify locally.' },
      { name: 'Private Pickup / University Arrangement', desc: 'Some institutions near Subang arrange pickup.', destination: 'Your campus', link: { label: 'Contact your university', url: 'university-guide.html' }, note: 'Confirm in advance.' }
    ],
    services: [
      { icon: 'sim', name: 'SIM Card', desc: 'Limited prepaid SIM services — check availability on arrival.' },
      { icon: 'cash', name: 'Money Exchange', desc: 'Limited currency exchange services.' },
      { icon: 'wallet', name: 'ATM', desc: 'ATMs near the terminal building.' },
      { icon: 'food', name: 'Food', desc: 'Cafés and convenience stores in the terminal.' },
      { icon: 'info', name: 'Information Counter', desc: 'Directions and transport help.' },
      { icon: 'phone', name: 'Emergency Contact', desc: 'Emergency numbers displayed in the terminal.' }
    ],
    official: { label: 'Subang SkyPark official site', url: 'https://www.subangskypark.com/' },
    mapQuery: 'Sultan Abdul Aziz Shah Airport Subang',
    tip: 'Only limited international arrivals operate here. If you hold a student pass, check whether your flight can arrive at Subang before booking.'
  },
  {
    id: 'jhb',
    code: 'JHB',
    name: 'Senai International Airport',
    short: 'Senai Airport',
    city: 'Johor Bahru',
    state: 'Johor',
    terminals: ['Main terminal'],
    theme: 3,
    overview: 'The airport serving Johor Bahru in southern Johor, located in Senai about 30 km from the city centre. It handles domestic and selected international flights and is the arrival point for institutions in Johor.',
    facilities: [
      'Main terminal with immigration and customs',
      'Baggage reclaim area',
      'SIM card and money exchange counters (limited hours)',
      'Food outlets and convenience stores',
      'Information counter',
      'Airport taxi and e-hailing pick-up'
    ],
    facilitiesNote: 'Services are limited outside peak hours. Confirm details with the airport information counter.',
    arrivalSteps: [
      { t: 'Arrival at Airport', d: 'Arrive at the main terminal and follow the arrival signs.' },
      { t: 'Immigration Check', d: 'Present your passport, entry approval/eVAL and university admission documents.' },
      { t: 'Baggage Collection', d: 'Collect your baggage from the belt shown for your flight.' },
      { t: 'Customs Clearance', d: 'Proceed through customs and declare restricted items if required.' },
      { t: 'Arrival Hall', d: 'Take the airport bus, taxi or e-hailing towards Johor Bahru or your campus.' }
    ],
    immigration: {
      docs: [
        'Passport valid for at least 6 months',
        'Student pass approval / eVAL or the correct entry pass',
        'University offer letter and admission documents',
        'Accommodation details for arrival day',
        'Malaysia Digital Arrival Card (MDAC) confirmation, where applicable'
      ],
      note: 'Entry requirements are set by Malaysian immigration authorities. Verify with the Immigration Department, EMGS and your university before travelling.'
    },
    transport: [
      { name: 'Airport Bus', desc: 'Shuttle and public bus services connect Senai Airport with Johor Bahru city.', destination: 'Johor Bahru (JB Sentral area)', link: { label: 'Senai Airport official site', url: 'https://www.senaiairport.com/' }, note: 'Routes, fares and hours: check the operator.' },
      { name: 'Airport Taxi', desc: 'Taxis are available at the airport taxi stand; buy a coupon where required.', destination: 'Johor Bahru and surrounding areas', link: { label: 'Senai Airport official site', url: 'https://www.senaiairport.com/' }, note: 'Fares follow the airport taxi system.' },
      { name: 'E-hailing', desc: 'Book at the designated pick-up point outside the terminal.', destination: 'Service areas in Johor', link: { label: 'Grab Malaysia', url: 'https://www.grab.com/my/' }, note: 'The app quote is the confirmed fare.' },
      { name: 'Private Pickup / University Arrangement', desc: 'Institutions in Johor may arrange arrival pickup.', destination: 'Your campus', link: { label: 'Contact your university', url: 'university-guide.html' }, note: 'Confirm in advance.' }
    ],
    services: [
      { icon: 'sim', name: 'SIM Card', desc: 'Prepaid SIM counters during operating hours.' },
      { icon: 'cash', name: 'Money Exchange', desc: 'Limited exchange services.' },
      { icon: 'wallet', name: 'ATM', desc: 'ATMs in the terminal building.' },
      { icon: 'food', name: 'Food', desc: 'Cafés and convenience stores.' },
      { icon: 'info', name: 'Information Counter', desc: 'Directions and transport help.' },
      { icon: 'phone', name: 'Emergency Contact', desc: 'Emergency numbers displayed in the terminal.' }
    ],
    official: { label: 'Senai Airport official site', url: 'https://www.senaiairport.com/' },
    mapQuery: 'Senai International Airport',
    tip: 'Senai Airport is about 30 km from Johor Bahru city centre — allow extra time for the airport bus or e-hailing.'
  }
];
