import { MEDS, ICONS, FORM_META } from '../data'

export default function MedCard({ medKey, lang, t, activeForm, setActiveForm, onClose }) {
  const med  = MEDS[medKey]
  const base = med.base[lang]

  // Накладываем overrides поверх base для выбранной формы
  const override = (med.overrides?.[activeForm]?.[lang]) || {}
  const data = { ...base, ...override }

  const sevClass = { green:'sev-green', yellow:'sev-yellow', red:'sev-red' }[med.severity]

  return (
    <div className="detail-card">
      {/* Шапка */}
      <div className="detail-head">
        <div className="detail-head-left">
          <span dangerouslySetInnerHTML={{ __html: ICONS[medKey] }} />
          <div>
            <h2>{data.name}</h2>
            <div className="sub">{t.selectForm}</div>
          </div>
        </div>
        <span className={`sev-tag ${sevClass}`}>{t.sev[med.severity]}</span>
      </div>

      {/* Выбор формы */}
      {med.forms.length > 1 && (
        <div className="form-selector">
          {med.forms.map(f => (
            <button
              key={f}
              className={`form-tab${activeForm === f ? ' active' : ''}`}
              onClick={() => setActiveForm(f)}
            >
              {FORM_META[f]} {t.forms[f]}
            </button>
          ))}
        </div>
      )}

      {/* Секции с информацией */}
      <div className="sections">
        <div className="section-cell">
          <h3>🍽 {t.when}</h3>
          <p>{data.when}</p>
        </div>
        <div className="section-cell">
          <h3>💧 {t.drink}</h3>
          <p>{data.drink}</p>
        </div>
        <div className="section-cell">
          <h3>⚠️ {t.side}</h3>
          <ul>{data.side.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
        <div className="section-cell">
          <h3>🤧 {t.allergy}</h3>
          <p>{data.allergy}</p>
        </div>
        <div className="section-cell">
          <h3>⏱ {t.time}</h3>
          <p>{data.time}</p>
        </div>
        <div className="section-cell">
          <h3>❓ {t.missed}</h3>
          <p>{data.missed}</p>
        </div>
        <div className="section-cell" style={{ gridColumn: '1 / -1' }}>
          <h3>🔄 {t.similar}</h3>
          <p>{data.similar.join(', ')}</p>
        </div>
      </div>

      {/* Совет */}
      <div className="tip-box">
        <span className="tip-icon">💡</span>
        <span><b>{t.tip}:</b> {data.tip}</span>
      </div>

      {/* Нижняя панель */}
      <div className="detail-footer">
        <div className="source">
          {t.source} <a href="#" onClick={e => e.preventDefault()}>openFDA / RxNorm</a>
        </div>
        <button className="btn-back" onClick={onClose}>{t.close}</button>
      </div>
    </div>
  )
}
