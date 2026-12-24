import directory from './institutions.json';
// Copied from the original shared header/footer. Admission claims are not added here.
export const site = {
  name: 'SRM Institute of Science and Technology, Tiruchirappalli',
  portal: directory.applyNowLink,
  mainWebsite: 'https://srmtrichy.edu.in/',
  phone: { label: '1800 202 4565', href: 'tel:18002024565' },
  email: 'helpdesk@ist.srmtrichy.edu.in',
  address: 'SRM Nagar, Trichy – Chennai Highway, Near Samayapuram, Tiruchirappalli – 621105, Tamil Nadu',
};

export const primaryLinks = [
  { label: 'Admission', to: '/#process' },
  { label: 'National', to: '/national' },
  { label: 'International', to: '/international' },
  { label: 'Campuses', to: '/#campuses' },
];

export const institutionLinks = [
  { label: 'Trichy institutions', to: '/trichy' },
  { label: 'Chennai institutions', to: '/chennai' },
];

export const footerGroups = [
  { title: 'Quick Links', links: [
    { label: 'Home', to: '/' },
    { label: 'About us', to: site.mainWebsite },
    { label: 'Main website', to: site.mainWebsite },
    { label: 'Why SRM', to: '/#why' },
    { label: 'Campus map', to: '/#campuses' },
  ] },
  { title: 'Admissions', links: [
    { label: 'National admissions', to: '/national' },
    { label: 'International admissions', to: '/international' },
    { label: 'Apply online', to: site.portal },
    { label: 'Admission process', to: '/#process' },
    { label: 'Documents', to: '/#documents' },
    ...institutionLinks,
  ] },
];
