/**
 * A velvet stage curtain drawn as cloth, not as a picture of cloth.
 *
 * Each half is a run of pleats. For every sliver of fabric we know its depth
 * (a sum of sines, so the folds are uneven), take the slope of that depth, turn
 * it into a surface normal and light it from the middle of the stage. Folds that
 * face the light go bright, folds that turn away go dark, grazing edges pick up
 * the soft sheen velvet has. Gathering the curtain squeezes the same fabric into
 * less width, so the slopes steepen and the pleats deepen exactly as real ones do.
 */
export type CurtainState = {
  /** 0 closed, 1 fully drawn back, per side */
  gl: number
  gr: number
  /** 0 in place, 1 slid off the sides */
  exit: number
  /** 0 pelmet in place, 1 lifted out of view */
  lift: number
  /** shake travelling through the cloth, 0..1 */
  ripple: number
}

type RGB = [number, number, number]
const RAMP: [number, RGB][] = [
  [0.0, [14, 3, 9]],
  [0.28, [58, 9, 22]],
  [0.55, [104, 17, 36]],
  [0.8, [148, 28, 50]],
  [1.0, [186, 52, 74]],
]
const ramp = (t: number): RGB => {
  const x = Math.min(Math.max(t, 0), 1)
  for (let i = 1; i < RAMP.length; i++) {
    if (x <= RAMP[i][0]) {
      const [a, ca] = RAMP[i - 1]
      const [b, cb] = RAMP[i]
      const k = (x - a) / (b - a)
      return [ca[0] + (cb[0] - ca[0]) * k, ca[1] + (cb[1] - ca[1]) * k, ca[2] + (cb[2] - ca[2]) * k]
    }
  }
  return RAMP[RAMP.length - 1][1]
}

const smooth = (x: number) => x * x * (3 - 2 * x)

export function createCurtain(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d', { alpha: true })!
  let W = 0
  let H = 0
  let dpr = 1

  // fixed per-sliver fibre noise, so the pile has a grain that does not shimmer
  const SLIVERS = 420
  const jitter = Float32Array.from({ length: SLIVERS + 2 }, (_, i) => {
    const s = Math.sin(i * 12.9898) * 43758.5453
    return (s - Math.floor(s)) * 2 - 1
  })

  // a small tile of grain, laid over the cloth
  const grain = document.createElement('canvas')
  grain.width = grain.height = 160
  {
    const g = grain.getContext('2d')!
    const im = g.createImageData(160, 160)
    for (let i = 0; i < im.data.length; i += 4) {
      const v = 110 + Math.random() * 90
      im.data[i] = im.data[i + 1] = im.data[i + 2] = v
      im.data[i + 3] = 255
    }
    g.putImageData(im, 0, 0)
  }
  let grainPattern: CanvasPattern | null = null

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    W = window.innerWidth
    H = window.innerHeight
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    canvas.style.width = `${W}px`
    canvas.style.height = `${H}px`
    grainPattern = ctx.createPattern(grain, 'repeat')
  }

  /** depth of the cloth at material position m (0 outer edge .. 1 leading edge), -1..1 */
  const fold = (m: number, pleats: number, t: number, ripple: number) => {
    const th = Math.PI * 2 * pleats * m
    const travel = ripple * 0.9 * Math.sin(t * 2.6 - m * 6.5)
    const a = 1 + 0.22 * Math.sin(m * 7.3 + 1.1)
    return a * (Math.sin(th + travel) + 0.24 * Math.sin(2 * th + 1.3 + travel * 1.4)) * 0.82
  }

  function drawHalf(side: -1 | 1, g: number, exit: number, lift: number, t: number, ripple: number) {
    const half = W / 2 + 5
    const stackW = Math.max(66, W * 0.085)
    const wc = half + (stackW - half) * smooth(g)
    const pleats = Math.min(Math.max(Math.round(half / 105), 5), 9)
    const scale = Math.min(Math.max(W / 1440, 0.62), 1.25)
    const amp = (20 + 30 * smooth(g)) * scale
    const top = Math.max(84, H * 0.13) * 0.55
    const pelH = Math.max(84, H * 0.13)
    const lx = side * -0.5 // light comes from the middle of the stage
    const shift = side * exit * (stackW + 60) // on exit each half slides out past its own edge

    const n = SLIVERS
    const xt: number[] = new Array(n + 1)
    const z: number[] = new Array(n + 1)
    const hem: number[] = new Array(n + 1)
    for (let i = 0; i <= n; i++) {
      const m = i / n
      const f = fold(m, pleats, t, ripple)
      z[i] = f * amp
      xt[i] = (side === -1 ? m * wc : W - m * wc) + shift
      hem[i] = H - 14 - 9 * f * (0.55 + 0.45 * smooth(g)) + ripple * 4 * Math.sin(t * 2.4 - m * 5)
    }

    // outline of the whole half, used to clip the shading passes
    const topY = top - lift * (pelH + 40)
    const path = new Path2D()
    path.moveTo(xt[0], topY)
    for (let i = 0; i <= n; i++) path.lineTo(xt[i], topY)
    for (let i = n; i >= 0; i--) path.lineTo(xt[i], hem[i])
    path.closePath()

    // ambient shadow thrown on to the stage by the leading edge
    const edge = xt[n]
    const sh = ctx.createLinearGradient(edge, 0, edge - side * 70, 0)
    sh.addColorStop(0, 'rgba(8,10,24,0.2)')
    sh.addColorStop(1, 'rgba(8,10,24,0)')
    ctx.fillStyle = sh
    ctx.fillRect(Math.min(edge, edge - side * 70), topY, 70, H)

    ctx.save()
    ctx.clip(path)

    for (let i = 0; i < n; i++) {
      const dz = z[i + 1] - z[i]
      const dx = Math.abs(xt[i + 1] - xt[i]) || 0.0001
      const slope = (dz / dx) * (side === -1 ? 1 : -1) // + when the cloth turns toward the right
      const len = Math.sqrt(1 + slope * slope)
      const nz = 1 / len
      const nx = -slope / len
      const Lx = lx
      const Lz = Math.sqrt(1 - Lx * Lx)
      const diffuse = Math.max(nx * Lx + nz * Lz, 0)
      const f = z[i] / (amp || 1)
      const valley = 0.8 + 0.2 * ((f + 1) / 2)
      const xs = (xt[i] + xt[i + 1]) / 2
      const stage = 0.66 + 0.34 * Math.pow(Math.max(1 - Math.abs(xs - W / 2) / (W / 2), 0), 1.1)
      const tone = (0.1 + diffuse * 0.92) * valley * stage * (1 + jitter[i] * 0.045)
      const rim = Math.pow(1 - nz, 1.5)
      const c = ramp(tone)
      const r = Math.min(c[0] + rim * 92, 255)
      const gg = Math.min(c[1] + rim * 30, 255)
      const b = Math.min(c[2] + rim * 46, 255)
      ctx.fillStyle = `rgb(${r | 0},${gg | 0},${b | 0})`
      const a = Math.min(xt[i], xt[i + 1]) - 0.6
      ctx.fillRect(a, topY, dx + 1.2, H)
    }

    // pile and fibre
    if (grainPattern) {
      ctx.globalCompositeOperation = 'soft-light'
      ctx.globalAlpha = 0.55
      ctx.fillStyle = grainPattern
      ctx.fillRect(0, 0, W, H)
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
    }

    // shade under the pelmet, warm light spill low down, dark at the hem
    const v = ctx.createLinearGradient(0, topY, 0, H)
    v.addColorStop(0, 'rgba(0,0,0,0.62)')
    v.addColorStop(0.17, 'rgba(0,0,0,0.12)')
    v.addColorStop(0.62, 'rgba(0,0,0,0)')
    v.addColorStop(0.9, 'rgba(0,0,0,0.22)')
    v.addColorStop(1, 'rgba(0,0,0,0.5)')
    ctx.fillStyle = v
    ctx.fillRect(0, topY, W, H)

    // the leading edge is hemmed: a darker turn of cloth
    const hemW = 9
    const hg = ctx.createLinearGradient(edge, 0, edge - side * hemW, 0)
    hg.addColorStop(0, 'rgba(0,0,0,0.5)')
    hg.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = hg
    ctx.fillRect(Math.min(edge, edge - side * hemW), topY, hemW, H)
    ctx.restore()

    // braid along the bottom hem
    ctx.save()
    ctx.lineWidth = 3
    ctx.strokeStyle = '#b48a3c'
    ctx.beginPath()
    for (let i = 0; i <= n; i += 2) {
      const y = hem[i] - 5
      if (i === 0) ctx.moveTo(xt[i], y)
      else ctx.lineTo(xt[i], y)
    }
    ctx.stroke()
    ctx.lineWidth = 1
    ctx.strokeStyle = 'rgba(243,220,160,0.75)'
    ctx.stroke()
    ctx.restore()
  }

  function drawPelmet(lift: number) {
    const pelH = Math.max(84, H * 0.13)
    const y = -lift * (pelH + 40)
    const pleats = Math.max(Math.round(W / 64), 8)
    const pw = W / pleats
    const scallop = Math.min(pelH * 0.2, 26)

    // soft shadow of the pelmet on everything below it
    const ss = ctx.createLinearGradient(0, y + pelH, 0, y + pelH + 70)
    ss.addColorStop(0, 'rgba(8,10,24,0.38)')
    ss.addColorStop(1, 'rgba(8,10,24,0)')
    ctx.fillStyle = ss
    ctx.fillRect(0, y + pelH, W, 70)

    const outline = new Path2D()
    outline.moveTo(0, y - 4)
    outline.lineTo(W, y - 4)
    outline.lineTo(W, y + pelH - scallop)
    for (let i = pleats - 1; i >= 0; i--) {
      const xa = (i + 1) * pw
      const xb = i * pw
      outline.quadraticCurveTo((xa + xb) / 2, y + pelH + scallop * 0.75, xb, y + pelH - scallop)
    }
    outline.closePath()

    ctx.save()
    ctx.clip(outline)
    for (let i = 0; i < pleats; i++) {
      // each box pleat: lit face, then a fold falling away into shade
      const x = i * pw
      const g = ctx.createLinearGradient(x, 0, x + pw, 0)
      g.addColorStop(0, 'rgb(28,5,13)')
      g.addColorStop(0.16, 'rgb(112,20,40)')
      g.addColorStop(0.5, 'rgb(150,30,52)')
      g.addColorStop(0.82, 'rgb(90,15,32)')
      g.addColorStop(1, 'rgb(22,4,10)')
      ctx.fillStyle = g
      ctx.fillRect(x - 0.5, y - 6, pw + 1, pelH + 40)
    }
    const v = ctx.createLinearGradient(0, y, 0, y + pelH + scallop)
    v.addColorStop(0, 'rgba(0,0,0,0.55)')
    v.addColorStop(0.3, 'rgba(0,0,0,0)')
    v.addColorStop(0.85, 'rgba(0,0,0,0.12)')
    v.addColorStop(1, 'rgba(0,0,0,0.38)')
    ctx.fillStyle = v
    ctx.fillRect(0, y - 6, W, pelH + 40)
    if (grainPattern) {
      ctx.globalCompositeOperation = 'soft-light'
      ctx.globalAlpha = 0.5
      ctx.fillStyle = grainPattern
      ctx.fillRect(0, 0, W, pelH + 40)
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
    }
    ctx.restore()

    // gold braid riding the scalloped edge
    const braid = new Path2D()
    braid.moveTo(W, y + pelH - scallop)
    for (let i = pleats - 1; i >= 0; i--) {
      const xa = (i + 1) * pw
      const xb = i * pw
      braid.quadraticCurveTo((xa + xb) / 2, y + pelH + scallop * 0.75, xb, y + pelH - scallop)
    }
    ctx.lineCap = 'round'
    ctx.lineWidth = 4
    ctx.strokeStyle = '#8f6a26'
    ctx.stroke(braid)
    ctx.lineWidth = 2
    ctx.strokeStyle = '#d8b062'
    ctx.stroke(braid)
    ctx.lineWidth = 0.8
    ctx.strokeStyle = '#fbe9b8'
    ctx.stroke(braid)

    // tassels at each pleat joint
    for (let i = 1; i < pleats; i++) {
      const x = i * pw
      const ty = y + pelH - scallop
      ctx.fillStyle = '#c9a047'
      ctx.beginPath()
      ctx.arc(x, ty + 1, 4.2, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#fbe9b8'
      ctx.beginPath()
      ctx.arc(x - 1.2, ty, 1.4, 0, Math.PI * 2)
      ctx.fill()
      const fr = ctx.createLinearGradient(x - 4, 0, x + 4, 0)
      fr.addColorStop(0, '#8f6a26')
      fr.addColorStop(0.5, '#e6c677')
      fr.addColorStop(1, '#8f6a26')
      ctx.fillStyle = fr
      ctx.beginPath()
      ctx.moveTo(x - 4.2, ty + 4)
      ctx.lineTo(x + 4.2, ty + 4)
      ctx.lineTo(x + 3, ty + 15)
      ctx.lineTo(x - 3, ty + 15)
      ctx.closePath()
      ctx.fill()
    }

    // top batten catching the light
    ctx.fillStyle = 'rgba(255,255,255,0.08)'
    ctx.fillRect(0, y - 4, W, 2)
  }

  function draw(s: CurtainState, t: number) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, W, H)
    // right half first so the left half overlaps it at the seam
    drawHalf(1, s.gr, s.exit, s.lift, t, s.ripple)
    drawHalf(-1, s.gl, s.exit, s.lift, t, s.ripple)
    drawPelmet(s.lift)
  }

  resize()
  return { draw, resize }
}
