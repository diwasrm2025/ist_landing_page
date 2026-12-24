import {institutionNamed} from '../utils/institutions.js';
export const campusImages = {
 trichy:institutionNamed('SRM Institute of Science and Technology - Tiruchirappalli').image,
 chennai:institutionNamed('SRM Institute of Science & Technology').image,
 engineering:institutionNamed('Easwari Engineering College').image,
 arts:institutionNamed('SRMIST - College of Science & Humanities').image,
 medical:institutionNamed('SRM Dental College and Hospital').image,
 nursing:institutionNamed('SRM Trichy College of Nursing').image,
};

export const interiorPages = {
  '/national': { label: 'National admissions', eyebrow: 'A place for your ambition', image: campusImages.trichy, imageAlt: 'SRM Institute of Science and Technology campus in Tiruchirappalli', caption: 'SRM IST · Tiruchirappalli', variant: 'national' },
  '/international': { label: 'International admissions', eyebrow: 'International admissions - Arrive in Trichy', title: 'Your Journey to SRM Trichy Starts Here', description: 'Arrive through Tiruchirappalli International Airport (TRZ), then plan your onward journey to SRM IST Trichy. Admission guidance for NRI, OCI and foreign national applicants.', image: 'img/experience/trichy-airport.jpg', imageAlt: 'Roof and exterior of the new terminal at Tiruchirappalli International Airport', caption: 'Tiruchirappalli International Airport - TRZ', variant: 'international', airport: true },
  '/trichy': { label: 'Trichy institutions', eyebrow: 'Many disciplines. One destination.', image: 'img/destinations/rockfort.jpg', imageAlt: 'Rockfort rising above Tiruchirappalli', caption: 'Rockfort · Tiruchirappalli', variant: 'trichy' },
  '/chennai': { label: 'Chennai institutions', eyebrow: 'Learn in the heart of the city', image: 'img/destinations/chennai.jpg', imageAlt: 'Marina Beach in Chennai', caption: 'Marina Beach · Chennai', variant: 'chennai' },
};

export const destinationAssets = [
  { image: 'srirangam', sourceTitle: 'Srirangam', displayTitle: 'Srirangam', label: 'Temple architecture', source: 'https://tiruchirappalli.nic.in/tourist-place/srirangam-temple/' },
  { image: 'rockfort', sourceTitle: 'Rockfort Temple', displayTitle: 'Malaikottai', label: 'City landmark', source: 'https://tiruchirappalli.nic.in/tourist-place/rockfort-temple/' },
  { image: 'jambukeswarar', sourceTitle: 'Jambukeswarar Temple', displayTitle: 'Jambukeswarar Temple', label: 'Heritage & culture', source: 'https://tiruchirappalli.nic.in/tourist-place/jambukeswarar-temple/' },
  { image: 'kallanai', sourceTitle: 'Kallanai', displayTitle: 'Kallanai', label: 'Along the Kaveri', source: 'https://thanjavur.nic.in/ta/tourist-place/%E0%AE%95%E0%AE%B2%E0%AF%8D%E0%AE%B2%E0%AE%A3%E0%AF%88-2/' },
  { image: 'samayapuram', sourceTitle: 'Samayapuram', displayTitle: 'Samayapuram', label: 'Around Trichy', source: 'https://tiruchirappalli.nic.in/tourist-place/samayapuram/' },
  { image: 'thanjavur', sourceTitle: 'Thanjavur', displayTitle: 'Thanjavur', label: 'The Kaveri delta', source: 'https://thanjavur.nic.in/tourist-place/big-brihadeeshwara-temple/' },
];
