import { useEffect, useRef } from 'react'
import renatoHero from '../assets/renato-hero.jpeg'

export default function PortraitParticles() {
  const figureRef = useRef(null)
  const canvasRef = useRef(null)
  const imageRef = useRef(null)

  useEffect(() => {
    const figure = figureRef.current
    const canvas = canvasRef.current
    const photo = imageRef.current
    if (!figure || !canvas || !photo) return
    const ctx = canvas.getContext('2d')
    const sampleCanvas = document.createElement('canvas')
    const sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true })
    if (!ctx || !sampleCtx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let width = 1, height = 1, dpr = 1, frame = 0
    let particles = [], active = false
    let pointer = { x: -999, y: -999 }
    let lastSpawn = 0

    const resetMask = () => {
      photo.style.removeProperty('--erase-x')
      photo.style.removeProperty('--erase-y')
      photo.classList.remove('is-disintegrating')
    }

    function resize() {
      const rect = photo.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      sampleCanvas.width = width
      sampleCanvas.height = height
      if (!photo.naturalWidth) return
      const scale = Math.max(width / photo.naturalWidth, height / photo.naturalHeight)
      const w = photo.naturalWidth * scale, h = photo.naturalHeight * scale
      sampleCtx.clearRect(0, 0, width, height)
      sampleCtx.drawImage(photo, (width - w) / 2, (height - h) / 2, w, h)
      particles = []
    }

    function spawn() {
      if (!photo.naturalWidth || particles.length > 850) return
      const batch = width < 400 ? 32 : 55
      for (let i = 0; i < batch; i++) {
        const angle = Math.random() * Math.PI * 2
        const radius = Math.sqrt(Math.random()) * 69
        const ox = Math.round(pointer.x + Math.cos(angle) * radius)
        const oy = Math.round(pointer.y + Math.sin(angle) * radius)
        if (ox < 2 || oy < 2 || ox >= width - 2 || oy >= height - 2) continue
        const pixel = sampleCtx.getImageData(ox, oy, 1, 1).data
        const speed = 2.3 + Math.random() * 5.5
        particles.push({ ox, oy, x: ox, y: oy,
          vx: Math.cos(angle) * speed + (Math.random() - .5) * 2,
          vy: Math.sin(angle) * speed + (Math.random() - .5) * 2,
          size: 1.4 + Math.random() * 3.4,
          color: `rgb(${pixel[0]},${pixel[1]},${pixel[2]})`,
          glow: Math.random() < .18, life: 1 })
      }
    }

    function draw(now = 0) {
      frame = 0
      ctx.clearRect(0, 0, width, height)
      if (active && now - lastSpawn > 28) { spawn(); lastSpawn = now }
      if (active) {
        const halo = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 100)
        halo.addColorStop(0, 'rgba(0,217,255,.19)')
        halo.addColorStop(.55, 'rgba(0,153,255,.07)')
        halo.addColorStop(1, 'rgba(0,153,255,0)')
        ctx.fillStyle = halo
        ctx.fillRect(pointer.x - 100, pointer.y - 100, 200, 200)
      }
      particles = particles.filter(p => {
        if (active) {
          p.vx *= .96; p.vy *= .96
          p.x += p.vx; p.y += p.vy
          p.life = Math.max(.58, p.life - .005)
        } else {
          p.vx = (p.vx + (p.ox - p.x) * .055) * .78
          p.vy = (p.vy + (p.oy - p.y) * .055) * .78
          p.x += p.vx; p.y += p.vy
          p.life = Math.min(1, p.life + .02)
          if (Math.abs(p.x - p.ox) + Math.abs(p.y - p.oy) < 1.6) return false
        }
        ctx.globalAlpha = p.life
        ctx.fillStyle = p.glow ? '#6be7ff' : p.color
        if (p.glow) { ctx.shadowColor = '#00bfff'; ctx.shadowBlur = 9 }
        ctx.fillRect(p.x, p.y, p.size, p.size)
        ctx.shadowBlur = 0
        return true
      })
      ctx.globalAlpha = 1
      if (active || particles.length) frame = requestAnimationFrame(draw)
    }

    function move(event) {
      if (reduceMotion.matches || !finePointer.matches) return
      const rect = photo.getBoundingClientRect()
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      active = true

      photo.style.setProperty('--erase-x', `${pointer.x}px`)
      photo.style.setProperty('--erase-y', `${pointer.y}px`)
      photo.classList.add('is-disintegrating')
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function leave() {
      active = false

      resetMask()
      if (!frame && particles.length) frame = requestAnimationFrame(draw)
    }
    function onResize() { resize(); leave() }
    figure.addEventListener('pointerenter', move)
    figure.addEventListener('pointermove', move)
    figure.addEventListener('pointerleave', leave)
    window.addEventListener('resize', onResize, { passive: true })
    photo.addEventListener('load', onResize)
    if (photo.complete) resize()
    return () => {
      cancelAnimationFrame(frame)
      figure.removeEventListener('pointerenter', move)
      figure.removeEventListener('pointermove', move)
      figure.removeEventListener('pointerleave', leave)
      window.removeEventListener('resize', onResize)
      photo.removeEventListener('load', onResize)
      resetMask()
    }
  }, [])

  return (
    <figure
      ref={figureRef}
      className="portrait-particles"
      aria-label="Retrato de Renato Costa, RO Digital Labs"
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`circuit circuit-${n}`} aria-hidden="true" />
      ))}
      <img
        ref={imageRef}
        src={renatoHero}
        alt="Renato Costa - RO Digital Labs"
        className="portrait-particles__image"
      />
      <canvas
        ref={canvasRef}
        className="portrait-particles__canvas"
        aria-hidden="true"
      />
    </figure>
  )
}
