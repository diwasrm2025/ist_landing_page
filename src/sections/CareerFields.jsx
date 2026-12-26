import { useState } from 'react';
import { Arrow, SectionHeading, TabList } from '../components/InteriorUI.jsx';
import SiteLink from '../components/SiteLink.jsx';
import { galleryPhotos } from '../data/interiorDesign.js';
import { assetUrl } from '../utils/assetUrl.js';
import { institutionsForCity } from '../utils/institutions.js';
import { institutionDiscipline } from '../utils/referenceContent.js';
import '../styles/career-fields.css';

const options = {
  trichy: [
    ['health','Health sciences','Medical, allied health and nursing institutions.'],
    ['engineering','Engineering labs','Engineering and technology in Trichy.'],
    ['arts','Arts, science and hospitality','Arts, science and hotel management.'],
  ],
  chennai: [
    ['health','Health sciences','Dental education and hospital facilities in Chennai.'],
    ['engineering','Engineering and design','Engineering, technology and architecture in Ramapuram.'],
    ['arts','Science and humanities','Explore science and humanities in Ramapuram.'],
  ],
};

function FieldPanel({ field, city }) {
  const [preview, setPreview] = useState(0);
  const school = field.schools[preview];
  return <div className="field-panel">
    <figure>
      <img key={school.id} src={assetUrl(galleryPhotos[school.id] ?? school.image)}
        alt={school.name} loading="lazy" />
      <figcaption>{school.name}</figcaption>
    </figure>
    <div className="field-options">
      <p>{field.description}</p>
      <div role="group" aria-label="Preview an institution">
        {field.schools.map((item, index) =>
          <button key={item.id} type="button" aria-pressed={preview === index}
            onClick={() => setPreview(index)}>
            <img src={assetUrl(item.logo)} width="44" height="44" alt="" loading="lazy" />
            <span>{item.name}</span><Arrow />
          </button>)}
      </div>
      <SiteLink className="btn gold" to={'/' + city + '?institution=' + school.id + '#campus-institutions'}>
        View institution <Arrow diagonal />
      </SiteLink>
    </div>
  </div>;
}

export default function CareerFields({ city }) {
  const institutions = institutionsForCity(city);
  const fields = options[city].map(([id,label,description]) => {
    const schools = institutions.filter((item,index) => institutionDiscipline(item.name) === id
      && institutions.findIndex(other => other.name === item.name) === index);
    return { id, label, description, schools, count:schools.length };
  });
  const [selected, select] = useState(fields[0].id);
  return <section id="advantages" className="applicant-advantages career-fields">
    <div className="wrap">
      <SectionHeading eyebrow={city === 'trichy' ? 'Tiruchirappalli' : 'Chennai'} title="One City, Many Career Fields">
        <p>Choose a field, then select an institution to preview its campus.</p>
      </SectionHeading>
      <TabList tabs={fields} selected={selected} onSelect={select} prefix="career" label="Career fields" />
      {fields.map((field) =>
        <div key={field.id} role="tabpanel" id={'career-panel-' + field.id}
          aria-labelledby={'career-tab-' + field.id} hidden={selected !== field.id}>
          {selected === field.id && <FieldPanel field={field} city={city} />}
        </div>)}
    </div>
  </section>;
}
