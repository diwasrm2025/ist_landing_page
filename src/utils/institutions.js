import directory from '../data/institutions.json' with {type:'json'};

export const applicationLink = directory.applyNowLink;
export const institutions = directory.institutions.map(institution=>({...institution,website:institution.websiteLink,applyUrl:institution.applyNowLink}));
export const institutionLocations = directory.locations.map(location=>({...location,institutions:institutions.filter(institution=>institution.locationId===location.id)}));
export function institutionsForCity(city) {
 const ids=directory.locations.filter(location=>location.city===city).map(location=>location.id);
 return institutions.filter(institution=>ids.includes(institution.locationId));
}
export function institutionNamed(name) { return institutions.find(institution=>institution.name===name); }
