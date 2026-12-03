/* =====================================================================
   Data layer 2 — Universities & campuses
   Campus addresses/websites are real institution references. Policies are
   intentionally NOT written here: guides link to official pages instead.
   ===================================================================== */
window.UNIVERSITIES = [
  {
    id: 'upm',
    name: 'Universiti Putra Malaysia',
    short: 'UPM',
    initials: 'UPM',
    type: 'Public university',
    city: 'Serdang',
    state: 'Selangor',
    theme: 2,
    website: 'https://www.upm.edu.my/',
    intro: 'A public research university in Serdang, Selangor, with a large green campus and a broad range of undergraduate and postgraduate programmes. Its main campus is in Serdang, with an additional campus in Bintulu, Sarawak.',
    campuses: [
      { id: 'upm_serdang', name: 'Serdang Campus', city: 'Serdang', state: 'Selangor', address: 'Universiti Putra Malaysia, 43400 Serdang, Selangor', mapQuery: 'Universiti Putra Malaysia Serdang' },
      { id: 'upm_bintulu', name: 'Bintulu Campus', city: 'Bintulu', state: 'Sarawak', address: 'UPM Bintulu Campus, 97008 Bintulu, Sarawak', mapQuery: 'Universiti Putra Malaysia Bintulu Campus' }
    ],
    officeNote: 'International Student Office (ISO) — walk-in hours, email and telephone are published on the UPM website. Confirm before visiting.'
  },
  {
    id: 'um',
    name: 'Universiti Malaya',
    short: 'UM',
    initials: 'UM',
    type: 'Public university',
    city: 'Kuala Lumpur',
    state: 'Kuala Lumpur',
    theme: 1,
    website: 'https://www.um.edu.my/',
    intro: 'Malaysia\'s oldest university, located on a campus in Kuala Lumpur. It offers a wide range of programmes and hosts a large international student community.',
    campuses: [
      { id: 'um_kl', name: 'Kuala Lumpur Campus', city: 'Kuala Lumpur', state: 'Kuala Lumpur', address: 'Universiti Malaya, 50603 Kuala Lumpur', mapQuery: 'Universiti Malaya Kuala Lumpur' }
    ],
    officeNote: 'International Student Office / Help Desk — contact details and counter hours are published on the UM website.'
  },
  {
    id: 'monash',
    name: 'Monash University Malaysia',
    short: 'Monash Malaysia',
    initials: 'M',
    type: 'Private university (international branch campus)',
    city: 'Subang Jaya',
    state: 'Selangor',
    theme: 4,
    website: 'https://www.monash.edu.my/',
    intro: 'The Malaysian branch campus of Monash University, located in Bandar Sunway, Subang Jaya. It follows the Australian academic calendar and offers a range of undergraduate and postgraduate programmes.',
    campuses: [
      { id: 'monash_subang', name: 'Subang Jaya Campus', city: 'Subang Jaya', state: 'Selangor', address: 'Monash University Malaysia, Jalan Lagoon Selatan, 47500 Bandar Sunway, Selangor', mapQuery: 'Monash University Malaysia Bandar Sunway' }
    ],
    officeNote: 'Student Experience / International Student Support — contact details are published on the Monash Malaysia website.'
  },
  {
    id: 'taylors',
    name: 'Taylor\'s University',
    short: 'Taylor\'s',
    initials: 'TU',
    type: 'Private university',
    city: 'Subang Jaya',
    state: 'Selangor',
    theme: 3,
    website: 'https://university.taylors.edu.my/',
    intro: 'A private university with its Lakeside Campus in Subang Jaya, Selangor. It offers foundation, diploma, undergraduate and postgraduate programmes to a large international student community.',
    campuses: [
      { id: 'taylors_lakeside', name: 'Lakeside Campus', city: 'Subang Jaya', state: 'Selangor', address: 'Taylor\'s University Lakeside Campus, 47500 Subang Jaya, Selangor', mapQuery: 'Taylors University Lakeside Campus' }
    ],
    officeNote: 'International Student Services — contact details and counter hours are published on the Taylor\'s University website.'
  },
  {
    id: 'sunway',
    name: 'Sunway University',
    short: 'Sunway',
    initials: 'SU',
    type: 'Private university',
    city: 'Bandar Sunway',
    state: 'Selangor',
    theme: 5,
    website: 'https://university.sunway.edu.my/',
    intro: 'A private university located in Bandar Sunway, Selangor, within an integrated township that includes residential, retail and healthcare facilities.',
    campuses: [
      { id: 'sunway_main', name: 'Bandar Sunway Campus', city: 'Bandar Sunway', state: 'Selangor', address: 'Sunway University, 47500 Bandar Sunway, Selangor', mapQuery: 'Sunway University Bandar Sunway' }
    ],
    officeNote: 'International Office — contact details and operating hours are published on the Sunway University website.'
  },
  {
    id: 'ukm',
    name: 'Universiti Kebangsaan Malaysia',
    short: 'UKM',
    initials: 'UKM',
    type: 'Public university',
    city: 'Bangi',
    state: 'Selangor',
    theme: 6,
    website: 'https://www.ukm.my/',
    intro: 'A public university with its main campus in Bangi, Selangor, and an additional campus in Kuala Lumpur focused on health-related programmes.',
    campuses: [
      { id: 'ukm_bangi', name: 'Bangi Campus', city: 'Bangi', state: 'Selangor', address: 'Universiti Kebangsaan Malaysia, 43600 Bangi, Selangor', mapQuery: 'Universiti Kebangsaan Malaysia Bangi' },
      { id: 'ukm_kl', name: 'Kuala Lumpur Campus', city: 'Kuala Lumpur', state: 'Kuala Lumpur', address: 'UKM Kuala Lumpur Campus, Jalan Yaacob Latif, 56000 Kuala Lumpur', mapQuery: 'Universiti Kebangsaan Malaysia Kuala Lumpur Campus' }
    ],
    officeNote: 'International Student Office — contact details and counter hours are published on the UKM website.'
  }
];
