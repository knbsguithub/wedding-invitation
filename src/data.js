// All the text and dates live here. Edit this file to change the invitation.
export const invite = {
  invocation: ['Srirasthu', 'Sri Lakshmi Venkateshwara Swamy Prasanna', 'Shubamasthu'],

  blessings: {
    names: 'Late Smt. Seethamma & Late Sri Gangappa',
    place: 'Peresandra, Chikkaballaura Tq., Dist.',
  },

  hosts: {
    names: 'Smt. V. Lakshmi & Sri P.G. Nagaraja',
    roles: '(Retd. Asst. Manager, KSFC) - (Retd. Asst. Sub-Inspector)',
    address: 'No. 93/1, 5th Cross, Teachers Colony 2nd Stage, BSK 2nd Stage, Bangalore-70',
  },

  message:
    'We solicit your gracious presence and blessings with family & friends on the auspicious occasion of the marriage of our son',

  groom: { short: 'Vinod Raj', name: 'Chi. Ry. Vinod Raj. P.N', degree: 'B.E., M.S. (London)' },

  bride: {
    short: 'Deepika',
    name: 'Chi. Sou. Deepika. R.',
    degree: 'B.E.',
    parents: 'D/o. Smt. Shashikala K.M. & Sri Ramalingaiah',
    parentsRole: 'Retd., Hop Coms, Lalbagh, Bangalore-4',
    address: 'No. 116, 5th Cross, 50 Feet Laggere Main Road, Chowdeshwari Nagar, Bangalore-58',
  },

  venue: {
    name: 'M.R. Convention Hall',
    address: 'Mysore Road, (Near Nayandahalli Circle), Bangalore',
    mapQuery: 'M.R. Convention Hall, Mysore Road, Nayandahalli, Bangalore',
  },

  weddingDate: 'Sunday 6th December 2026',

  // Times carry +05:30 (India). The calendar buttons and countdown use them.
  events: [
    {
      id: 'reception',
      title: 'Reception',
      date: '05-12-2026, Saturday',
      time: '7:00 pm Onwards',
      start: '2026-12-05T19:00:00+05:30',
      end: '2026-12-05T22:00:00+05:30', // end time is assumed, used only by calendars
    },
    {
      id: 'muhurtham',
      title: 'Muhurtham',
      date: '06-12-2026, Sunday',
      time: '8:40 am to 9:20 am',
      extra: 'Lagna: Dhanur',
      start: '2026-12-06T08:40:00+05:30',
      end: '2026-12-06T09:20:00+05:30',
    },
  ],

  yours: ['Smt. V. Lakshmi & Sri P.G. Nagaraja', 'Smt. Shashikala K.M. & Sri Ramalingaiah'],

  compliments: [
    'Smt. P.N. Manasa & Sri Kishore',
    'Smt. P.N. Anitha & Sri D.N. Naveen Kumar',
    'Family, Relatives & Friends',
  ],
}

// Colour combinations (the styles are in src/styles.css).
export const themes = [
  { id: 'sindoor', label: 'Sindoor Gold', swatch: ['#7a0c1e', '#e9c46a'] },
  { id: 'maroon', label: 'Royal Maroon', swatch: ['#3d0712', '#d4a94f'] },
  { id: 'ruby', label: 'Ruby Rose Gold', swatch: ['#8e1038', '#f0c3a0'] },
  { id: 'ivory', label: 'Ivory Palace', swatch: ['#fbf3e0', '#9b111e'] },
]

export const settings = {
  defaultTheme: 'sindoor',
  showThemePicker: true, // set to false once you have chosen your colour
}
