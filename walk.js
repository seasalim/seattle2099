// Online only. The panorama remains usable if this script or tab storage is unavailable.
function launchTour() {
  if (location.protocol === 'file:' || window.embeddedPanoramas) return travel(0)
  const routes = { market: 'street', alley: 'alley', pier: 'pier', station: 'westlake', needle: 'center' }
  const address = new URL(location.href)
  const resume = address.searchParams.get('resume')
  const stop = resume || address.searchParams.get('stop') || history.state?.panorama?.id
  const index = places.findIndex(place => place.id === stop)
  let view = history.state?.panorama
  if (resume && index >= 0) {
    try {
      view = JSON.parse(sessionStorage.getItem('panorama.' + resume))
    } catch {
      view = null
    }
  }
  if (!view || view.id !== stop || ![view.x, view.y, view.zoom].every(Number.isFinite)) view = null
  if (index >= 0) {
    address.searchParams.delete('resume')
    address.searchParams.delete('stop')
    history.replaceState({ panorama: view || { id: stop } }, '', address)
  }

  const shade = document.createElement('div')
  shade.id = 'departure'
  shade.setAttribute('role', 'status')
  document.body.append(shade)
  function restore() {
    $('main').inert = false
    shade.classList.remove('leaving')
    shade.textContent = ''
  }
  window.addEventListener('pageshow', restore)

  async function enter() {
    if (!ready || moving || tour || $('main').inert) return
    const { id, name } = places[here]
    const panorama = { id, x: camera.x, y: camera.y, zoom: camera.zoom }
    history.replaceState({ panorama }, '')
    try {
      sessionStorage.setItem('walkSound', audio.playing ? id : '')
      sessionStorage.setItem('panorama.' + id, JSON.stringify(panorama))
    } catch {
      // The return URL still identifies the right stop in private browsing.
    }
    atlas.close()
    if (audio.playing) sound()
    camera.vx = camera.vy = 0
    camera.target = camera.zoom
    keys.clear()
    $('main').inert = true
    shade.textContent = name
    shade.classList.add('leaving')
    if (!reduced.matches) await wait(340)
    location.assign('/world/?' + routes[id] + '&from=' + id + (aiTrial ? '&ai=1' : ''))
  }
  for (const button of document.querySelectorAll('.walk')) {
    button.hidden = false
    button.onclick = enter
  }
  atlas.addEventListener('beforetoggle', () => {
    $('#atlas .walk span').textContent = 'Walk in 3D · ' + places[here].name
  })
  travel(Math.max(0, index), false, view)
}
