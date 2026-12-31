import { useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import c from './content'
import Sky from './components/Sky'
import Player from './components/Player'
import Envelope from './components/Envelope'
import Gallery from './components/Gallery'
import { Opening, Reveal, Wishes, Promise_, Finale } from './components/Scenes'

const scenes = [Opening, Reveal, Envelope, Wishes, Gallery, Promise_, Finale]

export default function App() {
  const [i, setI] = useState(0)
  const audio = useRef(null)
  const next = () => {
    if (i === 0) audio.current.play().catch(() => {}) // must run inside the tap
    setI((i + 1) % scenes.length) // the last scene replays from the start
  }
  const Scene = scenes[i]
  return (
    <MotionConfig reducedMotion="user">
      <Sky fireworks={i === scenes.length - 1} burst={i} />
      <audio ref={audio} src={c.music} loop preload="auto" />
      <AnimatePresence mode="wait">
        <motion.main key={i} className="scene" initial={{ opacity: 0, scale: 0.92, filter: 'blur(12px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 1.12, filter: 'blur(12px)' }} transition={{ duration: 0.8 }}>
          <div className="inner"><Scene next={next} /></div>
        </motion.main>
      </AnimatePresence>
      {i > 0 && <Player audio={audio} />}
    </MotionConfig>
  )
}
