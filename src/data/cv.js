export const emptyGeneral = { name: '', title: '', email: '', phone: '', location: '' }

export const emptyCv = { general: emptyGeneral, education: [], experience: [] }

export const educationFields = [
  { name: 'school', label: 'School', required: true, placeholder: 'University of Leeds' },
  { name: 'study', label: 'Title of study', required: true, placeholder: 'BSc Computer Science' },
  { name: 'from', label: 'From', type: 'month', required: true },
  { name: 'to', label: 'Until', type: 'month', hint: 'Leave empty if you are still studying' },
]

export const experienceFields = [
  { name: 'company', label: 'Company', required: true, placeholder: 'Northwind Studio' },
  { name: 'position', label: 'Position', required: true, placeholder: 'Front-end developer' },
  {
    name: 'duties',
    label: 'Main responsibilities',
    type: 'textarea',
    placeholder: 'One responsibility per line',
    hint: 'Each line becomes a bullet point',
  },
  { name: 'from', label: 'From', type: 'month', required: true },
  { name: 'to', label: 'Until', type: 'month', hint: 'Leave empty if you still work here' },
]

export const sampleCv = {
  general: {
    name: 'Maya Fernandes',
    title: 'Front-end Developer',
    email: 'maya.fernandes@example.com',
    phone: '+44 7700 900123',
    location: 'Bristol, UK',
  },
  education: [
    {
      id: 'sample-edu-1',
      school: 'University of Bristol',
      study: 'BSc Computer Science',
      from: '2017-09',
      to: '2020-06',
    },
  ],
  experience: [
    {
      id: 'sample-exp-1',
      company: 'Harbour Labs',
      position: 'Front-end Developer',
      duties:
        'Build and maintain the customer dashboard in React\nWork with designers on a shared component library\nCut the main bundle size by a third',
      from: '2022-03',
      to: '',
    },
    {
      id: 'sample-exp-2',
      company: 'Tidewater Digital',
      position: 'Junior Web Developer',
      duties: 'Shipped marketing sites for local businesses\nWrote accessible, responsive HTML and CSS',
      from: '2020-08',
      to: '2022-02',
    },
  ],
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const EN_DASH = String.fromCharCode(8211)

// "2022-03" -> "Mar 2022"
export function formatMonth(value) {
  if (!value) return ''
  const [year, month] = value.split('-')
  const name = months[Number(month) - 1]
  return name ? `${name} ${year}` : value
}

export function formatRange(from, to) {
  if (!from && !to) return ''
  return `${formatMonth(from)} ${EN_DASH} ${to ? formatMonth(to) : 'Present'}`
}
