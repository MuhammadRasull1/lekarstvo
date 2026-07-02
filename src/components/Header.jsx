import { useState, useRef, useEffect } from 'react'
import { MEDS } from '../data'

export default function Header({ lang, setLang, t, onSelectMed, onOpenAI }) {
  const [query, setQuery]           = useState('')
  const [suggestions, setSuggestions] = useState([])
  const wrapRef = useRef(null)

  useEffect(() => {
    function handler(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target))
        setSuggestions([])
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  function handleInput(e) {
    const val = e.target.value
    setQuery(val)
    if (!val.trim()) { setSuggestions([]); return }
    const matches = Object.keys(MEDS).filter(k =>
      MEDS[k].base[lang].name.toLowerCase().startsWith(val.toLowerCase())
    )
    setSuggestions(matches)
  }

  function pick(key) {
    setQuery(MEDS[key].base[lang].name)
    setSuggestions([])
    onSelectMed(key)
  }

  return (
    <header>
      <div className="logo">
        💊 Med<span className="logo-dot">·</span>Info
      </div>

      <div className="search-wrap" ref={wrapRef}>
        <input
          className="search-input"
          placeholder={t.searchPlaceholder}
          value={query}
          onChange={handleInput}
        />
        {suggestions.length > 0 && (
          <div className="suggestions">
            {suggestions.map(k => (
              <div key={k} onClick={() => pick(k)}>
                {MEDS[k].base[lang].name}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="header-right">
        <select
          className="lang-select"
          value={lang}
          onChange={e => setLang(e.target.value)}
        >
          <option value="uz">🌐 O'zbek</option>
          <option value="ru">🌐 Русский</option>
          <option value="en">🌐 English</option>
        </select>

        <button className="ai-btn" onClick={onOpenAI}>
          <span className="ai-btn-dot" />
          AI
        </button>
      </div>
    </header>
  )
}
