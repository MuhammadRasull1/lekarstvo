import { useState, useRef, useEffect } from 'react'

// Демо-ответы на частые вопросы (работают без API ключа)
const DEMO = {
  ru: [
    { keys: ['голов','head','боль','mig'], reply: '💊 При головной боли чаще всего помогают Парацетамол или Ибупрофен. Парацетамол мягче — хорош при простой головной боли. Ибупрофен лучше при воспалительной. Оба принимаются после еды. Если боль сильная или повторяется — обратитесь к врачу.' },
    { keys: ['темпера','fever','жар'], reply: '🌡 При температуре до 38.5°C — не обязательно сбивать. Выше — Парацетамол (он мягче) или Ибупрофен. Пейте больше воды. Если температура держится >3 дней — к врачу.' },
    { keys: ['аналог','analog','замен','альтернатив'], reply: '🔄 Аналоги зависят от лекарства. Например: Парацетамол ↔ Ибупрофен (оба обезболивают, но по-разному). Аспирин можно заменить Ибупрофеном при боли. Лоратадин ↔ Цетиризин (оба антигистаминные). Назови конкретное лекарство — подскажу точнее!' },
    { keys: ['живот','желудок','тошн','рвот'], reply: '🫙 При болях в животе (спазмы) — Но-шпа. При тошноте — лучше не есть 1-2 часа. При диарее или отравлении — много воды, можно Активированный уголь. Если боль острая или не проходит — срочно к врачу.' },
    { keys: ['сон','uxla','sleep','засн'], reply: '🌙 Мелатонин помогает при нарушениях сна. Принимай за 30–60 минут до сна, не с едой. Приглуши свет заранее. Это не снотворное — он регулирует биоритм, а не «вырубает».' },
    { keys: ['аллерг','allergiy'], reply: '🤧 При аллергии хорошо помогает Лоратадин — не вызывает сонливости в отличие от старых препаратов. Принимай раз в день, лучше утром. При сильной реакции — сразу к врачу.' },
    { keys: ['кашел','yo\'tal','cough'], reply: '💊 При кашле с мокротой — Амброксол (разжижает). Принимай после еды и пей много воды в течение дня — это помогает выводить слизь. Сухой кашель лечится иначе — лучше уточнить у врача.' },
    { keys: ['антибиот','antibiotik'], reply: '⚠️ Антибиотики назначает только врач! Главное правило: пройди весь курс до конца, даже если стало лучше. Принимай строго по часам, только с водой (не с молоком). Принимай пробиотики через 2 часа после каждого приёма антибиотика.' },
  ],
  uz: [
    { keys: ['bosh','og\'ri','ağri'], reply: '💊 Bosh og\'rig\'ida ko\'pincha Paratsetamol yoki Ibuprofen yordam beradi. Paratsetamol yumshoqroq — oddiy bosh og\'rig\'ida yaxshi. Ibuprofen yallig\'lanishda yaxshiroq. Ikkalasi ham ovqatdan keyin ichiladi. Og\'riq kuchli yoki qayta-qayta bo\'lsa — shifokorga boring.' },
    { keys: ['harorat','isitma','temperatur'], reply: '🌡 38.5°C gacha haroratni tushirish shart emas. Yuqori bo\'lsa — Paratsetamol (yumshoqroq) yoki Ibuprofen. Ko\'proq suv iching. Harorat >3 kun davom etsa — shifokorga.' },
    { keys: ['analog','o\'rniga','almash'], reply: '🔄 Analoglar doridan dori farq qiladi. Masalan: Paratsetamol ↔ Ibuprofen (ikkalasi og\'riqni qoldiradi, ammo boshqacha). Loratadin ↔ Tsetirizin (ikkalasi antigistamin). Aniq dorini ayting — to\'liqroq yordam beraman!' },
    { keys: ['qorin','oshqozon','ko\'ngil'], reply: '🫙 Qorin og\'rig\'ida (spazm) — No-shpa. Ko\'ngil aynishida — 1-2 soat ovqat yemang. Zaharlanishda — ko\'p suv iching. Og\'riq o\'tkir yoki o\'tmasa — darhol shifokorga.' },
    { keys: ['uxla','uyqu','sleep'], reply: '🌙 Melatonin uyqu buzilishida yordam beradi. Uxlashdan 30–60 daqiqa oldin iching, ovqat bilan emas. Oldindan yorug\'likni o\'chiring. Bu uxlatuvchi dori emas — biologik soatni tartibga soladi.' },
    { keys: ['allergiy','toshma'], reply: '🤧 Allergiyada Loratadin yaxshi ishlaydi — eski dorilardan farqli o\'laroq uyqu bosmaydi. Kuniga bir marta, ertalab iching. Kuchli reaksiyada — darhol shifokorga.' },
    { keys: ['yo\'tal','kashel'], reply: '💊 Balg\'amli yo\'talda — Ambroksol (suyultiradi). Ovqatdan keyin iching va kun davomida ko\'p suv iching — bu shilimshiqni chiqarishga yordam beradi. Quruq yo\'tal boshqacha davolanadi — shifokordan so\'rang.' },
    { keys: ['antibiotik'], reply: '⚠️ Antibiotikni faqat shifokor tayinlaydi! Asosiy qoida: yaxshilanib qolsangiz ham kursni oxirigacha yetkazing. Qat\'iy soat bo\'yicha, faqat suv bilan iching (sut bilan emas). Har antibiotikdan 2 soat keyin probiotik iching.' },
  ],
  en: [
    { keys: ['head','pain','migr'], reply: '💊 For headaches, Paracetamol or Ibuprofen usually help. Paracetamol is gentler — good for simple headaches. Ibuprofen works better for inflammatory pain. Both should be taken after food. If the pain is severe or recurring — see a doctor.' },
    { keys: ['fever','temperatur','hot'], reply: '🌡 Below 38.5°C — no need to bring down the temperature. Above — Paracetamol (gentler) or Ibuprofen. Drink plenty of water. If fever lasts >3 days — see a doctor.' },
    { keys: ['analog','alternative','instead','replac'], reply: '🔄 Analogs depend on the medicine. For example: Paracetamol ↔ Ibuprofen (both relieve pain, but differently). Aspirin can be replaced with Ibuprofen for pain. Loratadine ↔ Cetirizine (both antihistamines). Tell me the specific medicine and I\'ll give a more precise answer!' },
    { keys: ['stomach','nausea','belly'], reply: '🫙 For stomach cramps — No-shpa. For nausea — avoid eating for 1-2 hours. For poisoning — drink lots of water. If the pain is sharp or doesn\'t pass — see a doctor urgently.' },
    { keys: ['sleep','insomn'], reply: '🌙 Melatonin helps with sleep disorders. Take it 30–60 minutes before bed, not with food. Dim the lights in advance. It\'s not a sleeping pill — it regulates your body clock.' },
    { keys: ['allerg'], reply: '🤧 Loratadine works well for allergies — doesn\'t cause drowsiness unlike older medicines. Take once a day, preferably in the morning. For a severe reaction — see a doctor immediately.' },
    { keys: ['cough'], reply: '💊 For a wet cough — Ambroxol (thins the mucus). Take after food and drink plenty of water during the day — this helps flush out mucus. A dry cough is treated differently — best to check with a doctor.' },
    { keys: ['antibiot'], reply: '⚠️ Antibiotics must be prescribed by a doctor! Main rule: finish the full course even if you feel better. Take strictly on schedule, with water only (not milk). Take probiotics 2 hours after each antibiotic dose.' },
  ],
}

function getDemoReply(text, lang) {
  const low = text.toLowerCase()
  const rules = DEMO[lang] || DEMO.en
  for (const rule of rules) {
    if (rule.keys.some(k => low.includes(k))) return rule.reply
  }
  const defaults = {
    ru: '🤔 Хороший вопрос! Для точного ответа лучше обратиться к врачу или фармацевту. Я могу помочь с общими вопросами: симптомы, аналоги, как принимать конкретное лекарство.',
    uz: '🤔 Yaxshi savol! Aniq javob uchun shifokor yoki dorixonaga murojaat qilish yaxshiroq. Men umumiy savollar bo\'yicha yordam bera olaman: alomatlar, analoglar, dorini qanday ichish.',
    en: '🤔 Good question! For a precise answer, it\'s better to consult a doctor or pharmacist. I can help with general questions: symptoms, analogs, how to take a specific medicine.',
  }
  return defaults[lang] || defaults.en
}

export default function AiPanel({ lang, t, onClose }) {
  const [messages, setMessages] = useState([
    { role: 'bot', text: t.aiWelcome }
  ])
  const [input, setInput]   = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function send() {
    const text = input.trim()
    if (!text || loading) return

    setMessages(m => [...m, { role: 'user', text }])
    setInput('')
    setLoading(true)

    // Пробуем реальный API, если ключ есть в переменных сборки
    const apiKey = import.meta.env?.VITE_ANTHROPIC_KEY
    if (apiKey) {
      try {
        const history = messages.map(m => ({
          role: m.role === 'bot' ? 'assistant' : 'user',
          content: m.text
        }))
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({
            model: 'claude-sonnet-4-6',
            max_tokens: 500,
            system: `You are a helpful pharmacist assistant on MedInfo website. Help users understand medications: how to take them, side effects, analogs, what symptoms suggest. Always recommend consulting a real doctor for serious concerns. Respond in the same language the user writes in. Be concise and friendly.`,
            messages: [...history, { role: 'user', content: text }],
          }),
        })
        const data = await res.json()
        const reply = data.content?.[0]?.text || getDemoReply(text, lang)
        setMessages(m => [...m, { role: 'bot', text: reply }])
      } catch {
        setMessages(m => [...m, { role: 'bot', text: getDemoReply(text, lang) }])
      }
    } else {
      // Демо-режим: пауза 800ms для реализма
      await new Promise(r => setTimeout(r, 800))
      setMessages(m => [...m, { role: 'bot', text: getDemoReply(text, lang) }])
    }
    setLoading(false)
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  return (
    <>
      <div className="ai-overlay" onClick={onClose} />
      <div className="ai-panel">
        <div className="ai-panel-head">
          <div>
            <h3>✨ {t.aiTitle}</h3>
            <p>{t.aiSubtitle}</p>
          </div>
          <button className="ai-close" onClick={onClose}>✕</button>
        </div>

        <div className="ai-messages">
          {messages.map((m, i) => (
            <div key={i} className={`ai-msg ${m.role}`}>{m.text}</div>
          ))}
          {loading && (
            <div className="ai-msg bot typing">{t.aiTyping}</div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="ai-input-row">
          <input
            className="ai-input"
            placeholder={t.aiPlaceholder}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            disabled={loading}
          />
          <button className="ai-send" onClick={send} disabled={loading || !input.trim()}>
            ➤
          </button>
        </div>
      </div>
    </>
  )
}
