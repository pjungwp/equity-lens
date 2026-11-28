import qrcode from 'qrcode-generator'
import { useMemo } from 'react'

/** Builds the QR matrix in the browser. No external QR service is contacted. */
export function qrMatrix(text: string): boolean[][] {
  const qr = qrcode(0, 'M')
  qr.addData(text)
  qr.make()
  const n = qr.getModuleCount()
  return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => qr.isDark(r, c)))
}

const QUIET = 4

export function qrPath(m: boolean[][]) {
  let d = ''
  m.forEach((row, r) => row.forEach((dark, c) => dark && (d += `M${c + QUIET} ${r + QUIET}h1v1h-1z`)))
  return d
}

export function QrCode({ value, className = '', label }: { value: string; className?: string; label: string }) {
  const m = useMemo(() => qrMatrix(value), [value])
  const size = m.length + QUIET * 2
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} role="img" aria-label={label} shapeRendering="crispEdges">
      {/* Always dark on white so phone cameras can read it in either theme. */}
      <rect width={size} height={size} fill="#ffffff" />
      <path d={qrPath(m)} fill="#163D37" />
    </svg>
  )
}

/** Renders the QR code to a PNG for download. */
export function qrPngDataUrl(value: string, scale = 12): string {
  const m = qrMatrix(value)
  const size = (m.length + QUIET * 2) * scale
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, size, size)
  ctx.fillStyle = '#163D37'
  m.forEach((row, r) => row.forEach((dark, c) => dark && ctx.fillRect((c + QUIET) * scale, (r + QUIET) * scale, scale, scale)))
  return canvas.toDataURL('image/png')
}
