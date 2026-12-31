import { useState } from 'react'
import { motion } from 'framer-motion'
import c from '../content'
import { Next } from './Scenes'

export default function Envelope({ next }) {
  const [step, setStep] = useState(0) // 0 sealed, 1 opening, 2 reading
  const open = () => { setStep(1); setTimeout(() => setStep(2), 2000) }
  if (step === 2) return <>
    <motion.article className="paper" initial={{ y: 120, opacity: 0, rotateX: 25 }} animate={{ y: 0, opacity: 1, rotateX: 0 }} transition={{ duration: 1.1 }}>{c.letter}</motion.article>
    <Next onClick={next} />
  </>
  return <>
    <h2>A letter from Isha</h2>
    <button className={step ? 'envelope open' : 'envelope'} onClick={open} disabled={step > 0} aria-label="Open the letter">
      <span className="back" /><span className="note">Dear Sweetheart,</span><span className="front" /><span className="flap" /><span className="seal">♥</span>
    </button>
    <p>Tap the envelope to open it.</p>
  </>
}
