// Choices shared by Healths.ng Source forms, pages and the CMS. Safe for the browser.

export const CATEGORIES = [
  { value: 'repair', label: 'Equipment repair and calibration' },
  { value: 'equipment', label: 'Laboratory equipment' },
  { value: 'consumables', label: 'Consumables and glassware' },
  { value: 'reagents', label: 'Reagents and kits (not controlled)' },
  { value: 'services', label: 'Testing, sequencing and research services' },
  { value: 'sharing', label: 'Shared instruments and facilities' },
  { value: 'other', label: 'Something else' },
] as const

export type Category = (typeof CATEGORIES)[number]['value']

export const categoryLabel = (value: string) => CATEGORIES.find((c) => c.value === value)?.label ?? value

export const PLACES = [
  'Abia', 'Abuja (FCT)', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano',
  'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo',
  'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'Outside Nigeria',
] as const

export const CHECKS = [
  { value: 'registration', label: 'Business registration' },
  { value: 'address', label: 'Business address' },
  { value: 'contact', label: 'Phone and email' },
  { value: 'distributor', label: 'Distributor authorisation' },
  { value: 'permit', label: 'Regulatory permit' },
  { value: 'professional', label: 'Engineer or professional credential' },
  { value: 'reference', label: 'Customer reference' },
] as const

export const checkLabel = (value: string) => CHECKS.find((c) => c.value === value)?.label ?? value

// Hiring requests (a test page that is not linked from the site yet).
export const WORKERS = ['Laboratory scientist', 'Laboratory technician', 'Nurse', 'Pharmacist', 'Doctor', 'Something else'] as const

export const WORK_TYPES = ['Permanent', 'Contract', 'A few shifts'] as const

export const URGENCY = ['Within a week', 'Within a month', 'Within 3 months', 'No fixed date'] as const

export const DURATIONS = ['Under a week', '1 to 4 weeks', '1 to 3 months', 'Over 3 months', 'Never got it'] as const

/** Ratings are only averaged once there are enough of them to mean something. */
export const MIN_REVIEWS_FOR_AVERAGE = 3
