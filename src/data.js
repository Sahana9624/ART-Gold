export const PHONE = '+91 99448 54552';
export const PHONE_HREF = 'tel:+919944854552';
export const EMAIL = 'Info@artgold.in';
export const HOURS = '10:00 AM – 8:30 PM';

export const whatsappUrl = (message) =>
  `https://wa.me/919944854552${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const PHONE_LOGO = 44; // logo size on phones, in the header and the footer

export const asset = (name) => `/assets/${name}`;

export const BRANCHES = [
  { city: 'Trichy', tag: 'Head Office', address: '9/1 Dr. Ganesan Street, Subramaniyapuram, Trichy – 620020' },
  { city: 'Gingee', tag: 'Branch', address: '91, Gandhi Bazaar, Gingee – 604202' },
  { city: 'Kulithalai', tag: 'Branch', address: '32B/1, 1st Floor, Karur–Trichy Main Road, Kulithalai – 639104' },
];

export const FAQS = [
  ['How do I request a home visit?', 'Enter your name, mobile number and PIN code in the Request a Home Visit panel, then continue on WhatsApp. You can also contact ART Gold directly on WhatsApp.'],
  ['Is my visit confirmed after submitting the form?', 'No. Submitting the form only sends your request. Your home visit is subject to confirmation by the ART Gold team on WhatsApp.'],
  ['How is the gold value calculated?', 'The estimator multiplies your weight by the available reference rate for the purity you select. If only a 24K rate is available, the value is adjusted for the karat you choose.'],
  ['Is the online estimate the final buying price?', 'No. It is only an approximate estimate. The exact value is decided after ART Gold inspects, verifies and tests your gold.'],
  ['What happens during gold verification?', 'Your gold is physically inspected, verified and tested by the ART Gold team. The valuation is shared after verification and you decide whether to proceed.'],
  ['Can I sell my gold at a branch?', 'You can contact or visit an ART Gold branch in Trichy, Gingee or Kulithalai. Business hours are 10:00 AM to 8:30 PM.'],
  ['Which locations does ART Gold serve?', 'ART Gold has branches in Trichy (head office), Gingee and Kulithalai. Doorstep visit coverage is confirmed by the ART Gold team on WhatsApp.'],
  ['Are there any charges for a doorstep visit?', 'Please contact the ART Gold team to confirm any charges before your visit.'],
  ['How can I contact ART Gold?', 'Call or WhatsApp +91 99448 54552, or email Info@artgold.in.'],
  ['Is the ART Gold mobile app available?', 'Not yet. The app is coming later. Until it launches, request your visit on this website or on WhatsApp.'],
];
