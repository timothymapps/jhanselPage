/**
 * Single source of truth for firm-wide copy and contact details.
 * Edit this file to update the site — no component changes needed.
 */

export const site = {
  name: 'The Closing Company',
  legalName: 'The Closing Company',
  tagline: 'Real estate closing attorneys in San Juan, Puerto Rico',
  description:
    'The Closing Company is a San Juan law practice devoted to real estate transactions — title searches, escrow coordination, transactional structuring and closing notary services under Puerto Rico law.',
  url: 'https://theclosingcompany.legal',

  address: {
    line1: '1064 Ave. Ponce de León',
    city: 'San Juan',
    region: 'PR',
    postalCode: '00907',
    country: 'PR',
    /** Human-readable, single line. */
    full: '1064 Ave. Ponce de León, San Juan, PR 00907',
    mapUrl:
      'https://www.google.com/maps/place/1064+Av.+Juan+Ponce+de+Le%C3%B3n,+San+Juan,+00907/@18.4521508,-66.0790408,17z/data=!3m1!4b1!4m5!3m4!1s0x8c036f3128a1b4ab:0xad2638b105ce2dce!8m2!3d18.4521457!4d-66.0768521',
  },

  email: 'legaldesk@theclosingcompany.legal',

  /**
   * Add the office phone number here and it will appear automatically in the
   * header, hero, contact section and footer. Leave it empty to hide it.
   * Example: '+1 (787) 555-0100'
   */
  phone: '',

  /**
   * Office hours, shown in the contact list. Leave empty to hide the row.
   * Example: 'Monday – Friday, 9:00 AM – 5:00 PM AST'
   */
  hours: '',

  /** Social profiles. Leave a URL empty to hide that icon. */
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100088853995294&sk=about_details',
    instagram: 'https://www.instagram.com/the_closing_company/',
    linkedin: '',
  },
}

export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'The Attorney', href: '#attorney' },
  { label: 'How It Works', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const

export const hero = {
  eyebrow: 'San Juan, Puerto Rico · Real estate closings',
  title: 'Ready to close every real estate deal you have?',
  lede: 'The Closing Company exists for one thing: getting a transaction to the closing table. Title searched, escrow coordinated, documents drafted and notarized, and the deed carried through the Property Registry.',
  primaryCta: { label: 'Start your closing', href: '#contact' },
  secondaryCta: { label: 'See what we handle', href: '#services' },
}

/** Capability strip under the hero. Facts about the practice, not metrics. */
export const capabilities = [
  { value: 'Title Search', label: 'Clear, transferable title' },
  { value: 'Escrow', label: 'Deposits held and released' },
  { value: 'Closing Notary', label: 'Registry & Notarial Law' },
  { value: 'Bilingual', label: 'Español & English' },
] as const

export const attorney = {
  /** Replace with the full name as it should appear publicly. */
  name: 'Jhansel',
  eyebrow: 'The Attorney',
  title: 'A practice built around the people who move property.',
  body: [
    'The Closing Company was created with the purpose of offering legal services specific to the needs of clients active in the real estate market — buyers, sellers, lenders, brokers and investors who need a transaction to actually close.',
    'A closing attorney oversees and facilitates the legal side of that transaction from end to end: reviewing the record, structuring the agreement, holding the escrow, notarizing under Puerto Rico law, and seeing the deed through the Property Registry.',
    'Everything is handled in one place, in Spanish or English, by the attorney who will be at your closing.',
  ],
  points: [
    {
      title: 'Transaction documents',
      body: 'Drafting and review of purchase and exchange contracts, transfers to corporations, and the structure and management of the transaction itself.',
    },
    {
      title: 'General legal counsel',
      body: 'Legal advice to every party at the table — buyer, seller and lender — on the terms that decide whether a deal closes cleanly.',
    },
    {
      title: 'Notarial services',
      body: 'Affidavits, sworn statements, pre- and post-nuptial agreements, wills, donations, and mobile notary service.',
    },
  ],
  video: {
    /** YouTube video id. Leave empty to hide the video block. */
    id: 'RKbeEs_SamE',
    title: 'Jhansel Talks Tax Incentives',
    caption: 'On Puerto Rico tax incentives and what they mean for a property transaction.',
  },
}

export const workflow = {
  eyebrow: 'How It Works',
  title: 'What a closing looks like from here',
  steps: [
    {
      title: 'Tell us about the deal',
      body: 'Send the property, the parties and the date you are aiming for. We will tell you what the transaction needs and what could get in its way.',
    },
    {
      title: 'Title search & diligence',
      body: 'We review deeds, mortgages, liens, judgments and the Registry record to confirm the title is clear and transferable before anyone commits.',
    },
    {
      title: 'Structure & escrow',
      body: 'We draft or review the agreement, coordinate the escrow deposit, and resolve what the search turned up — back taxes, HOA arrears, pending covenants.',
    },
    {
      title: 'Closing & the Registry',
      body: 'We notarize under Puerto Rico\u2019s Registry and Notarial Law, release the funds, and carry the transaction through to the Property Registry.',
    },
  ],
}

export const contact = {
  eyebrow: 'Contact',
  title: 'Have a deal to close?',
  lede: 'Tell us about the transaction and our team will reach out as soon as possible. All inquiries are treated as confidential.',
  success: {
    title: 'Message sent.',
    body: 'Thank you for reaching out. The Closing Company will contact you as soon as possible.',
  },
}

export const disclaimer =
  'The information on this website is provided for general informational purposes only and does not constitute legal advice. Sending a message through this site does not create an attorney-client relationship. Every transaction turns on its own facts and record.'
