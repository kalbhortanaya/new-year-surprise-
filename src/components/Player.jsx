import { useEffect, useState } from 'react'
import { Music, Pause, Play } from 'lucide-react'

export default function Player({ audio }) {
  const [on, setOn] = useState(!audio.current.paused)
  const [vol, setVol] = useState(0.7)
  useEffect(() => {
    const a = audio.current, sync = () => setOn(!a.paused)
    a.addEventListener('play', sync); a.addEventListener('pause', sync); sync()
    return () => { a.removeEventListener('play', sync); a.removeEventListener('pause', sync) }
  }, [audio])
  useEffect(() => { audio.current.volume = vol }, [vol, audio])
  return (
    <div className="player">
      <Music size={18} className={on ? 'spin' : 'spin off'} />
      <button aria-label={on ? 'Pause music' : 'Play music'} onClick={() => on ? audio.current.pause() : audio.current.play()}>{on ? <Pause size={18} /> : <Play size={18} />}</button>
      <input type="range" min="0" max="1" step="0.05" value={vol} aria-label="Volume" onChange={e => setVol(+e.target.value)} />
    </div>
  )
}
