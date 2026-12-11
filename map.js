// A schematic shoreline and street grid shared by the locator and the full map.
function streetMap() {
  const c = surface(1350, 1670)
  const coast = new Path2D('M-100 0 H1500 V1800 H470 L565 1410 L510 1300 L385 1160 L338 1010 L314 904 L205 722 L-120 524 Z')
  c.fillStyle = '#061116'
  c.fillRect(0,0,1350,1670)
  c.translate(90, 100)
  c.lineWidth = 1
  c.strokeStyle = '#15303b'
  for (let i = -100; i < 1650; i += 55) {
    c.beginPath()
    c.moveTo(i, -100)
    c.lineTo(i, 1700)
    c.moveTo(-100, i)
    c.lineTo(1400, i)
    c.stroke()
  }
  c.save()
  c.clip(coast)
  c.fillStyle = '#496069'
  c.fillRect(-100,-100,1490,1700)
  function grid(x, y, rotation, width, height, spaceX, spaceY) {
    c.save()
    c.translate(x, y)
    c.rotate(rotation)
    c.fillStyle = '#546973'
    c.fillRect(0,0,width,height)
    for (let i = 0; i < width; i += spaceX) {
      for (let j = 0; j < height; j += spaceY) {
        c.fillStyle = (i + j) % 7 < 3 ? '#132329' : '#192c32'
        c.fillRect(i, j, spaceX - 5, spaceY - 5)
        c.fillStyle = '#30444a'
        c.fillRect(i + spaceX * .49, j, 1, spaceY - 4)
      }
    }
    c.restore()
  }
  grid(-100, -110, 0, 1470, 1800, 55, 74)
  c.save()
  c.clip(new Path2D('M-100 386 H765 L1220 1590 H-100Z'))
  grid(-362, 350, -.54, 1110, 1800, 62, 64)
  c.restore()
  c.save()
  c.clip(new Path2D('M245 958 L832 560 L1360 1440 L565 1750 Z'))
  grid(201, 962, -.34, 809, 1000, 52, 70)
  c.restore()
  c.strokeStyle = '#82989c'
  for (const path of ['M-35 405H780L834 562 246 958','M-60 555L271 762 443 1045 605 1524','M672 -100V500L849 792 1010 1500','M189 945L795 541','M220 1150L1031 856','M104 463L441 1046']) {
    c.lineWidth = 4
    c.stroke(new Path2D(path))
  }
  c.strokeStyle = '#0a151c'
  c.lineWidth = 30
  const freeway = new Path2D('M866 -200 C960 100 714 313 900 611 S1036 890 1100 1080 S1150 1350 1022 1670')
  c.stroke(freeway)
  c.strokeStyle = '#627980'
  c.lineWidth = 14
  c.stroke(freeway)
  c.lineWidth = 4
  c.strokeStyle = '#1a303a'
  c.stroke(freeway)
  c.restore()
  c.strokeStyle = '#8aa5ab'
  c.lineWidth = 3
  c.stroke(coast)
  c.save()
  c.translate(351, 1040)
  c.rotate(-.31)
  for (let i=-3;i<6;i++){
    c.fillStyle = '#354b53'
    c.fillRect(-78 + i % 3 * 15, i * 48, 106 - i % 3 * 15, 22)
  }
  c.restore()
  return c.canvas
}

const roads = streetMap()
function drawRadar(canvas, index, heading) {
  const c = canvas.getContext('2d')
  c.setTransform(1,0,0,1,180,180)
  c.clearRect(-180,-180,360,360)
  c.save()
  c.beginPath()
  c.arc(0,0,150,0,TAU)
  c.clip()
  const [x,y] = places[index].map
  c.fillStyle = '#051015ed'
  c.fillRect(-150,-150,300,300)
  c.globalAlpha = .82
  c.drawImage(roads,x+90-245,y+100-245,490,490,-150,-150,300,300)
  c.fillStyle = '#04131b44'
  c.fillRect(-150,-150,300,300)
  c.rotate(heading * TAU / 360)
  const f = c.createRadialGradient(0,0,9,0,0,150)
  f.addColorStop(0,'#ff6d53b0')
  f.addColorStop(1,'#ff695000')
  c.fillStyle = f
  c.beginPath()
  c.moveTo(0,0)
  c.arc(0,0,150,-2.25,-.89)
  c.fill()
  c.globalAlpha = 1
  c.fillStyle = '#ff5842'
  c.strokeStyle = '#ffd8d0'
  c.lineWidth = 2
  const arrow = new Path2D('M0 -24L16 17L0 10L-16 17Z')
  c.fill(arrow)
  c.stroke(arrow)
  c.rotate(-heading * TAU / 360)
  for (const [n, p] of places.entries()) {
    if (n === index) continue
    const dx = p.map[0]-x, dy = p.map[1]-y
    const scale = Math.min(127 / Math.hypot(dx,dy), 150/245)
    c.save()
    c.translate(dx*scale,dy*scale)
    c.rotate(Math.PI / 4)
    c.fillStyle = '#0c181d'
    c.strokeStyle = '#f5faff'
    c.lineWidth = 3
    c.fillRect(-7,-7,14,14)
    c.strokeRect(-7,-7,14,14)
    c.restore()
  }
  c.restore()
  c.strokeStyle = '#b6cdd793'
  c.lineWidth = 1.8
  c.beginPath()
  c.arc(0,0,151,0,TAU)
  c.stroke()
  for (let j=0;j<96;j++) {
    c.rotate(TAU/96)
    if (j>1 && j<93) {
      c.fillStyle = j%4===3 ? '#fff' : '#c0d3d7a6'
      c.fillRect(-1,-160,2,j%4===3?-10:-5)
    }
  }
  c.textAlign = 'center'
  c.font = 'bold 23px Plex,monospace'
  c.fillStyle = 'white'
  c.fillText('N',0,-156)
}

function fillChart(canvas) {
  const c = canvas.getContext('2d')
  c.drawImage(roads,-90,-100)
  c.fillStyle = '#9abac6'
  c.font = '24px Plex, monospace'
  c.fillText('E L L I O T T', 65, 1065)
  c.fillText('B A Y', 120, 1105)
  c.fillText('S O D O', 800, 1330)
  c.fillText('B E L L T O W N', 326, 557)
  c.fillText('D O W N T O W N', 686, 1044)
  c.fillText('S O U T H   L A K E', 541, 252)
  c.fillText('U N I O N', 616, 294)
  c.fillStyle = '#030a1155'
  c.fillRect(0,0,1100,1400)
  c.fillStyle = '#fff'
  c.fillText('N', 57, 126)
  c.fill(new Path2D('M64 44L78 90L64 83L50 90Z'))
}
