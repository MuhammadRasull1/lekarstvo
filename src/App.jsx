import { useState } from 'react'
import { DICT, MEDS } from './data'
import Overlay    from './components/Overlay'
import Header     from './components/Header'
import MedGrid    from './components/MedGrid'
import MedCard    from './components/MedCard'
import AiPanel    from './components/AiPanel'
import Footer     from './components/Footer'

export default function App() {
  const [showOverlay, setShowOverlay] = useState(true)
  const [lang, setLangState]          = useState('uz')
  const [activeKey, setActiveKey]     = useState(null)
  const [activeForm, setActiveForm]   = useState(null)
  const [showAI, setShowAI]           = useState(false)

  const t = DICT[lang]

  function openMed(key) {
    setActiveKey(key)
    setActiveForm(Object.keys(MEDS[key].forms ? {} : {}), MEDS[key].forms[0])
    setActiveForm(MEDS[key].forms[0])
  }

  function changeLang(l) {
    setLangState(l)
  }

  return (
    <>
      {showOverlay && (
        <Overlay t={t} onAccept={() => setShowOverlay(false)} />
      )}

      <Header
        lang={lang}
        setLang={changeLang}
        t={t}
        onSelectMed={openMed}
        onOpenAI={() => setShowAI(true)}
      />

      <main>
        {!activeKey ? (
          <MedGrid lang={lang} t={t} onSelect={openMed} />
        ) : (
          <MedCard
            medKey={activeKey}
            lang={lang}
            t={t}
            activeForm={activeForm}
            setActiveForm={setActiveForm}
            onClose={() => { setActiveKey(null); setActiveForm(null) }}
          />
        )}
      </main>

      <Footer t={t} />

      {showAI && (
        <AiPanel lang={lang} t={t} onClose={() => setShowAI(false)} />
      )}
    </>
  )
}
