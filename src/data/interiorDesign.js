import {institutionNamed} from '../utils/institutions.js';
export const galleryPhotos = {
  'trichy-01': 'img/shared/campuses/medical-campus.jpg',
  'trichy-02': 'img/shared/campuses/allied-campus.jpg',
};
const trichyImage = institutionNamed('SRM Institute of Science and Technology - Tiruchirappalli').image;

export const interiorPages = {
  '/national': { label: 'National admissions', eyebrow: 'A place for your ambition', image: trichyImage, imageAlt: 'SRM Institute of Science and Technology campus in Tiruchirappalli', caption: 'SRM IST · Tiruchirappalli', variant: 'national' },
  '/international': { label: 'International admissions', eyebrow: 'International admissions - Arrive in Trichy', title: 'Your Journey to SRM Trichy Starts Here', description: 'Arrive through Tiruchirappalli International Airport (TRZ), then plan your onward journey to SRM IST Trichy. Admission guidance for NRI, OCI and foreign national applicants.', image: 'img/shared/travel/trichy-airport.jpg', imageAlt: 'Roof and exterior of the new terminal at Tiruchirappalli International Airport', caption: 'Tiruchirappalli International Airport - TRZ', variant: 'international', airport: true },
  '/trichy': { label: 'Trichy institutions', eyebrow: 'Many disciplines. One destination.', image: 'img/shared/landmarks/rockfort-hd.jpg', imageAlt: 'View across Tiruchirappalli from Rockfort', caption: 'Rockfort · Tiruchirappalli', variant: 'trichy' },
  '/chennai': { label: 'Chennai institutions', eyebrow: 'Learn in the heart of the city', image: 'img/chennai/hero/marina-hd.jpg', imageAlt: 'Marina Beach in Chennai', caption: 'Marina Beach · Chennai', variant: 'chennai' },
};

export const destinationAssets = {
  "trichy": [
    {
      "title": "Cauvery Bridge",
      "subtitle": "River crossing",
      "address": "Chathiram to Srirangam, Trichy",
      "image": "img/admissions/destinations/cauvery-road-hd.jpg"
    },
    {
      "title": "Our Lady of Lourdes Church",
      "subtitle": "Gothic architecture",
      "address": "Teppakulam, Trichy",
      "image": "img/admissions/destinations/lourdes-hd.jpg"
    },
    {
      "title": "Tropical Butterfly Conservatory",
      "subtitle": "Nature park",
      "address": "Melur, Srirangam, Trichy",
      "image": "img/admissions/destinations/butterflies-hd.jpg"
    },
    {
      "title": "Malaikottai",
      "subtitle": "Rockfort temple complex",
      "address": "Rockfort, Trichy",
      "image": "img/shared/landmarks/rockfort-hd.jpg"
    },
    {
      "title": "Cauvery Railway Bridge",
      "subtitle": "Railway landmark",
      "address": "Cauvery River, Srirangam, Trichy",
      "image": "img/shared/travel/cauvery-rail-hd.jpg"
    },
    {
      "title": "Srirangam",
      "subtitle": "Sri Ranganathaswamy Temple",
      "address": "Srirangam, Trichy",
      "image": "img/admissions/destinations/srirangam-hd.jpg"
    },
    {
      "title": "Kallanai",
      "subtitle": "Grand Anicut",
      "address": "Kallanai, Thanjavur district",
      "image": "img/admissions/destinations/kallanai-hd.jpg"
    },
    {
      "title": "Jambukeswarar Temple",
      "subtitle": "Chola architecture",
      "address": "Thiruvanaikaval, Trichy",
      "image": "img/admissions/destinations/jambukeswarar-hd.jpg"
    },
    {
      "title": "Samayapuram",
      "subtitle": "Mariamman Temple",
      "address": "Samayapuram, Trichy district",
      "image": "img/admissions/destinations/samayapuram.jpg"
    },
    {
      "title": "Thanjavur",
      "subtitle": "Brihadeeswarar Temple",
      "address": "Membalam Road, Thanjavur",
      "image": "img/admissions/destinations/thanjavur-hd.jpg"
    }
  ],
  "chennai": [
    {
      "title": "Chennai Lighthouse",
      "subtitle": "Marina Beach",
      "address": "Kamarajar Salai, Chennai",
      "image": "img/chennai/destinations/lighthouse.jpg"
    },
    {
      "title": "Ripon Building",
      "subtitle": "Civic architecture",
      "address": "Park Town, Chennai",
      "image": "img/chennai/destinations/ripon.jpg"
    },
    {
      "title": "Connemara Public Library",
      "subtitle": "Library and archives",
      "address": "Museum Complex, Egmore, Chennai",
      "image": "img/chennai/destinations/connemara.jpg"
    },
    {
      "title": "Semmozhi Poonga",
      "subtitle": "Botanical garden",
      "address": "Cathedral Road, Chennai",
      "image": "img/chennai/destinations/semmozhi.jpg"
    },
    {
      "title": "Kapaleeswarar Temple",
      "subtitle": "Temple architecture",
      "address": "Mylapore, Chennai",
      "image": "img/chennai/destinations/mylapore.jpg"
    },
    {
      "title": "M. A. Chidambaram Stadium",
      "subtitle": "Cricket ground",
      "address": "Chepauk, Chennai",
      "image": "img/chennai/destinations/chepauk.jpg"
    },
    {
      "title": "Museum Theatre",
      "subtitle": "Performing arts",
      "address": "Government Museum, Egmore, Chennai",
      "image": "img/chennai/destinations/theatre.jpg"
    },
    {
      "title": "Valluvar Kottam",
      "subtitle": "Literary memorial",
      "address": "Nungambakkam, Chennai",
      "image": "img/chennai/destinations/valluvar.jpg"
    },
    {
      "title": "Triumph of Labour",
      "subtitle": "Public sculpture",
      "address": "Marina Beach, Chennai",
      "image": "img/chennai/destinations/labour.jpg"
    },
    {
      "title": "National Art Gallery",
      "subtitle": "Art and heritage",
      "address": "Museum Complex, Egmore, Chennai",
      "image": "img/chennai/destinations/art.jpg"
    }
  ]
};
