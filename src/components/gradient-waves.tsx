"use client"

import { useEffect, useRef } from "react"

// Lightweight animated gradient waves on canvas with glassy overlay.
// GPU-friendly and mobile-ready.
export default function GradientWaves({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    let raf = 0
    let t = 0

    const dpr = Math.min(2, window.devicePixelRatio || 1)

    const resize = () => {
      const { clientWidth, clientHeight } = canvas
      canvas.width = Math.floor(clientWidth * dpr)
      canvas.height = Math.floor(clientHeight * dpr)
      ctx.scale(dpr, dpr)
    }
    const draw = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.clearRect(0, 0, w, h)

      // background subtle gradient
      const g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, "rgba(10,10,15,0.6)")
      g.addColorStop(1, "rgba(10,10,15,0.6)")
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)

      // two waves
      const waves = [
        { amp: 16, freq: 0.015, speed: 0.0025, color: "rgba(131,83,226,0.35)" },
        { amp: 22, freq: 0.01, speed: 0.0018, color: "rgba(39,97,0,0.30)" },
      ]

      waves.forEach((wave, idx) => {
        ctx.beginPath()
        for (let x = 0; x <= w; x += 2) {
          const y =
            h * 0.55 +
            Math.sin(x * wave.freq + t * (1 + idx) * 2) * wave.amp +
            Math.cos(x * wave.freq * 0.6 + t * (1.2 + idx) * 2) * (wave.amp * 0.6)
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.lineTo(w, h)
        ctx.lineTo(0, h)
        ctx.closePath()
        ctx.fillStyle = wave.color
        ctx.fill()
      })

      t += 0.6
      raf = requestAnimationFrame(draw)
    }

    const onResize = () => {
      // reset transform to avoid infinite scaling on DPR change
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      resize()
    }

    resize()
    draw()
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("resize", onResize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className={`absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="h-full w-full" />
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/20 backdrop-blur-[2px]" />
    </div>
  )
}
