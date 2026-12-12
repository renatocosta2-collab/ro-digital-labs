import { useEffect, useRef } from 'react'

export default function CircuitBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let width = 1
    let height = 1
    let nodes = []
    let frame = 0
    let visible = true
    let cancelled = false
    let last = 0
    let traveller = null
    let nextTraveller = 0

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(60, Math.max(24, Math.floor((width * height) / 26000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1 + Math.random() * 1.6,
        pulse: Math.random() * Math.PI * 2,
      }))
    }

    function draw(now) {
      frame = 0
      if (cancelled) return
      const dt = Math.min(2.5, Math.max(0.5, (now - (last || now)) / 16.67))
      last = now
      ctx.clearRect(0, 0, width, height)
      for (const n of nodes) {
        n.x += n.vx * dt
        n.y += n.vy * dt
        n.pulse += 0.02 * dt
        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1
      }
      const link = 130
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 > link * link) continue
          const alpha = (1 - Math.sqrt(d2) / link) * 0.16
          ctx.strokeStyle = `rgba(102, 216, 255, ${alpha})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
      for (const n of nodes) {
        const glow = 0.35 + Math.sin(n.pulse) * 0.2
        ctx.fillStyle = `rgba(102, 216, 255, ${glow})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!traveller && now > nextTraveller && nodes.length > 1) {
        const a = nodes[Math.floor(Math.random() * nodes.length)]
        const near = nodes.filter(b => b !== a && Math.hypot(a.x - b.x, a.y - b.y) < link)
        if (near.length) {
          traveller = { a, b: near[Math.floor(Math.random() * near.length)], t: 0 }
          nextTraveller = now + 2500 + Math.random() * 3500
        } else {
          nextTraveller = now + 1200
        }
      }
      if (traveller) {
        traveller.t += 0.014 * dt
        if (traveller.t >= 1) {
          traveller = null
        } else {
          const x = traveller.a.x + (traveller.b.x - traveller.a.x) * traveller.t
          const y = traveller.a.y + (traveller.b.y - traveller.a.y) * traveller.t
          ctx.globalCompositeOperation = 'lighter'
          ctx.fillStyle = 'rgba(140, 225, 255, 0.9)'
          ctx.beginPath()
          ctx.arc(x, y, 2.6, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = 'rgba(102, 216, 255, 0.25)'
          ctx.beginPath()
          ctx.arc(x, y, 7, 0, Math.PI * 2)
          ctx.fill()
          ctx.globalCompositeOperation = 'source-over'
        }
      }
      if (visible) frame = requestAnimationFrame(draw)
    }

    function drawStatic() {
      ctx.clearRect(0, 0, width, height)
      for (const n of nodes) {
        ctx.fillStyle = 'rgba(102, 216, 255, 0.35)'
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    resize()
    if (reducedMotion.matches) {
      drawStatic()
    } else {
      frame = requestAnimationFrame(draw)
    }

    let rt
    const onResize = () => {
      clearTimeout(rt)
      rt = setTimeout(() => {
        resize()
        if (reducedMotion.matches) drawStatic()
      }, 150)
    }
    window.addEventListener('resize', onResize, { passive: true })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame && !reducedMotion.matches) frame = requestAnimationFrame(draw)
    })
    observer.observe(canvas)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      clearTimeout(rt)
      window.removeEventListener('resize', onResize)
      observer.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="circuit-background" aria-hidden="true" />
}
