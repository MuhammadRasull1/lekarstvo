export default function Overlay({ t, onAccept }) {
  return (
    <div className="overlay">
      <div className="overlay-box">
        <div className="overlay-icon">⚕️</div>
        <h2>{t.disclaimerTitle}</h2>
        <p>{t.disclaimerText}</p>
        <button className="btn-primary" onClick={onAccept}>
          {t.agreeBtn}
        </button>
      </div>
    </div>
  )
}
