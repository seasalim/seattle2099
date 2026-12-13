const $ = selector => document.querySelector(selector)
const world = $('#world')
const scene = new Panorama(world)
const audio = new NightScore()
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const touchInput = matchMedia('(pointer: coarse), (hover: none)')
const hasAudio = typeof AudioContext !== 'undefined'
const points = new Map()
const keys = new Set()
const pins = []
const compass = $('#compass div')
const radar = $('#radar canvas')
const atlas = $('#atlas')
const help = $('#instructions')
const pad = n => String(n).padStart(2, '0')
const camera = {x: 0, y: 0, zoom: 1, target: 1, vx: 0, vy: 0}
let here = 0, ready = false, moving = false, previous = 0
let lastHeading, dirty = true, frameTime = 0, pinch = 0
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

// A hands-free camera path for each stop. Any manual navigation takes over immediately.
const paths = [
  [666,407, 1080,413],
  [1170,447, 762,389],
  [491,389, 1110,465],
  [378,378, 1307,420],
  [673,453, 1170,381]
]
let tour = null
function endTour() {
  tour = null
  $('main').classList.remove('touring')
}
function playTour() {
  if (tour) return endTour()
  if (!ready || moving) return
  atlas.close()
  showUI(true)
  if (!audio.playing) sound()
  tour = {elapsed: 0, count: 0}
  $('main').classList.add('touring')
  resetView()
}
function glide(dt) {
  tour.elapsed += dt
  const progress = Math.min(1, tour.elapsed / (16 * audio.beat))
  if (!reduced.matches) {
    const k = (1 - Math.cos(Math.PI * progress)) / 2
    const [ax,ay,bx,by] = paths[here]
    camera.x = ax + (bx - ax) * k
    camera.y = ay + (by - ay) * k
    camera.zoom = camera.target = 1.16 - .16 * Math.sin(Math.PI * progress)
    dirty = true
  }
  if (progress === 1) {
    tour.elapsed = 0
    if (++tour.count === places.length) endTour()
    else travel(here + 1, true)
  }
}
$('#playTour').onclick = playTour
$('#stopTour').onclick = endTour

function size() {
  scene.resize(world.clientWidth, world.clientHeight)
  camera.zoom = Math.max(camera.zoom, scene.minZoom)
  camera.target = Math.max(camera.target, scene.minZoom)
  lastHeading = null
  dirty = true
}

function showMixer(open) {
  $('#mixer').hidden = !open
  $('#mix').setAttribute('aria-expanded', open)
}

function showUI(visible) {
  $('main').classList.toggle('hidden', !visible)
  $('#restore').hidden = visible
  showMixer(false)
}

// A landscape tablet can be as wide as a desktop. Keep its gesture hints on rotation.
const shortcuts = [...document.querySelectorAll('button[title]')].map(button => [button, button.title])
function updateHints() {
  const touch = touchInput.matches
  document.documentElement.classList.toggle('touch', touch)
  $('#touchHelp').hidden = !touch
  $('#keyboardHelp').hidden = touch
  $('#zoomIcon').setAttribute('href', touch ? '#pinch' : '#mouse')
  $('#zoomHint').textContent = touch ? 'Pinch to zoom' : 'Scroll to zoom'
  for (const [button, title] of shortcuts) button.title = touch ? title.split(' (')[0] : title
}
touchInput.addEventListener('change', updateHints)
updateHints()

function resetView() {
  const [x,y] = places[here].view
  Object.assign(camera, {x, y, zoom: 1, target: 1, vx: 0, vy: 0})
  if (scene.width / scene.height < .85) {
    camera.x = [806, 910, 545, 1008, 746][here]
  }
  dirty = true
}

function wireMap() {
  places.forEach((place, i) => {
    const number = pad(i+1)
    const row = document.createElement('button')
    row.innerHTML = '<span class="thumb"></span><small>' + number + '</small>' + place.name
    row.querySelector('.thumb').style.backgroundImage = 'url(' + panoramaURL(place.id) + ')'
    row.onclick = () => travel(i)
    $('#list').append(row)
    const dot = document.createElement('button')
    dot.className = 'circle'
    dot.textContent = number
    dot.title = place.name
    dot.setAttribute('aria-label',place.name)
    dot.style.left = place.map[0] / 11 + '%'
    dot.style.top = place.map[1] / 14 + '%'
    dot.onclick = row.onclick
    $('#chart').append(dot)
  })
  fillChart($('#chart canvas'))
}

function locationUI() {
  const place = places[here]
  $('#number').textContent = 'Location ' + pad(here+1)
  $('h1').textContent = place.name
  $('#destinations').replaceChildren()
  pins.length = 0
  for (const [dest,x,y] of place.links) {
    const pin = document.createElement('button')
    pin.className = 'pin'
    pin.setAttribute('aria-label', 'Travel to ' + places[dest].name)
    pin.innerHTML = '<i></i><span>' + places[dest].name + '</span>'
    pin.onclick = () => travel(dest)
    $('#destinations').append(pin)
    pins.push({pin, x, y})
  }
  for (const region of ['#list', '#chart']) {
    document.querySelectorAll(region + ' button').forEach((button,i) =>
      button.setAttribute('aria-current', i === here))
  }
  lastHeading = null
}

const quality = $('#quality')
const saveData = $('#saveData')
const onlineTour = saveData && location.protocol !== 'file:'
if (onlineTour) {
  const key = 'seattle2099.saveData'
  try {
    saveData.checked = localStorage.getItem(key) === '1'
  } catch {
    // Blocked storage leaves the setting available for this visit.
  }
  saveData.parentElement.hidden = false
  scene.useAI = !saveData.checked
  saveData.onchange = () => {
    scene.useAI = !saveData.checked
    if (saveData.checked) {
      scene.clearUpscale()
      quality.hidden = true
      dirty = true
    } else if (ready && !moving) loadDetail(here)
    try {
      localStorage.setItem(key, saveData.checked ? '1' : '0')
    } catch {
      // The current page already has the selected quality.
    }
  }
}

function showQuality() {
  quality.textContent = scene.useAI ? 'AI 4×' : 'Standard'
  quality.setAttribute('aria-pressed',scene.useAI)
  dirty = true
}
quality.onclick = () => {
  scene.useAI = !scene.useAI
  showQuality()
}

async function loadDetail(index) {
  // Only the explicit comparison link and the AI offline edition show the badge.
  if (!aiTrial) {
    if (await scene.loadUpscale(index)) dirty = true
    return
  }
  quality.hidden = false
  quality.disabled = true
  quality.textContent = 'Loading 4×'
  const loaded = await scene.loadUpscale(index)
  if (loaded === undefined) return // Another stop superseded this request.
  quality.disabled = !loaded
  if (loaded) showQuality()
  else {
    quality.textContent = 'Standard'
    quality.setAttribute('aria-pressed',false)
  }
}

async function travel(index, guided = false, savedView) {
  if (!guided) endTour()
  if (moving) return
  atlas.close()
  help.close()
  showMixer(false)
  index = mod(index, places.length)
  if (index === here && ready) return resetView()
  moving = true
  points.clear()
  keys.clear()
  $('#veil').style.opacity = 1
  $('#status').textContent = ''
  const duration = !ready || reduced.matches ? 0 : 340
  try {
    audio.travel(index)
    await Promise.all([scene.load(index), wait(duration)])
    here = index
    resetView()
    if (savedView) {
      camera.x = savedView.x
      camera.y = savedView.y
      camera.target = camera.zoom = clamp(savedView.zoom, scene.minZoom, 2.6)
    }
    locationUI()
    ready = true
    if (onlineTour ? !saveData.checked : aiTrial) loadDetail(index)
    update(0)
    if (!onlineTour && !aiTrial && index === 0) places.forEach((_, i) => scene.load(i).catch(() => {}))
  } catch (error) {
    console.error(error)
    if (onlineTour && ready && scene.useAI && !scene.pending && !scene.upscale) loadDetail(here)
    $('#status').textContent = 'Could not load this view. Select another location or reload to retry.'
  } finally {
    $('#veil').style.opacity = 0
    moving = false
  }
}

function buildCompass() {
  const headings = ['N','NE','E','SE','S','SW','W','NW']
  const tags = []
  for (let tick = -36; tick < 108; tick++) {
    const step = tick % 9 === 0
    const x = tick * 12
    tags.push('<i class="' + (step ? 'major' : '') + '" style="left:' + x + 'px"></i>')
    if (step) tags.push('<span style="left:' + x + 'px">' + headings[mod(tick/9, 8)] + '</span>')
  }
  compass.innerHTML = tags.join('')
}

function positionUI(scale) {
  const {width, height} = scene
  const {x,y} = camera
  const place = places[here]
  const heading = mod((x - place.view[0]) / period * 360 + place.bearing, 360)
  compass.style.transform = 'translateX(' + (-heading * 2.4) + 'px)'
  for (const target of pins) {
    const left = width / 2 + distance(target.x,x) * scale
    const top = height / 2 + (target.y - y) * scale
    const hidden = left < 24 || left > width - 24 || top < Math.min(102,height*.22) ||
      top > height - (width < 651 ? 159 : 116) ||
      (left < 480 && top > height - Math.min(225,height*.36)) ||
      (left > width - 240 && top > height - 235)
    target.pin.hidden = hidden
    if (!hidden) {
      target.pin.style.left = left + 'px'
      target.pin.style.top = top + 'px'
    }
  }
  if (lastHeading !== Math.round(heading)) {
    drawRadar(radar, here, heading)
    lastHeading = Math.round(heading)
  }
}

function update(dt) {
  const c = camera
  const inputX = Number(keys.has('arrowright')) - Number(keys.has('arrowleft'))
  const inputY = Number(keys.has('arrowdown')) - Number(keys.has('arrowup'))
  if (inputX || inputY || Math.abs(c.target - c.zoom) > .0001 || Math.abs(c.vx)+Math.abs(c.vy) > .5) {
    const k = reduced.matches ? 1 : 1 - Math.exp(-14 * dt)
    c.zoom += (c.target - c.zoom) * k
    c.x += (inputX * 340 / c.zoom + c.vx) * dt
    c.y += (inputY * 240 / c.zoom + c.vy) * dt
    c.vx *= Math.exp(-7 * dt)
    c.vy *= Math.exp(-7 * dt)
    dirty = true
  }
  const scale = scene.scale * c.zoom
  if (dirty) {
    const margin = scene.height / scale / 2
    c.x = mod(c.x,period)
    c.y = clamp(c.y, margin, panoramaHeight - margin)
    positionUI(scale)
  }
  if (dirty || !reduced.matches)
    scene.draw(here, c.x, c.y, scale, frameTime, !reduced.matches)
  dirty = false
}

function animate(now) {
  const dt = Math.min(.066, (now-previous) / 1000)
  previous = now
  if (ready && !atlas.open && !help.open && (dt > 0)) {
    frameTime += dt
    if (tour && !moving) glide(dt)
    update(dt)
  }
  requestAnimationFrame(animate)
}

function fingerDistance() {
  const [a,b] = points.values()
  return Math.hypot(a.x - b.x, a.y - b.y)
}
function zoom(factor) {
  endTour()
  camera.target = clamp(camera.target * factor, scene.minZoom, 2.6)
}
world.onpointerdown = e => {
  if (moving || points.size >= 2 || e.button !== 0) return
  endTour()
  world.setPointerCapture(e.pointerId)
  points.set(e.pointerId, e)
  camera.vx = camera.vy = 0
  lastSpeed = [0,0]
  if (points.size === 2) pinch = fingerDistance()
}
world.onpointermove = e => {
  const last = points.get(e.pointerId)
  if (!last || moving) return
  points.set(e.pointerId, e)
  if (points.size > 1) {
    const d = fingerDistance()
    if (pinch > 0) zoom(d / pinch)
    pinch = d
  } else {
    const scale = scene.scale * camera.zoom
    const dx = (last.x - e.x) / scale, dy = (last.y - e.y) / scale
    camera.x += dx
    camera.y += dy
    if (!reduced.matches) {
      const speed = 780 / Math.max(10,e.timeStamp - last.timeStamp)
      lastSpeed = [clamp(dx * speed, -1450, 1450),clamp(dy * speed, -900, 900)]
    }
    dirty = true
  }
}
let lastSpeed = [0,0]
world.onpointerup = world.onpointercancel = e => {
  const last = points.get(e.pointerId)
  if (last && points.size === 1 && e.timeStamp - last.timeStamp < 55 && e.type === 'pointerup') {
    ;[camera.vx,camera.vy] = lastSpeed
  }
  lastSpeed = [0,0]
  points.delete(e.pointerId)
}
world.addEventListener('wheel', e => {
  e.preventDefault()
  zoom(Math.exp(-clamp(e.deltaY * (e.deltaMode === 1 ? 20 : 1), -240, 240) * .00135))
}, {passive:false})
world.ondblclick = () => camera.target = camera.target > 1.1 ? 1 : 1.72

function mixer() {
  audio.levels(+$('#music').value, +$('#rain').value)
}
function sound() {
  if (!hasAudio) return
  audio.enable(!audio.playing)
  mixer()
  $('#sound').setAttribute('aria-pressed',audio.playing)
  $('#soundLabel').textContent = audio.playing ? 'Sound on' : 'Sound off'
}
if (!hasAudio) {
  for (const element of document.querySelectorAll('.sound,.soundHelp')) element.hidden = true
  $('#playTour span').textContent = 'Play tour'
}
$('#sound').onclick = sound
$('#mix').onclick = () => showMixer($('#mixer').hidden)
$('#music').oninput = $('#rain').oninput = () => audio.playing ? mixer() : sound()
document.addEventListener('pointerdown', e => { if (!e.target.closest('.sound')) showMixer(false) })

function openPanel(dialog) {
  endTour()
  keys.clear()
  showMixer(false)
  dialog.showModal()
}
$('#radar').onclick = $('#locations').onclick = () => openPanel(atlas)
$('#help').onclick = () => openPanel(help)
$('#reset').onclick = () => { help.close(); resetView() }
$('#hide').onclick = () => { help.close(); showUI(false) }
$('#restore').onclick = () => showUI(true)
for (const dialog of [atlas,help]) {
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.onclick = event => {
    const r = dialog.getBoundingClientRect()
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
      dialog.close()
  }
}
$('#prev').onclick = () => travel(here-1)
$('#next').onclick = () => travel(here+1)
$('#full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
document.onfullscreenchange = () => {
  $('#full use').setAttribute('href',document.fullscreenElement ? '#shrink' : '#expand')
  $('#full').setAttribute('aria-label',document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen')
}
if (!document.fullscreenEnabled) $('#full').hidden = $('.fullscreenHelp').hidden = true

window.addEventListener('keydown', e => {
  if ($('main').inert || e.metaKey || e.ctrlKey || e.altKey) return
  const key = e.key.toLowerCase()
  if (atlas.open || help.open) {
    if (atlas.open && key === 'm') atlas.close()
    if (atlas.open && /^[1-5]$/.test(key)) travel(+key - 1)
    if (help.open && key === '?') help.close()
    return
  }
  if (key === 'escape') { showUI(true); endTour() }
  if (e.target.tagName === 'INPUT' && !$('#mixer').hidden) return
  if (key.startsWith('arrow')) {
    endTour()
    keys.add(key)
    e.preventDefault()
  }
  if (key === '=' || key === '+') zoom(1.12)
  if (key === '-') zoom(1/1.12)
  if (e.repeat) return
  if (/^[1-5]$/.test(key)) travel(+key - 1)
  if (key === 'a') travel(here-1)
  if (key === 'b' && !quality.hidden) quality.click()
  if (key === 'd') travel(here+1)
  if (key === 'm') openPanel(atlas)
  if (key === '?') openPanel(help)
  if (key === 't') playTour()
  if (key === 'r') { endTour(); resetView() }
  if (key === 's') sound()
  if (key === 'f' && document.fullscreenEnabled) $('#full').click()
  if (key === 'h') showUI(!$('#restore').hidden)
})
window.addEventListener('keyup', e => keys.delete(e.key.toLowerCase()))
window.addEventListener('blur', () => { keys.clear(); points.clear() })
window.addEventListener('resize',size)
reduced.addEventListener('change', () => dirty = true)
const start = Date.now()
setInterval(() => {
  const min = (23 * 60 + 48 + Math.floor((Date.now() - start) / 60000)) % 1440
  $('time').textContent = pad(Math.floor(min / 60)) + ':' + pad(min % 60)
},10000)
size()
buildCompass()
wireMap()
if (typeof launchTour === 'function') launchTour()
else travel(0)
requestAnimationFrame(animate)
