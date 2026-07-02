import { MEDS, ICONS, FORM_META, DICT } from '../data'

export default function MedGrid({ lang, t, onSelect }) {
  return (
    <div>
      <div className="section-title">{t.popularTitle}</div>
      <div className="med-grid">
        {Object.entries(MEDS).map(([key, med]) => (
          <div className="med-card" key={key} onClick={() => onSelect(key)}>
            <span dangerouslySetInnerHTML={{ __html: ICONS[key] }} />
            <div className="med-card-name">{med.base[lang].name}</div>
            <div className="form-badges">
              {med.forms.map(f => (
                <span className="form-badge" key={f}>
                  {FORM_META[f]} {DICT[lang].forms[f]}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
