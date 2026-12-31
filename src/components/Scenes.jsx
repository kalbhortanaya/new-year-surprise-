import { useState } from 'react'
import { motion } from 'framer-motion'
import c from '../content'

const rise = d => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 1 } })
export const Next = ({ onClick, children = 'Continue ♡' }) => <button className="glow" onClick={onClick}>{children}</button>
export const Floaters = ({ chars = ['♡', '✦', '♥'] }) => (
  <div className="floaters" aria-hidden="true">{Array.from({ length: 18 }, (_, i) =>
    <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-i * 0.9}s`, animationDuration: `${9 + (i % 6)}s` }}>{chars[i % chars.length]}</span>)}</div>
)

export const Opening = ({ next }) => <>
  <motion.h1 className="script" {...rise(0.3)}>{c.opening[0]}</motion.h1>
  {c.opening.slice(1).map((t, i) => <motion.p className="lead" key={t} {...rise(1.4 + i)}>{t}</motion.p>)}
  <motion.div {...rise(3.2)}><Next onClick={next}>{c.openButton}</Next></motion.div>
</>

export const Reveal = ({ next }) => <>
  <Floaters />
  <h1 className="gold" aria-label={c.reveal.title}>{c.reveal.title.split(' ').map((word, i) =>
    <motion.span aria-hidden="true" key={i} initial={{ opacity: 0, rotateX: -90, y: 30 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} transition={{ delay: 0.5 + i * 0.3, duration: 0.9 }}>{word}</motion.span>)}</h1>
  <motion.h2 className="script" {...rise(2)}>{c.reveal.to}</motion.h2>
  <motion.p className="lead" {...rise(2.8)}>{c.reveal.line}</motion.p>
  <motion.div {...rise(3.4)}><Next onClick={next} /></motion.div>
</>

export function Wishes({ next }) {
  const [open, setOpen] = useState([])
  return <>
    <h2>My wishes for you</h2>
    <p>Tap each star to open it.</p>
    <div className="wishes">{c.wishes.map((w, i) =>
      <motion.button key={w} className={open.includes(i) ? 'wish open' : 'wish'} aria-expanded={open.includes(i)}
        onClick={() => setOpen(o => o.includes(i) ? o : [...o, i])} whileHover={{ y: -6 }} whileTap={{ scale: 0.95 }}>
        <motion.span key={String(open.includes(i))} initial={{ rotateY: 90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }}>{open.includes(i) ? w : '✦'}</motion.span>
      </motion.button>)}</div>
    <Next onClick={next} />
  </>
}

export function Promise_({ next }) {
  const [shown, setShown] = useState(false)
  return <>
    <motion.div layout className="promise">
      <h2 className="script">{c.promise.heading}</h2>
      <p className="lead">{c.promise.teaser}</p>
      {shown ? <motion.p {...rise(0.1)}>{c.promise.full}</motion.p> : <button className="glow" onClick={() => setShown(true)}>{c.promise.button}</button>}
    </motion.div>
    {shown && <Next onClick={next}>One last surprise ♡</Next>}
  </>
}

const Glass = ({ side }) => (
  <motion.svg width="80" height="160" viewBox="0 0 80 160" initial={{ x: side * 70, rotate: 0 }} animate={{ x: side * 4, rotate: -side * 14 }}
    transition={{ delay: 1, duration: 1.4, repeat: Infinity, repeatType: 'reverse', repeatDelay: 0.5 }} aria-hidden="true">
    <path d="M24 40h32c0 30-6 48-16 48S24 70 24 40z" fill="#ffd67acc" />
    <path d="M22 8h36c2 50-6 80-18 80S20 58 22 8zM40 88v60M20 150h40" fill="none" stroke="#f4eaff" strokeWidth="3" />
    {[34, 44, 39].map((x, i) => <circle key={i} className="bubble" cx={x} cy="75" r="2" fill="#fff" style={{ animationDelay: `${i * 0.5}s` }} />)}
  </motion.svg>
)

export const Finale = ({ next }) => <>
  <Floaters chars={['♥', '▮', '♡', '▪']} />
  <div className="toast"><Glass side={-1} /><Glass side={1} /></div>
  <h1 className="gold">{c.finale.title}</h1>
  <motion.p className="lead" {...rise(1.2)}>{c.finale.line}</motion.p>
  <motion.h2 className="script" {...rise(2.2)}>{c.finale.wish}</motion.h2>
  <motion.p className="script" {...rise(3)}>{c.finale.sign}</motion.p>
  <Next onClick={next}>Replay the surprise</Next>
</>
