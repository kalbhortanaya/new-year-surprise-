import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import c from '../content'
import { Next } from './Scenes'

const n = c.memories.length
export default function Gallery({ next }) {
  const [at, setAt] = useState(null)
  const move = d => setAt(a => (a + d + n) % n)
  useEffect(() => {
    if (at === null) return
    const key = e => { if (e.key === 'Escape') setAt(null); if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  }, [at])
  return <>
    <h2>Our memories</h2>
    <div className="gallery">{c.memories.map((m, i) =>
      <div key={m.src} className="float" style={{ animationDelay: `${-i}s` }}>
        <motion.button className="polaroid" onClick={() => setAt(i)} initial={{ rotate: [-6, 4, -3, 7, -5, 3, -4][i % 7] }} whileHover={{ rotate: 0, scale: 1.07 }} whileTap={{ scale: 0.96 }}>
          <img src={m.src} alt={m.caption} /><span>{m.caption}</span>
        </motion.button>
      </div>)}</div>
    <Next onClick={next} />
    {at !== null && <motion.div className="lightbox" role="dialog" aria-modal="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setAt(null)}>
      <AnimatePresence mode="wait">
        <motion.figure key={at} onClick={e => e.stopPropagation()} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }}
          drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, i) => Math.abs(i.offset.x) > 60 && move(i.offset.x < 0 ? 1 : -1)}>
          <img src={c.memories[at].src} alt={c.memories[at].caption} draggable="false" /><figcaption>{c.memories[at].caption}</figcaption>
        </motion.figure>
      </AnimatePresence>
      <div className="controls" onClick={e => e.stopPropagation()}>
        <button aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft /></button>
        <button aria-label="Close" onClick={() => setAt(null)}><X /></button>
        <button aria-label="Next photo" onClick={() => move(1)}><ChevronRight /></button>
      </div>
    </motion.div>}
  </>
}
