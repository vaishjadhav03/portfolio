'use client'

import { useEffect, useRef } from 'react'

const rand = (a, b) => a + Math.random() * (b - a)
const gauss = () => Math.random() + Math.random() + Math.random() + Math.random() - 2
const TAU = Math.PI * 2
const TILT = (22 * Math.PI) / 180 // galaxy band angle, matches the CSS band below
const STAR_COLORS = ['#FFF3E6', '#FFF3E6', '#FFB066', '#E3C4FF']

export default function GalaxyBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let stars = []
    let rocks = []
    let shooters = []
    let nextShot = 1.5
    let raf = 0
    let last = performance.now()

    const makeStar = (onBand) => {
      let x
      let y
      if (onBand) {
        const u = rand(-0.75, 0.75) * Math.hypot(w, h)
        const v = gauss() * 0.075 * Math.max(w, h)
        x = w / 2 + u * Math.cos(TILT) + v * Math.sin(TILT)
        y = h / 2 - u * Math.sin(TILT) + v * Math.cos(TILT)
      } else {
        x = rand(0, w)
        y = rand(0, h)
      }
      const r = Math.random() < 0.08 ? rand(1.3, 2) : rand(0.35, 1.2)
      return {
        x, y, r,
        base: rand(0.35, 1),
        tw: rand(0.8, 3),
        ph: rand(0, TAU),
        vy: r * rand(1.5, 4),
        c: STAR_COLORS[(Math.random() * STAR_COLORS.length) | 0],
      }
    }

    const makeRock = () => {
      const n = 9 + ((Math.random() * 4) | 0)
      const size = rand(6, 20)
      return {
        x: rand(0, w), y: rand(0, h), size,
        vx: rand(-22, -6), vy: rand(6, 20),
        rot: rand(0, TAU), vr: rand(-0.6, 0.6),
        pts: Array.from({ length: n }, (_, i) => [(i / n) * TAU, size * rand(0.65, 1.1)]),
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(420, Math.round((w * h) / 4200))
      stars = Array.from({ length: count }, (_, i) => makeStar(i < count * 0.45))
      rocks = Array.from({ length: w < 640 ? 5 : 9 }, makeRock)
      if (reduce) draw(performance.now(), 0)
    }

    const spawnShooter = () => {
      const a = rand(52, 68) * (Math.PI / 180)
      shooters.push({
        x: rand(0.25 * w, 1.1 * w), y: rand(-0.1 * h, 0.35 * h),
        dx: -Math.cos(a), dy: Math.sin(a),
        speed: rand(650, 1000), len: rand(110, 220), life: 0, ttl: rand(1.1, 1.8),
      })
    }

    function draw(t, dt) {
      ctx.clearRect(0, 0, w, h)

      // stars
      for (const s of stars) {
        if (!reduce) {
          s.y += s.vy * dt
          if (s.y > h + 4) { s.y = -4; s.x = rand(0, w) }
        }
        const a = s.base * (0.65 + 0.35 * Math.sin((t / 1000) * s.tw + s.ph))
        ctx.fillStyle = s.c
        if (s.r > 1.2) {
          ctx.globalAlpha = a * 0.18
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.r * 3, 0, TAU)
          ctx.fill()
        }
        ctx.globalAlpha = a
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, TAU)
        ctx.fill()
      }

      // asteroids
      for (const r of rocks) {
        if (!reduce) {
          r.x += r.vx * dt
          r.y += r.vy * dt
          r.rot += r.vr * dt
          if (r.x < -40) r.x = w + 40
          if (r.y > h + 40) { r.y = -40; r.x = rand(0, w + 40) }
        }
        ctx.save()
        ctx.translate(r.x, r.y)
        ctx.rotate(r.rot)
        ctx.globalAlpha = 0.9
        ctx.beginPath()
        r.pts.forEach(([ang, rad], i) => {
          const px = Math.cos(ang) * rad
          const py = Math.sin(ang) * rad
          if (i === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        })
        ctx.closePath()
        const g = ctx.createRadialGradient(-r.size * 0.35, -r.size * 0.35, 1, 0, 0, r.size * 1.1)
        g.addColorStop(0, '#9A6A78')
        g.addColorStop(1, '#3A1B40')
        ctx.fillStyle = g
        ctx.fill()
        ctx.lineWidth = 1
        ctx.strokeStyle = 'rgba(255,176,102,.55)'
        ctx.stroke()
        ctx.restore()
      }

      // falling stars
      for (let i = shooters.length - 1; i >= 0; i--) {
        const s = shooters[i]
        s.life += dt
        s.x += s.dx * s.speed * dt
        s.y += s.dy * s.speed * dt
        if (s.life > s.ttl || s.y > h + 50 || s.x < -50) {
          shooters.splice(i, 1)
          continue
        }
        const fade = Math.min(1, (s.ttl - s.life) * 2)
        const tx = s.x - s.dx * s.len
        const ty = s.y - s.dy * s.len
        const g = ctx.createLinearGradient(s.x, s.y, tx, ty)
        g.addColorStop(0, 'rgba(255,243,230,1)')
        g.addColorStop(0.35, 'rgba(255,140,50,.6)')
        g.addColorStop(1, 'rgba(255,122,26,0)')
        ctx.globalAlpha = fade
        ctx.strokeStyle = g
        ctx.lineWidth = 2
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(tx, ty)
        ctx.stroke()
        ctx.fillStyle = '#FFF3E6'
        ctx.beginPath()
        ctx.arc(s.x, s.y, 1.8, 0, TAU)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      nextShot -= dt
      if (nextShot <= 0) {
        spawnShooter()
        nextShot = rand(1.2, 3.5)
      }
      draw(now, dt)
      raf = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize)
    if (!reduce) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* nebula glows */}
      <div className="absolute -left-[12vmax] top-[8%] size-[46vmax] animate-drift-a rounded-full bg-[#FF7A1A] opacity-[.14] blur-[90px]" />
      <div className="absolute -right-[14vmax] bottom-0 size-[50vmax] animate-drift-b rounded-full bg-[#8E3FA8] opacity-[.35] blur-[100px]" />
      <div className="absolute left-[30%] top-[38%] size-[34vmax] animate-drift-a rounded-full bg-[#FFB066] opacity-[.07] blur-[90px]" />
      {/* milky way band */}
      <div className="absolute left-1/2 top-1/2 h-[28vmax] w-[170vmax] -translate-x-1/2 -translate-y-1/2 -rotate-[22deg] bg-[linear-gradient(transparent,rgba(255,190,130,.09)_45%,rgba(255,243,230,.12)_50%,rgba(200,140,255,.08)_58%,transparent)] blur-[30px]" />
      <canvas ref={ref} className="absolute inset-0 size-full" />
    </div>
  )
}