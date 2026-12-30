import { useEffect, useRef, useState } from 'react'
import './App.css'

/* ---------- ข้อความง้อ (แก้ไขได้ตามใจเลย) ---------- */
const PAGES = [
  {
    title: 'เธอคั้บ... 🥺',
    text: 'เค้าขอโทษนะคั้บ เค้ารู้ตัวแล้วว่าที่ผ่านมาเค้าทำตัวไม่ดีกับเธอเลย',
  },
  {
    title: 'เค้าผิดเองงง 😢',
    text: 'เค้าผิดเองที่ไม่สนใจ ไม่ใส่ใจเธอ ปล่อยให้เธอรู้สึกเหงา รู้สึกเหมือนไม่สำคัญ ทั้งที่จริงๆ แล้วเธอสำคัญกับเค้าที่สุดเลยนะ',
  },
  {
    title: 'เค้าสัญญา 🤙',
    text: 'เค้าจะไม่ทำแบบนี้อีกแล้ว ต่อไปนี้เค้าจะสนใจเธอให้มากกว่านี้ ใส่ใจเธอให้มากขึ้นทุกๆ วันเลย',
  },
  {
    title: 'สัญญาของเค้า 💌',
    list: [
      'ตอบแชทเธอไวๆ ไม่ปล่อยให้รอ',
      'ฟังเธอทุกเรื่อง ไม่ว่าเรื่องเล็กหรือเรื่องใหญ่',
      'ถามเธอทุกวันว่าวันนี้เป็นยังไงบ้าง',
      'ไม่ทำให้เธอรู้สึกเหงาอีกแล้ว',
      'กอดเธอเยอะๆ ง้อเธอเก่งๆ 🤗',
    ],
  },
]

const NO_TEXTS = [
  'ไม่ยกโทษ 😤',
  'แน่ใจหรอ 🥺',
  'คิดดีๆ ก่อนน้าา',
  'เค้าจะร้องไห้แล้วนะ 😭',
  'ใจร้ายอ่ะ 💔',
  'ขอโอกาสเค้าอีกครั้งนะ 🙏',
  'กดปุ่มนู้นเถอะน้าาา',
  'จับไม่ได้หรอก 😝',
]

/* ---------- น้องหมีน่ารัก ---------- */
function Bear({ mood = 'sad' }) {
  return (
    <svg className={`bear bear-${mood}`} viewBox="0 0 200 200" aria-hidden="true">
      {/* ears */}
      <circle cx="52" cy="52" r="26" fill="#f3c9a6" />
      <circle cx="148" cy="52" r="26" fill="#f3c9a6" />
      <circle cx="52" cy="52" r="14" fill="#ffb3c7" />
      <circle cx="148" cy="52" r="14" fill="#ffb3c7" />
      {/* head */}
      <ellipse cx="100" cy="105" rx="72" ry="66" fill="#f7d6b8" />
      {/* blush */}
      <ellipse cx="55" cy="125" rx="13" ry="8" fill="#ff9fb8" opacity=".7" />
      <ellipse cx="145" cy="125" rx="13" ry="8" fill="#ff9fb8" opacity=".7" />
      {/* eyes */}
      {mood === 'happy' ? (
        <g stroke="#5b3242" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M60 105 Q72 90 84 105" />
          <path d="M116 105 Q128 90 140 105" />
        </g>
      ) : (
        <g>
          <ellipse cx="72" cy="102" rx="10" ry="12" fill="#5b3242" />
          <ellipse cx="128" cy="102" rx="10" ry="12" fill="#5b3242" />
          <circle cx="75" cy="97" r="4" fill="#fff" />
          <circle cx="131" cy="97" r="4" fill="#fff" />
          <g stroke="#5b3242" strokeWidth="4" strokeLinecap="round">
            <path d="M58 84 L82 78" />
            <path d="M142 84 L118 78" />
          </g>
          <path className="tear" d="M66 118 q-6 10 0 14 q6 -4 0 -14z" fill="#8fd3ff" />
          <path className="tear tear2" d="M134 118 q-6 10 0 14 q6 -4 0 -14z" fill="#8fd3ff" />
        </g>
      )}
      {/* snout */}
      <ellipse cx="100" cy="128" rx="22" ry="16" fill="#fff1e4" />
      <ellipse cx="100" cy="121" rx="8" ry="5.5" fill="#5b3242" />
      {mood === 'happy' ? (
        <path d="M88 132 Q100 146 112 132" stroke="#5b3242" strokeWidth="4" fill="#ff7fa3" strokeLinecap="round" />
      ) : (
        <path d="M90 140 Q100 132 110 140" stroke="#5b3242" strokeWidth="4" fill="none" strokeLinecap="round" />
      )}
      {/* heart in paws */}
      <g className="bear-heart">
        <path
          d="M100 196 C70 176 66 160 80 152 C90 147 98 154 100 160 C102 154 110 147 120 152 C134 160 130 176 100 196Z"
          fill="#ff5c8a"
        />
        <circle cx="74" cy="168" r="11" fill="#f3c9a6" />
        <circle cx="126" cy="168" r="11" fill="#f3c9a6" />
      </g>
    </svg>
  )
}

/* ---------- หัวใจลอยพื้นหลัง ---------- */
function FloatingHearts() {
  const [hearts] = useState(() =>
    Array.from({ length: 22 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 14 + Math.random() * 26,
      delay: Math.random() * 12,
      duration: 9 + Math.random() * 10,
      emoji: ['💗', '💕', '💖', '🩷', '✨', '🌸'][i % 6],
    })),
  )
  return (
    <div className="floating" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  )
}

export default function App() {
  const [stage, setStage] = useState('intro') // intro | letter | ask | yay
  const [page, setPage] = useState(0)
  const [noCount, setNoCount] = useState(0)
  const [noPos, setNoPos] = useState(null)
  const [bursts, setBursts] = useState([])
  const idRef = useRef(0)

  const burst = (x, y, n = 10) => {
    const items = Array.from({ length: n }, () => ({
      id: idRef.current++,
      x,
      y,
      dx: (Math.random() - 0.5) * 260,
      dy: -60 - Math.random() * 200,
      r: (Math.random() - 0.5) * 80,
      e: ['💖', '💕', '💗', '💘', '🩷'][Math.floor(Math.random() * 5)],
    }))
    setBursts((b) => [...b, ...items])
    const ids = new Set(items.map((i) => i.id))
    setTimeout(() => setBursts((b) => b.filter((i) => !ids.has(i.id))), 1400)
  }

  // หัวใจฝนตกตอนยกโทษให้แล้ว
  useEffect(() => {
    if (stage !== 'yay') return
    const t = setInterval(() => {
      burst(Math.random() * window.innerWidth, window.innerHeight * (0.3 + Math.random() * 0.5), 6)
    }, 450)
    return () => clearInterval(t)
  }, [stage])

  const handleTap = (e) => {
    const p = e.touches?.[0] ?? e
    if (p.clientX != null) burst(p.clientX, p.clientY, 5)
  }

  const dodge = () => {
    const w = window.innerWidth
    const h = window.innerHeight
    const bw = 170
    const bh = 56
    setNoPos({
      left: 12 + Math.random() * (w - bw - 24),
      top: 12 + Math.random() * (h - bh - 24),
    })
    setNoCount((c) => c + 1)
  }

  const yesScale = Math.min(1 + noCount * 0.15, 2.2)

  return (
    <main className="app" onPointerDown={handleTap}>
      <FloatingHearts />

      {stage === 'intro' && (
        <section className="card pop" key="intro">
          <Bear mood="sad" />
          <h1>เธอคั้บ...</h1>
          <p className="sub">เค้ามีอะไรอยากจะบอกเธอ</p>
          <p className="sub small">อ่านหน่อยได้มั้ยย 🥺👉👈</p>
          <button className="btn btn-pink" onClick={() => setStage('letter')}>
            เปิดอ่าน 💌
          </button>
        </section>
      )}

      {stage === 'letter' && (
        <section className="card letter pop" key={`page-${page}`}>
          <div className="dots">
            {PAGES.map((_, i) => (
              <span key={i} className={i <= page ? 'on' : ''} />
            ))}
          </div>
          <Bear mood="sad" />
          <h2>{PAGES[page].title}</h2>
          {PAGES[page].text && <p className="msg">{PAGES[page].text}</p>}
          {PAGES[page].list && (
            <ul className="promises">
              {PAGES[page].list.map((item, i) => (
                <li key={item} style={{ animationDelay: `${0.15 + i * 0.18}s` }}>
                  <span>💗</span> {item}
                </li>
              ))}
            </ul>
          )}
          <div className="row">
            {page > 0 && (
              <button className="btn btn-ghost" onClick={() => setPage(page - 1)}>
                ← ย้อนกลับ
              </button>
            )}
            <button
              className="btn btn-pink"
              onClick={() => (page < PAGES.length - 1 ? setPage(page + 1) : setStage('ask'))}
            >
              {page < PAGES.length - 1 ? 'ต่อไป →' : 'อ่านจบแล้ว 🥹'}
            </button>
          </div>
        </section>
      )}

      {stage === 'ask' && (
        <section className="card pop" key="ask">
          <Bear mood="sad" />
          <h2>ยกโทษให้เค้านะคั้บ 🥺</h2>
          <p className="sub">เค้ารักเธอมากๆ เลยนะ</p>
          {noCount > 0 && <p className="sub small plead">{NO_TEXTS[(noCount - 1) % NO_TEXTS.length]}</p>}
          <div className="row ask-row">
            <button
              className="btn btn-pink btn-yes"
              style={{ transform: `scale(${yesScale})` }}
              onClick={(e) => {
                burst(e.clientX, e.clientY, 24)
                setStage('yay')
              }}
            >
              ยกโทษให้ 💖
            </button>
            <button
              className="btn btn-ghost btn-no"
              style={noPos ? { position: 'fixed', left: noPos.left, top: noPos.top } : undefined}
              onMouseEnter={dodge}
              onTouchStart={dodge}
              onClick={dodge}
            >
              {noCount === 0 ? 'ไม่ยกโทษ 😤' : NO_TEXTS[noCount % NO_TEXTS.length]}
            </button>
          </div>
        </section>
      )}

      {stage === 'yay' && (
        <section className="card pop yay" key="yay">
          <Bear mood="happy" />
          <h1>เย้ๆๆ 🥰</h1>
          <p className="msg">
            ขอบคุณที่ยกโทษให้เค้านะคั้บ
            <br />
            เค้าจะเป็นเด็กดี ดูแลเธอให้ดีที่สุดเลย
          </p>
          <p className="love">รักเธอที่สุดในโลกเลย 💕</p>
          <button
            className="btn btn-pink"
            onClick={(e) => burst(e.clientX, e.clientY, 30)}
          >
            กอดเค้าหน่อย 🤗
          </button>
        </section>
      )}

      <div className="bursts" aria-hidden="true">
        {bursts.map((b) => (
          <span
            key={b.id}
            style={{
              left: b.x,
              top: b.y,
              '--dx': `${b.dx}px`,
              '--dy': `${b.dy}px`,
              '--r': `${b.r}deg`,
            }}
          >
            {b.e}
          </span>
        ))}
      </div>
    </main>
  )
}
