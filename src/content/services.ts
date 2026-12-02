import type { IconType } from 'react-icons'
import {
  FaMagnifyingGlassLocation,
  FaHouseCircleExclamation,
  FaFileSignature,
  FaVault,
  FaStamp,
  FaBuildingColumns,
} from 'react-icons/fa6'

export type Service = {
  slug: string
  title: string
  summary: string
  icon: IconType
}

/**
 * Ordered the way a transaction actually moves, from the first look at the
 * record through to the Registry. The copy is the firm's own description of
 * each service.
 */
export const services: Service[] = [
  {
    slug: 'title-search',
    title: 'Title Search',
    summary:
      'We confirm the object of the transaction has a clear, transferable title by reviewing deeds, mortgages, liens, judgments and the other public records tied to the property.',
    icon: FaMagnifyingGlassLocation,
  },
  {
    slug: 'resolve-property-issues',
    title: 'Resolve Property Issues',
    summary:
      'When the search turns something up we identify it, investigate it and build a strategy to clear it — taking legal action if needed, while keeping the transaction moving.',
    icon: FaHouseCircleExclamation,
  },
  {
    slug: 'transactional-structuring',
    title: 'Transactional Structuring',
    summary:
      'Drafting and reviewing the purchase agreement, lease or other contract governing the deal, so the legal terms land in our client\u2019s best interest.',
    icon: FaFileSignature,
  },
  {
    slug: 'coordinate-escrow-deposit',
    title: 'Coordinate Escrow Deposit',
    summary:
      'We manage and distribute the funds once the matter is resolved — including back property taxes, past-due HOA fees, renovations and specific performance of a covenant.',
    icon: FaVault,
  },
  {
    slug: 'closing-notary-service',
    title: 'Closing Notary Service',
    summary:
      'Every document compliant with Puerto Rico\u2019s Registry and Notarial Law, properly signed, witnessed and notarized to the letter of the legal requirements.',
    icon: FaStamp,
  },
  {
    slug: 'municipal-tax-procedures',
    title: 'Municipal Tax Procedures',
    summary:
      'Matters before the municipalities — collection procedures, administrative offences and the tax questions that surface as a property changes hands.',
    icon: FaBuildingColumns,
  },
]

/** Flat list, used for the subject dropdown on the contact form. */
export const serviceTitles = services.map((service) => service.title)
