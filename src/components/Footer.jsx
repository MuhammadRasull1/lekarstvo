export default function Footer({ t }) {
  return (
    <footer className="site-footer">
      <div className="emergency-box">
        <div className="emergency-icon">🚑</div>
        <div>
          <h3>{t.emergencyTitle}</h3>
          <p>{t.emergencyText}</p>
          <div className="emergency-numbers">
            <span>🚑 {t.emNum1}: <b>103</b></span>
            <span>☎️ {t.emNum2}: <b>1003</b></span>
          </div>
        </div>
      </div>
    </footer>
  )
}
