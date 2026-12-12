import { useEffect, useRef, useState } from 'react'
import renatoHero from '../assets/renato-hero.jpeg'

export default function PortraitDisintegration() {
  const figureRef = useRef(null)
  const canvasRef = useRef(null)
  const imageRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [assembled, setAssembled] = useState(false)

  useEffect(() => {
    const figure = figureRef.current
    const canvas = canvasRef.current
    const photo = imageRef.current
    if (!figure || !canvas || !photo) return

    const ctx = canvas.getContext('2d')
    const source = document.createElement('canvas')
    const sourceCtx = source.getContext('2d', { willReadFrequently: true })
    if (!ctx || !sourceCtx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const MAX_PARTICLES = window.innerWidth < 520 ? 12000 : 18000
    const RADIUS = window.innerWidth < 520 ? 90 : 120

    let width = 1
    let height = 1
    let particles = []
    let phase = 'idle'
    let startTime = 0
    let lastTime = 0
    let frame = 0
    let visible = true
    let pointer = { x: -9999, y: -9999, down: false }
    let wave = null
    let nextWave = 0
    let settledCount = 0
    let cancelled = false
    let photoOn = false
    let photoFrames = 0

    function setPhotoVisible(show) {
      if (show === photoOn) return
      photoOn = show
      figure.classList.toggle('is-photo', show)
    }

    function drawSource() {
      if (!photo.naturalWidth || !photo.naturalHeight) return false
      const scale = Math.max(width / photo.naturalWidth, height / photo.naturalHeight)
      const w = photo.naturalWidth * scale
      const h = photo.naturalHeight * scale
      sourceCtx.clearRect(0, 0, width, height)
      sourceCtx.drawImage(photo, (width - w) / 2, (height - h) / 2, w, h)
      return true
    }

    function buildParticles(scattered) {
      const data = sourceCtx.getImageData(0, 0, width, height).data
      const gap = Math.max(3, Math.ceil(Math.sqrt((width * height) / MAX_PARTICLES)))
      const list = []
      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const i = (y * width + x) * 4
          if (data[i + 3] < 128) continue
          if (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2] < 12) continue
          const size = gap * (0.8 + Math.random() * 0.2)
          list.push({
            tx: x, ty: y,
            x: scattered ? Math.random() * width : x,
            y: scattered ? Math.random() * height : y,
            vx: 0, vy: 0,
            size,
            color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
            delay: Math.random() * 0.9,
            phase: Math.random() * Math.PI * 2,
            settled: !scattered,
          })
        }
      }
      return list
    }

    function resize(preserve) {
      const rect = figure.getBoundingClientRect()
      const w = Math.max(1, Math.round(rect.width))
      const h = Math.max(1, Math.round(rect.height))
      if (w === width && h === height && particles.length) return
      width = w
      height = h
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      source.width = width
      source.height = height
      if (!drawSource()) return
      const wasAssembled = preserve && phase === 'idle'
      particles = buildParticles(!wasAssembled)
      settledCount = wasAssembled ? particles.length : 0
      phase = wasAssembled ? 'idle' : 'assembling'
      startTime = performance.now()
      lastTime = startTime
      setAssembled(wasAssembled)
    }

    function scatter() {
      if (reducedMotion.matches) return
      setPhotoVisible(false)
      photoFrames = 0
      for (const p of particles) {
        p.x = Math.random() * width
        p.y = Math.random() * height
        p.vx = 0
        p.vy = 0
        p.delay = Math.random() * 0.9
        p.settled = false
      }
      settledCount = 0
      phase = 'assembling'
      startTime = performance.now()
      setAssembled(false)
      if (!frame) frame = requestAnimationFrame(render)
    }

    function burst(x, y, radius, force) {
      setPhotoVisible(false)
      photoFrames = 0
      for (const p of particles) {
        const dx = p.x - x
        const dy = p.y - y
        const d2 = dx * dx + dy * dy
        if (d2 > radius * radius || d2 < 0.01) continue
        const d = Math.sqrt(d2)
        const f = (1 - d / radius) * force
        p.vx += (dx / d) * f
        p.vy += (dy / d) * f - f * 0.15
        p.settled = false
      }
      if (phase === 'idle') settledCount = particles.filter(p => p.settled).length
    }

    function render(now) {
      frame = 0
      if (cancelled || !particles.length) return
      const dt = Math.min(2.2, Math.max(0.5, (now - (lastTime || now)) / 16.67))
      lastTime = now
      const t = (now - startTime) / 1000

      // Onda automática no celular, sem hover.
      if (!finePointer.matches && !reducedMotion.matches && !wave && now > nextWave) {
        wave = { y: -80, id: now }
        nextWave = now + 11000
      }
      if (wave) {
        wave.y += 3.2 * dt * 2
        for (const p of particles) {
          if (Math.abs(p.ty - wave.y) < 46) {
            p.vx += Math.cos(p.phase) * 2.4 * dt * 0.4
            p.vy += (Math.sin(p.phase) * 1.4 - 1.6) * dt * 0.4
            p.settled = false
          }
        }
        if (wave.y > height + 80) wave = null
      }

      ctx.clearRect(0, 0, width, height)
      const hot = []
      let displaced = phase === 'assembling'
      for (const p of particles) {
        if (phase === 'assembling') {
          if (t > p.delay) {
            p.vx += (p.tx - p.x) * 0.055 * dt
            p.vy += (p.ty - p.y) * 0.055 * dt
            p.vx *= 0.88
            p.vy *= 0.88
            p.x += p.vx * dt
            p.y += p.vy * dt
            const nearTarget =
              Math.abs(p.x - p.tx) + Math.abs(p.y - p.ty) < 0.8
            const slow = Math.abs(p.vx) + Math.abs(p.vy) < 0.6
            if (!p.settled && nearTarget && slow) {
              p.x = p.tx
              p.y = p.ty
              p.vx = 0
              p.vy = 0
              p.settled = true
              settledCount += 1
            }
          } else {
            p.x += Math.sin(now * 0.0006 + p.phase) * 0.25 * dt
            p.y += Math.cos(now * 0.0005 + p.phase) * 0.2 * dt
          }
        } else {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < RADIUS * RADIUS && d2 > 0.01) {
            const d = Math.sqrt(d2)
            const f = (1 - d / RADIUS) * 2.4 * dt
            p.vx += (dx / d) * f
            p.vy += (dy / d) * f
          }
          p.vx += (p.tx - p.x) * 0.02 * dt
          p.vy += (p.ty - p.y) * 0.02 * dt
          p.vx *= 0.9
          p.vy *= 0.9
          p.x += p.vx * dt
          p.y += p.vy * dt
          if (!p.settled && Math.abs(p.x - p.tx) + Math.abs(p.y - p.ty) < 1.2) {
            p.settled = true
          }
          if (Math.abs(p.x - p.tx) + Math.abs(p.y - p.ty) > 2) {
            p.settled = false
          }
        }

        if (
          phase !== 'assembling' &&
          (Math.abs(p.x - p.tx) + Math.abs(p.y - p.ty) > 1.5 ||
            Math.abs(p.vx) + Math.abs(p.vy) > 0.25)
        ) {
          displaced = true
        }

        const floatX = Math.sin(now * 0.0011 + p.phase) * 0.45
        const floatY = Math.cos(now * 0.0009 + p.phase) * 0.45
        const alpha = phase === 'assembling' ? Math.min(1, Math.max(0.12, (t - p.delay) / 0.45)) : 1
        ctx.globalAlpha = alpha
        ctx.fillStyle = p.color
        ctx.fillRect(p.x + floatX, p.y + floatY, p.size, p.size)
        if (p.vx * p.vx + p.vy * p.vy > 7) hot.push(p)
      }
      if (hot.length) {
        ctx.globalCompositeOperation = 'lighter'
        ctx.globalAlpha = 0.55
        ctx.fillStyle = '#66d8ff'
        for (const p of hot) ctx.fillRect(p.x - 0.5, p.y - 0.5, p.size + 1, p.size + 1)
        ctx.globalCompositeOperation = 'source-over'
      }
      ctx.globalAlpha = 1

      if (phase === 'assembling' && settledCount >= particles.length) {
        phase = 'idle'
        setAssembled(true)
      }
      if (phase === 'idle' && !wave && pointer.x === -9999 && !displaced) {
        photoFrames += 1
        if (photoFrames >= 12) setPhotoVisible(true)
      } else {
        photoFrames = 0
        setPhotoVisible(false)
      }
      const moving =
        phase === 'assembling' ||
        wave ||
        particles.some((p) => Math.abs(p.vx) + Math.abs(p.vy) > 0.08)
      const waitingPhoto =
        phase === 'idle' && !photoOn && pointer.x === -9999
      if (visible && (moving || !finePointer.matches || waitingPhoto)) {
        frame = requestAnimationFrame(render)
      }
    }

    function init() {
      if (cancelled || !photo.naturalWidth) return
      if (reducedMotion.matches) {
        resize(false)
        ctx.clearRect(0, 0, width, height)
        ctx.drawImage(source, 0, 0, width, height)
        setReady(true)
        setAssembled(true)
        setPhotoVisible(true)
        return
      }
      resize(false)
      setReady(true)
      frame = requestAnimationFrame(render)
    }

    function pointerPos(event) {
      const rect = figure.getBoundingClientRect()
      return { x: event.clientX - rect.left, y: event.clientY - rect.top }
    }
    function onMove(event) {
      if (reducedMotion.matches) return
      pointer = { ...pointerPos(event), down: pointer.down }
      if (!frame) frame = requestAnimationFrame(render)
    }
    function onDown(event) {
      if (reducedMotion.matches) return
      const pos = pointerPos(event)
      pointer = { ...pos, down: true }
      burst(pos.x, pos.y, 180, 11)
      if (!frame) frame = requestAnimationFrame(render)
    }
    function onLeave() {
      pointer = { x: -9999, y: -9999, down: false }
      if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(render)
    }
    function onResize() {
      resize(true)
      if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(render)
    }

    figure.addEventListener('pointermove', onMove)
    figure.addEventListener('pointerdown', onDown)
    figure.addEventListener('pointerleave', onLeave)
    window.addEventListener('resize', onResize, { passive: true })
    photo.addEventListener('load', init)
    if (photo.complete && photo.naturalWidth) init()

    const resizeObserver = new ResizeObserver(() => onResize())
    resizeObserver.observe(figure)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame && !reducedMotion.matches && particles.length) {
        frame = requestAnimationFrame(render)
      }
    })
    visibilityObserver.observe(figure)

    const onReplay = () => scatter()
    figure.addEventListener('ro:replay-portrait', onReplay)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      figure.removeEventListener('pointermove', onMove)
      figure.removeEventListener('pointerdown', onDown)
      figure.removeEventListener('pointerleave', onLeave)
      figure.removeEventListener('ro:replay-portrait', onReplay)
      window.removeEventListener('resize', onResize)
      photo.removeEventListener('load', init)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
    }
  }, [])

  return (
    <figure
      ref={figureRef}
      className={`portrait-disintegration${ready ? ' is-ready' : ''}`}
      role="img"
      aria-label="Retrato de Renato Costa, da RO Digital Labs, formado por partículas"
    >
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} className={`circuit circuit-${n}`} aria-hidden="true" />
      ))}
      <img
        ref={imageRef}
        src={renatoHero}
        alt="Renato Costa - RO Digital Labs"
        className="portrait-disintegration__image"
      />
      <canvas ref={canvasRef} className="portrait-disintegration__canvas" aria-hidden="true" />
      <button
        type="button"
        className="portrait-replay"
        onClick={() => figureRef.current?.dispatchEvent(new CustomEvent('ro:replay-portrait'))}
        aria-label="Ver a fotografia se desintegrar e se reconstruir novamente"
      >
        ↻ {assembled ? 'Ver o efeito novamente' : 'Montando o retrato…'}
      </button>
    </figure>
  )
}
