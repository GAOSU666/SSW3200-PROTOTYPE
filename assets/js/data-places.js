/* =====================================================================
   Data layer 3 — Demo accommodation, businesses & campus locations
   EVERY record here is synthetic sample data generated for the prototype.
   The UI labels it as "Sample" and never presents it as a real vacancy.
   ===================================================================== */
(function () {
  'use strict';

  /* ------------------------- Accommodation ------------------------- */
  var ROOM_TEMPLATES = [
    { key: 'hostel', name: 'University Hostel', rent: 420, type: 'Single Room', furnished: true, distanceKm: 0.4, transit: true,
      desc: 'On-campus hostel room allocated by the university. Actual room types, rates and availability are managed by the university housing office.',
      tags: ['On-campus', 'Utilities included', 'Walking distance'], theme: 2 },
    { key: 'vista', name: 'Vista Student Residence', rent: 650, type: 'Single Room', furnished: true, distanceKm: 1.2, transit: true,
      desc: 'Private student residence within walking distance of a campus shuttle stop. Shared pantry and laundry facilities.',
      tags: ['Furnished', 'Shuttle stop', 'Security'], theme: 1 },
    { key: 'harmoni', name: 'Taman Harmoni Shared House', rent: 480, type: 'Shared Room', furnished: false, distanceKm: 2.4, transit: false,
      desc: 'Shared terrace house room in a residential neighbourhood, suited to students who prefer a lower monthly rent.',
      tags: ['Shared bathroom', 'Unfurnished', 'Residential area'], theme: 3 },
    { key: 'lakeview', name: 'Lakeview Student Studio', rent: 900, type: 'Studio', furnished: true, distanceKm: 1.8, transit: true,
      desc: 'Self-contained studio unit with a private bathroom and kitchenette in a serviced residence.',
      tags: ['Private bathroom', 'Kitchenette', 'Furnished'], theme: 4 },
    { key: 'prime', name: 'Prime Master Suite', rent: 1150, type: 'Master Room', furnished: true, distanceKm: 3.1, transit: true,
      desc: 'Master bedroom with attached bathroom inside a shared apartment. Living area and kitchen are shared.',
      tags: ['Attached bathroom', 'Air-conditioned', 'Shared apartment'], theme: 5 },
    { key: 'kolej', name: 'Kolej Heights Apartment', rent: 1200, type: 'Apartment', furnished: true, distanceKm: 4.0, transit: true,
      desc: 'Whole-apartment option for students sharing with friends. Two bedrooms, living area and kitchen.',
      tags: ['Whole unit', 'Sharing possible', 'Parking'], theme: 6 },
    { key: 'jaya', name: 'Taman Jaya Room', rent: 550, type: 'Single Room', furnished: false, distanceKm: 3.6, transit: false,
      desc: 'Unfurnished single room in a low-rise walk-up. Bring your own furniture or negotiate with the landlord.',
      tags: ['Unfurnished', 'Single room', 'Low-rise'], theme: 1 }
  ];

  var DEPOSIT_SAMPLE = 'Sample policy: 2 months security deposit + 1 month advance rent (typical practice, not a quote).';
  var LANDLORD_SAMPLE = { name: 'Sample landlord contact', phone: 'Not published in this prototype', note: 'Contact details would appear only after verification in a real listing.' };

  window.ACCOMMODATIONS = [];
  window.sampleListingsById = {};

  UNIVERSITIES.forEach(function (uni) {
    uni.campuses.forEach(function (campus, ci) {
      ROOM_TEMPLATES.forEach(function (tpl, ti) {
        var id = campus.id + '-room-' + (ti + 1);
        var listing = {
          id: id,
          uniId: uni.id,
          uniName: uni.name,
          campusId: campus.id,
          campusName: campus.name,
          city: campus.city,
          state: campus.state,
          name: tpl.name + ' — ' + campus.city,
          rent: tpl.rent + ci * 20,
          type: tpl.type,
          furnished: tpl.furnished,
          distanceKm: Math.round((tpl.distanceKm + (ti % 3) * 0.15 + ci * 0.1) * 10) / 10,
          transit: tpl.transit,
          desc: tpl.desc,
          tags: tpl.tags,
          theme: tpl.theme,
          deposit: DEPOSIT_SAMPLE,
          landlord: LANDLORD_SAMPLE,
          address: 'Sample address near ' + campus.name + ', ' + campus.city + ' (demo only)',
          mapQuery: campus.mapQuery + ' accommodation area',
          sample: true
        };
        window.ACCOMMODATIONS.push(listing);
        window.sampleListingsById[id] = listing;
      });
    });
  });
  /* --------------------------- Businesses -------------------------- */
  window.BUSINESS_CATEGORIES = [
    { id: 'food', label: 'Food', icon: 'food' },
    { id: 'halal', label: 'Halal Food', icon: 'halal' },
    { id: 'supermarket', label: 'Supermarket', icon: 'cart' },
    { id: 'clinic', label: 'Clinic', icon: 'medical' },
    { id: 'pharmacy', label: 'Pharmacy', icon: 'pill' },
    { id: 'laundry', label: 'Laundry', icon: 'shirt' },
    { id: 'transport', label: 'Transport', icon: 'bus' },
    { id: 'bank', label: 'Banks & ATMs', icon: 'wallet' }
  ];

  var BIZ_TEMPLATES = [
    { cat: 'food', name: 'Kopitiam Corner', desc: 'Local coffee shop serving noodles, rice dishes and toast.', hours: '7:00 AM – 9:00 PM (sample)', distanceKm: 0.8, theme: 3 },
    { cat: 'food', name: 'Nasi Kandar House', desc: 'Rice with a selection of curries and side dishes.', hours: '10:00 AM – 11:00 PM (sample)', distanceKm: 1.9, theme: 6 },
    { cat: 'halal', name: 'Padang Halal Kitchen', desc: 'Halal-certified restaurant with rice and grilled dishes.', hours: '10:00 AM – 10:00 PM (sample)', distanceKm: 1.1, theme: 2 },
    { cat: 'supermarket', name: 'FreshMart Supermarket', desc: 'Daily groceries, fresh produce and household items.', hours: '8:00 AM – 10:00 PM (sample)', distanceKm: 1.6, theme: 1 },
    { cat: 'supermarket', name: 'Mini Market 24', desc: 'Convenience store for snacks, drinks and basics.', hours: '24 hours (sample)', distanceKm: 0.5, theme: 3 },
    { cat: 'clinic', name: 'FamilyCare Clinic', desc: 'General practitioner clinic for minor illnesses and check-ups.', hours: '9:00 AM – 6:00 PM (sample)', distanceKm: 0.9, theme: 5 },
    { cat: 'pharmacy', name: 'HealthPlus Pharmacy', desc: 'Prescription and over-the-counter medicine.', hours: '9:00 AM – 9:00 PM (sample)', distanceKm: 1.0, theme: 2 },
    { cat: 'laundry', name: 'CleanSpin Laundrette', desc: 'Self-service and drop-off laundry services.', hours: '8:00 AM – 10:00 PM (sample)', distanceKm: 0.6, theme: 4 },
    { cat: 'transport', name: 'Nearest Transit Stop', desc: 'Bus stop or rail station serving the campus area.', hours: 'Follow operator schedule (sample)', distanceKm: 1.4, theme: 1 },
    { cat: 'bank', name: 'Bank & ATM (Nearest)', desc: 'Nearest bank branch with ATM services.', hours: 'Branch hours vary (sample)', distanceKm: 2.0, theme: 5 }
  ];

  window.BUSINESSES = [];
  window.businessById = {};

  UNIVERSITIES.forEach(function (uni) {
    uni.campuses.forEach(function (campus, ci) {
      BIZ_TEMPLATES.forEach(function (tpl, bi) {
        var id = campus.id + '-biz-' + (bi + 1);
        var biz = {
          id: id,
          uniId: uni.id,
          uniName: uni.name,
          campusId: campus.id,
          campusName: campus.name,
          name: tpl.name + ' (' + campus.city + ')',
          category: tpl.cat,
          desc: tpl.desc,
          hours: tpl.hours,
          distanceKm: Math.round((tpl.distanceKm + ci * 0.2 + (bi % 2) * 0.1) * 10) / 10,
          address: 'Sample address, ' + campus.city + ', ' + campus.state + ' (demo only)',
          phone: 'Not published in this prototype',
          theme: tpl.theme,
          mapQuery: campus.mapQuery + ' nearby ' + tpl.name,
          sample: true
        };
        window.BUSINESSES.push(biz);
        window.businessById[id] = biz;
      });
    });
  });
  /* ------------------------ Campus locations ----------------------- */
  window.LOCATION_CATEGORIES = [
    { id: 'faculty', label: 'Faculty Buildings', icon: 'building' },
    { id: 'library', label: 'Library', icon: 'book' },
    { id: 'affairs', label: 'Student Affairs', icon: 'users' },
    { id: 'intl', label: 'International Office', icon: 'globe' },
    { id: 'lecture', label: 'Lecture Halls', icon: 'presentation' },
    { id: 'lab', label: 'Laboratories', icon: 'flask' },
    { id: 'cafeteria', label: 'Cafeteria', icon: 'food' },
    { id: 'clinic', label: 'Clinic', icon: 'medical' },
    { id: 'prayer', label: 'Mosque / Prayer Room', icon: 'mosque' },
    { id: 'sports', label: 'Sports Centre', icon: 'sports' },
    { id: 'parking', label: 'Parking Area', icon: 'parking' }
  ];

  var LOCATION_TEMPLATES = [
    { cat: 'faculty', name: 'Faculty of Engineering', building: 'Block A', hours: 'Mon–Fri, 8:00 AM – 5:00 PM (typical)', pos: [24, 30], desc: 'Teaching and administrative block for engineering programmes. Lecture rooms, labs and academic offices are located here.' },
    { cat: 'library', name: 'Main Library', building: 'Library Building', hours: 'Mon–Sat (check the campus library page)', pos: [63, 22], desc: 'Central library with borrowing, study areas, computers and database access. Bring your student ID for entry.' },
    { cat: 'affairs', name: 'Student Affairs Office', building: 'Administration Block', hours: 'Mon–Fri, 8:00 AM – 5:00 PM (typical)', pos: [43, 45], desc: 'Handles student cards, co-curricular activities, welfare and general student enquiries.' },
    { cat: 'intl', name: 'International Student Office', building: 'Administration Block, Level 1', hours: 'Mon–Fri (counter hours vary)', pos: [30, 58], desc: 'Support for international students including pass matters, arrival reporting and document submissions.' },
    { cat: 'lecture', name: 'Main Lecture Hall', building: 'Lecture Complex', hours: 'According to timetable', pos: [70, 52], desc: 'Large lecture theatre used for common courses and university briefings.' },
    { cat: 'lab', name: 'Science Laboratories', building: 'Block C', hours: 'According to timetable / lab booking', pos: [56, 68], desc: 'Teaching laboratories for science and engineering practical sessions. Lab coats and closed shoes may be required.' },
    { cat: 'cafeteria', name: 'Campus Cafeteria', building: 'Student Centre', hours: 'Around 7:00 AM – 8:00 PM (sample)', pos: [18, 73], desc: 'Food court with local and halal options, plus seating for group study.' },
    { cat: 'clinic', name: 'Campus Health Clinic', building: 'Health Centre', hours: 'Mon–Fri (confirm with the clinic)', pos: [78, 36], desc: 'Basic medical consultation and first aid for students. For emergencies, call the campus emergency line.' },
    { cat: 'prayer', name: 'Mosque / Prayer Room', building: 'Near Student Centre', hours: 'Open daily', pos: [48, 80], desc: 'Prayer facilities for Muslim students and staff. Wudhu areas are available.' },
    { cat: 'sports', name: 'Sports Centre', building: 'Sports Complex', hours: 'Daily (booking may be required)', pos: [83, 74], desc: 'Indoor courts, gym and field facilities. Some activities require booking through the sports unit.' },
    { cat: 'parking', name: 'Visitor Parking Area', building: 'Entrance Zone', hours: 'Daily', pos: [12, 47], desc: 'Short-term parking near the main entrance. Check campus parking rules and rates before parking.' },
    { cat: 'faculty', name: 'Faculty of Business', building: 'Block B', hours: 'Mon–Fri, 8:00 AM – 5:00 PM (typical)', pos: [38, 18], desc: 'Teaching and administrative block for business and management programmes.' }
  ];

  window.CAMPUS_LOCATIONS = [];
  window.campusLocationsById = {};
  window.CAMPUS_MAP_NOTE = 'Illustrative campus map for this prototype — positions are not to scale and do not represent the real campus layout.';

  UNIVERSITIES.forEach(function (uni) {
    uni.campuses.forEach(function (campus, ci) {
      LOCATION_TEMPLATES.forEach(function (tpl, li) {
        var id = campus.id + '-loc-' + (li + 1);
        var jitterX = ((li % 3) - 1) * 2 + ci;
        var jitterY = ((li % 2) - 1) * 2;
        var loc = {
          id: id,
          uniId: uni.id,
          campusId: campus.id,
          campusName: campus.name,
          name: tpl.name,
          building: tpl.building,
          category: tpl.cat,
          hours: tpl.hours,
          desc: tpl.desc,
          x: Math.max(8, Math.min(92, tpl.pos[0] + jitterX)),
          y: Math.max(10, Math.min(90, tpl.pos[1] + jitterY)),
          mapQuery: campus.mapQuery + ' ' + tpl.name,
          sample: true
        };
        window.CAMPUS_LOCATIONS.push(loc);
        window.campusLocationsById[id] = loc;
      });
    });
  });
})();
