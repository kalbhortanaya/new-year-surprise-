import { useEffect, useRef } from 'react'

export default function Sky({ fireworks, burst }) {
  const ref = useRef(null), props = useRef({})
  props.current.fireworks = fireworks
  useEffect(() => { props.current.warp = 90 }, [burst])
  useEffect(() => {
    const cv = ref.current, g = cv.getContext('2d'), R = Math.random
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, raf, t = 0, sparks = [], shoot = null
    const size = () => { const d = Math.min(devicePixelRatio, 2); w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0) }
    size(); addEventListener('resize', size)
    const stars = Array.from({ length: innerWidth < 600 ? 110 : 220 }, () => ({ x: R(), y: R(), r: R() * 1.6 + 0.3, p: R() * 7, gold: R() < 0.35 }))
    const draw = () => {
      t++; g.clearRect(0, 0, w, h)
      const warp = props.current.warp > 0 ? props.current.warp-- / 90 : 0
      for (const s of stars) {
        s.y -= (0.00008 * s.r) * (still ? 0 : 1); if (s.y < 0) s.y = 1
        const dx = s.x * w - w / 2, dy = s.y * h - h / 2, k = still ? 0 : warp * 0.5
        g.globalAlpha = 0.45 + 0.55 * Math.abs(Math.sin(t / 50 + s.p))
        g.strokeStyle = s.gold ? '#ffd98a' : '#e4d4ff'; g.lineWidth = s.r * 1.4; g.lineCap = 'round'
        g.beginPath(); g.moveTo(s.x * w, s.y * h); g.lineTo(s.x * w + dx * k + 0.1, s.y * h + dy * k); g.stroke()
      }
      if (!still && !shoot && R() < 0.006) shoot = { x: R() * w, y: R() * h * 0.4, a: 1 }
      if (shoot) {
        g.globalAlpha = shoot.a; g.strokeStyle = '#fff1cc'; g.lineWidth = 1.5
        g.beginPath(); g.moveTo(shoot.x, shoot.y); g.lineTo(shoot.x - 90, shoot.y - 40); g.stroke()
        shoot.x += 11; shoot.y += 5; if ((shoot.a -= 0.018) <= 0) shoot = null
      }
      if (!still && props.current.fireworks && t % 38 === 0) {
        const x = w * (0.1 + R() * 0.8), y = h * (0.08 + R() * 0.45), hue = [45, 285, 330][t / 38 % 3]
        for (let n = 0; n < 60; n++) { const a = R() * 6.283, v = R() * 4 + 1; sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: 1, hue }) }
      }
      sparks = sparks.filter(p => p.a > 0)
      for (const p of sparks) {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.04; p.a -= 0.014
        g.globalAlpha = Math.max(p.a, 0); g.fillStyle = `hsl(${p.hue} 100% 72%)`; g.fillRect(p.x, p.y, 2.5, 2.5)
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) }
  }, [])
  return <canvas ref={ref} className="sky" aria-hidden="true" />
}
