// All scene coordinates use the original panorama grid, independent of texture resolution.
const places = [
  {
    id: 'market', name: 'Pike Place Market', map: [465, 800], bearing: 0, view: [903, 419],
    links: [[2, 589, 421], [4, 790, 339], [1, 903, 547], [3, 1305, 372]],
    beacons: [[788, 219], [42, 214], [1728, 159], [1401, 137], [1138, 160], [447, 277]],
    traffic: [[198, 18, 112, 280, 980], [331, -31, 325, 226, 726], [298, 26, 54, 815, 1075]],
    fog: [[649, 408, 190], [330, 390, 220], [912, 363, 128], [480, 500, 126]]
  },
  {
    id: 'alley', name: 'Post Alley', map: [583, 923], bearing: 325, view: [908, 426],
    links: [[0, 552, 450], [4, 760, 171], [3, 874, 413], [2, 1528, 535]],
    beacons: [[757, 102], [835, 184], [895, 209]],
    traffic: [[167, 29, 90, 690, 1050]],
    fog: [[1035, 307, 93], [1330, 470, 64], [967, 539, 64], [486, 573, 58], [865, 414, 80]]
  },
  {
    id: 'pier', name: 'Pier 57', map: [359, 1052], bearing: 55, view: [850, 412],
    links: [[4, 193, 236], [0, 490, 398], [1, 333, 421], [3, 819, 306]],
    beacons: [[394, 160], [198, 155], [648, 124], [1397, 356], [1658, 241], [1574, 307]],
    traffic: [[205, -24, 744, 702, 1536], [263, 35, 300, 913, 1635]],
    fog: [[903, 376, 240], [289, 332, 150], [1005, 453, 210], [1387, 439, 122]]
  },
  {
    id: 'station', name: 'Westlake Station', map: [754, 702], bearing: 220, view: [1012, 443],
    links: [[0, 561, 339], [4, 117, 322], [1, 960, 394], [2, 1588, 392]],
    beacons: [[114, 255], [514, 216], [1731, 290], [1178, 141]],
    traffic: [[370, 29, 88, 50, 531]],
    fog: [[424, 455, 190], [189, 422, 200], [982, 446, 94]]
  },
  {
    id: 'needle', name: 'Space Needle', map: [338, 238], bearing: 155, view: [929, 447],
    links: [[0, 1092, 482], [3, 661, 345], [2, 1308, 461], [1, 958, 537]],
    beacons: [[660, 244], [644, 496], [924, 358], [544, 301], [840, 339], [772, 310], [573, 309]],
    traffic: [[197, -27, 478, 252, 1528], [355, 21, 6, 164, 488], [283, 26, 173, 763, 1511]],
    fog: [[665, 501, 180], [943, 416, 220], [1171, 376, 180], [838, 664, 140]]
  }
]
const TAU = Math.PI * 2
const period = 1774
const panoramaHeight = 887
const pixelBudget = 3840 * 2160
const panoramaURL = id => window.embeddedPanoramas?.[id] || 'assets/' + id + '.png'
const aiTrial = window.embeddedPanoramas
  ? !!window.embeddedPanoramas.ai
  : new URLSearchParams(location.search).get('ai') === '1'
const mod = (n, d) => ((n % d) + d) % d
const clamp = (n, min, max) => Math.min(max, Math.max(min, n))
const distance = (x, center) => mod(x - center + period / 2, period) - period / 2

function surface(w, h) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return canvas.getContext('2d')
}

function glow(rgb) {
  const ctx = surface(128, 128)
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (const [stop, opacity] of [[0, 1], [.08, .7], [.27, .27], [.55, .09], [1, 0]]) {
    gradient.addColorStop(stop, 'rgba(' + rgb + ',' + opacity + ')')
  }
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 128, 128)
  return ctx.canvas
}

const red = glow('255,28,13')
const blue = glow('102,207,255')
const mist = glow('175,216,238')
const rainStreak = surface(6, 64)
const rainLight = rainStreak.createLinearGradient(0, 0, 0, 64)
rainLight.addColorStop(0, '#caeaff00')
rainLight.addColorStop(.83, '#caeaffcf')
rainLight.addColorStop(1, '#caeaff00')
rainStreak.fillStyle = rainLight
rainStreak.transform(1, 0, -.065, 1, 4, 0)
rainStreak.fillRect(0, 0, 1.4, 64)

// Small commuter craft have a canopy, two running lights and a swept exhaust trail.
function skyCab(c, x, y, direction, phase) {
  c.save()
  c.translate(x, y)
  c.scale(direction * .65, .65)
  c.fillStyle = '#060f18'
  c.beginPath()
  c.moveTo(-17, -1)
  c.lineTo(-10, -2)
  c.lineTo(-6, -5)
  c.lineTo(3, -4)
  c.lineTo(9, -2)
  c.lineTo(16, 0)
  c.lineTo(9, 3)
  c.lineTo(-12, 3)
  c.fill()
  c.fillStyle = '#557888'
  c.fillRect(-5, -3.6, 9, 1)
  c.globalCompositeOperation = 'lighter'
  c.drawImage(blue, 3, -5, 29, 10)
  c.drawImage(red, -31, -8, 31, 16)
  c.fillStyle = '#d5faff'
  c.fillRect(12, -.4, 4, 1.3)
  c.fillStyle = '#ff493e'
  c.fillRect(-16, -.5, 5, 1.6)
  c.globalAlpha *= .28
  c.drawImage(blue, -59, 1, 97, 7)
  c.drawImage(red, -83, -1.8, 110, 4)
  if (phase % 1.3 < .08) c.drawImage(red, -19, -21, 34, 34)
  c.restore()
}

class Panorama {
  constructor(canvas) {
    this.canvas = canvas
    this.c = canvas.getContext('2d', {alpha: false})
    this.rain = Array.from({length: 1900}, () => ({
      x: Math.random(), y: Math.random(), z: .18 + Math.random() ** 3
    }))
    this.images = places.map(() => new Image())
    this.useAI = aiTrial
  }

  async load(index) {
    const img = this.images[index]
    if (!img.src) img.src = panoramaURL(places[index].id)
    await img.decode()
    return img
  }

  // Each decoded 4x panorama is about 96 MiB. Keep only the active one.
  clearUpscale() {
    this.upscale = null
    this.pending?.removeAttribute('src')
    this.pending = null
  }

  async loadUpscale(index) {
    const id = places[index].id
    this.clearUpscale()
    const img = this.pending = new Image()
    img.src = window.embeddedPanoramas?.ai[id] || 'assets/ai/' + id + '.webp'
    try {
      await img.decode()
      if (this.pending !== img) return
      this.upscale = img
      return true
    } catch {
      if (this.pending === img) return false
    } finally {
      if (this.pending === img) this.pending = null
    }
  }

  // Apply an unsharp mask at 2x resolution, before the camera samples the view.
  // Reuse one surface across stops, keeping rain and lighting out of the filter.
  texture(index) {
    if (this.useAI && this.upscale) return this.upscale
    const img = this.images[index]
    if (!('filter' in this.c)) return img
    if (!this.detail) {
      this.detail = surface(period * 2, panoramaHeight * 2)
      if (!this.detail) return img
      this.detail.canvas.oncontextrestored = () => { this.detailIndex = null }
    }
    if (this.detail.isContextLost?.()) return img
    if (this.detailIndex !== index) {
      const {width, height} = this.detail.canvas
      this.detail.imageSmoothingQuality = 'high'
      this.detail.filter = 'url(#panorama-detail)'
      this.detail.drawImage(img, 0, 0, width, height)
      this.detailIndex = index
    }
    return this.detail.canvas
  }

  resize(width, height) {
    this.dpr = Math.min(devicePixelRatio, Math.sqrt(pixelBudget / (width * height)))
    this.width = width
    this.height = height
    this.canvas.width = Math.round(width * this.dpr)
    this.canvas.height = Math.round(height * this.dpr)
    this.scale = Math.max(width / 1050, height / (width/height < .85 ? 779 : 673))
    this.minZoom = Math.max(.8, height / (this.scale * (panoramaHeight - 1)))
  }

  draw(index, x, y, scale, time, motion) {
    const place = places[index]
    const c = this.c
    const d = scale * this.dpr
    const img = this.texture(index)
    c.setTransform(d, 0, 0, d, this.canvas.width / 2 - x * d, this.canvas.height / 2 - y * d)
    // Draw only visible copies. A shared service column joins the edges behind the viewer.
    for (let offset = -period; offset <= period; offset += period) {
      if (Math.abs(offset + period / 2 - x) > period / 2 + this.width / scale / 2 + 25) continue
      c.save()
      c.translate(offset, 0)
      if (img === this.upscale && d < 2) c.imageSmoothingQuality = 'medium'
      c.drawImage(img, 0, 0, period, panoramaHeight)
      if (motion) this.lights(place, time)
      c.restore()
    }
    if (Math.abs(distance(0, x)) < this.width / scale / 2 + 25) {
      this.column(x < period / 2 ? 0 : period, index)
    }
    if (motion) this.shower(time, x, y, scale, place.id === 'station')
  }

  column(edge, index) {
    const c = this.c
    c.save()
    c.translate(edge, 0)
    const steel = c.createLinearGradient(-22, 0, 22, 0)
    for (const [x, color] of [[0,'#171d21'],[.04,'#577078'],[.09,'#0b0d0d'],[.15,'#243537'],[.27,'#111c21'],[.75,'#070b0f'],[.82,'#2d363a'],[.9,'#0b1217'],[1,'#050809']])
      steel.addColorStop(x, color)
    c.fillStyle = steel
    c.fillRect(-22, 0, 44, panoramaHeight)
    for (const y of [140, 372, 509, 730]) {
      c.fillStyle = '#596268'
      c.fillRect(-23, y, 46, 2)
      c.fillStyle = '#090b0d'
      c.fillRect(-23, y + 2, 46, 5)
    }
    c.fillStyle = '#ff6951'
    c.fillRect(-13, 391, 26, 3)
    c.drawImage(red, -32, 375, 64, 34)
    c.font = 'bold 18px Plex, monospace'
    c.textAlign = 'center'
    c.fillStyle = '#dae7e7'
    c.fillText('0' + (index + 1), 0, 421)
    c.restore()
  }

  lights(place, t) {
    const c = this.c
    c.save()
    c.globalCompositeOperation = 'lighter'
    for (const [i, [x,y]] of place.beacons.entries()) {
      c.globalAlpha = .86 * Math.max(0, Math.cos(t * 3.1 + i * 7)) ** 8
      c.drawImage(red, x - 18, y - 15, 36, 30)
      c.drawImage(red, x - 33, y - 3, 66, 6)
    }
    for (const [x,y,w] of place.fog) {
      for (let j = 0; j < 8; j++) {
        const life = (t * .12 + j * .127 + x) % 1
        c.globalAlpha = .105 * Math.sin(life * Math.PI)
        const size = w * (.3 + life)
        const dx = Math.sin(t * .31 + j * 45) * w * .35
        const dy = w * (.17 - life * .41)
        c.drawImage(mist, x + dx - size / 2, y + dy - size * .31, size, size * .62)
      }
    }
    if (place.id === 'market' || place.id === 'alley') {
      const [x, y] = place.id === 'market' ? [1105, 418] : [1332, 206]
      c.globalAlpha = .18 + .07 * Math.sin(4 * t) + (t % 8 < .11 ? .22 : 0)
      c.drawImage(red, x - 205, y - 149, 410, 298)
    }
    if (place.id === 'pier') {
      for (let i = 0; i < 42; i++) {
        const theta = TAU * i / 42 + t * .09
        const x = 521 + 117 * Math.cos(theta)
        const y = 316 + 128 * Math.sin(theta + .16)
        c.globalAlpha = .6 * (.6 + .4 * Math.sin(t + i * .4))
        c.drawImage(red, x - 12, y - 12, 24, 24)
      }
      for (let i = 0; i < 180; i++) {
        const x = 444 + (i * 73.3) % 854
        const y = 473 + (i * 87.1) % 87
        c.globalAlpha = .4 * Math.max(0, Math.sin(t * 3 + i * 387)) ** 5
        c.drawImage(x < 703 ? red : blue, x + Math.sin(t + i) * 9, y, 26, 2)
      }
    }
    c.restore()
    for (const [y, speed, shift, from, to] of place.traffic) {
      const progress = mod(t * speed + shift, to - from) / (to - from)
      c.globalAlpha = Math.min(.92, progress * 10, (1 - progress) * 10)
      skyCab(c, from + progress * (to - from), y + 12 * Math.sin(progress * 4), Math.sign(speed), t)
    }
    c.globalAlpha = 1
  }

  shower(t, x, y, scale, station) {
    const c = this.c
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    const w = this.width + 30, h = this.height + 65
    const count = Math.min(this.rain.length, w * h / (station ? 4500 : 940))
    for (let i = 0; i < count; i++) {
      const drop = this.rain[i]
      const z = drop.z
      const fall = t * (370 + z * 660)
      const left = mod(w * drop.x - .065 * fall - distance(x, 887) * scale * .9, w)
      const top = mod(h * drop.y + fall - y * scale, h) - 60
      c.globalAlpha = .09 + z * .19
      c.drawImage(rainStreak.canvas, left - 9, top, 2 + z * 3.8, 6 + z * 30)
    }
    c.globalAlpha = 1
  }
}
