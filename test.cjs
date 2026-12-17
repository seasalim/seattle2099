const { chromium } = require('playwright-core')
const { pathToFileURL } = require('node:url')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

async function checkTouchControls(browser, url, errors) {
  const tablet = await browser.newPage({
    viewport:{width:834,height:1194}, isMobile:true, hasTouch:true, reducedMotion:'reduce'
  })
  await tablet.context().setOffline(true)
  tablet.on('pageerror', error => errors.push(error.message))
  tablet.setDefaultTimeout(6000)
  await tablet.goto(url)
  await tablet.waitForFunction(() => ready && !moving)
  await tablet.tap('#locations')
  await tablet.tap('#playTour')

  // Check actual hit targets with the tour running, including after rotation.
  for (const [width,height] of [[834,1194],[1194,834],[768,1024],[375,667],[320,480],[834,1194]]) {
    await tablet.setViewportSize({width,height})
    await tablet.waitForFunction(w => scene.width === w, width)
    const blocked = await tablet.evaluate(() =>
      ['prev','next','locations','radar','stopTour','help','sound','mix'].filter(id => {
        const button = document.getElementById(id)
        const r = button.getBoundingClientRect()
        return !button.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
      }))
    assert.deepEqual(blocked,[],`Unreachable controls at ${width} × ${height}`)
    if (width === 1194) assert.equal(await tablet.innerText('#zoomHint'),'Pinch to zoom')
  }
  await tablet.tap('#next')
  await tablet.waitForFunction(() => !tour && !moving && here === 1)
  const session = await tablet.context().newCDPSession(tablet)
  const pinch = (type,...xs) => session.send('Input.dispatchTouchEvent',{
    type, touchPoints:xs.map((x,id) => ({x,y:260,id}))
  })
  await pinch('touchStart',360,460)
  await pinch('touchMove',300,520)
  await pinch('touchEnd')
  await tablet.waitForFunction(() => camera.zoom > 1)
  await tablet.tap('#help')
  assert.match(await tablet.innerText('#instructions'),/Pinch with two fingers/)
  assert(await tablet.isHidden('#keyboardHelp'))
  assert.equal(await tablet.getAttribute('#prev','title'),'Previous location')
  await tablet.tap('#reset')
  await tablet.waitForFunction(() => !help.open && camera.zoom === 1)
  await tablet.tap('#help')
  await tablet.tap('#hide')
  assert(await tablet.isHidden('footer'))
  await tablet.tap('#restore')
  assert(await tablet.isVisible('#prev'))
  await tablet.close()
}

async function test() {
  const browser = await chromium.launch({channel:'chrome', headless:true})
  const errors = []
  try {
    const page = await browser.newPage({viewport:{width:1366,height:768}})
    await page.context().setOffline(true)
    if (process.argv[2]) page.on('request', request => {
      if (request.url().startsWith('file:') && request.url() !== url)
        errors.push('External file in offline bundle: ' + request.url())
    })
    page.setDefaultTimeout(4500)
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', m => { if(m.type()==='error') errors.push(m.text()) })
    const url = pathToFileURL(path.resolve(process.argv[2] || 'panorama.html')).href +
      (process.env.AI_TRIAL ? '?ai=1' : '')
    const shot = async name => {
      if (!process.env.CAPTURE) return
      fs.mkdirSync('.preview',{recursive:true})
      await page.waitForTimeout(490)
      await page.screenshot({path:'.preview/'+name+'.png'})
    }
    const check = async n => {
      await page.waitForFunction(i => here === i && ready && !moving, n)
      assert.equal(await page.locator('#status').textContent(),'')
      assert.equal(await page.locator('.pin').count(),4)
      assert.equal(await page.evaluate(() => scene.detailIndex),n)
      if (await page.evaluate(() => aiTrial)) {
        await page.waitForFunction(() => !quality.disabled)
        assert.deepEqual(await page.evaluate(() => {
          const image = scene.texture(here)
          return [image.naturalWidth,image.naturalHeight]
        }),[7096,3548])
      }
      const prefix = await page.evaluate(()=>tour ? 'guided-' : innerWidth < 500 ? 'phone-' : 'view-')
      await shot(prefix+n)
    }
    await page.goto(url)
    await check(0)
    if (process.env.AI_TRIAL || process.argv[2]?.endsWith('-AI.html')) {
      await page.keyboard.press('b')
      assert(await page.evaluate(() => scene.texture(here) === scene.detail.canvas))
      await page.click('#quality')
      assert(await page.evaluate(() => scene.texture(here) === scene.upscale))
    } else {
      assert(await page.locator('#quality').isHidden())
    }
    await page.click('#sound')
    assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'true')
    await page.click('#mix')
    await page.locator('#rain').fill('0')
    const rms = await page.evaluate(async () => {
      const analyser = audio.ctx.createAnalyser()
      audio.master.connect(analyser)
      const data = new Float32Array(analyser.fftSize)
      await new Promise(r=>setTimeout(r,1250))
      analyser.getFloatTimeDomainData(data)
      audio.master.disconnect(analyser)
      return Math.sqrt(data.reduce((a,b)=>a+b*b,0)/data.length)
    })
    console.log('Music RMS with rain muted',rms)
    assert(rms>.003 && rms<.8)
    await page.locator('#rain').fill('45')
    await page.click('#mix')
    await page.click('[aria-label="Travel to Post Alley"]')
    await check(1)
    await page.click('#next')
    await check(2)
    await page.click('#radar')
    await shot('chart')
    await page.click('#chart button:nth-of-type(4)')
    await check(3)
    await page.keyboard.press('5')
    await check(4)
    await page.click('#next')
    await check(0)
    await page.mouse.move(700,400)
    await page.mouse.down()
    await page.mouse.move(260,365,{steps:15})
    await page.mouse.up()
    await page.mouse.wheel(0,-220)
    await page.waitForTimeout(350)
    assert(await page.evaluate(()=>camera.x !== 903 && camera.zoom>1))
    await page.keyboard.press('r')
    await page.keyboard.press('h')
    assert(await page.locator('header').isHidden())
    await page.keyboard.press('Escape')
    await page.click('#help')
    assert(await page.isVisible('#keyboardHelp'))
    assert(await page.isHidden('#touchHelp'))
    await shot('controls')
    await page.keyboard.press('Escape')
    await page.keyboard.press('s')
    await page.click('#locations')
    await page.click('#playTour')
    await page.waitForTimeout(500)
    assert(await page.evaluate(()=>audio.playing && tour && camera.x<700))
    for(const i of [1,2,3,4]){
      await page.evaluate(()=>tour.elapsed=14)
      await check(i)
    }
    await page.evaluate(()=>tour.elapsed=14)
    await page.waitForFunction(()=>tour===null)
    await page.keyboard.press('s')
    await page.setViewportSize({width:390,height:844})
    await page.goto(url)
    await check(0)
    await shot('phone')
    await page.click('#locations')
    await shot('phone-map')
    await page.click('#list button:nth-child(4)')
    await check(3)
    await page.emulateMedia({ reducedMotion:'reduce' })
    await page.click('#prev')
    await check(2)
    await page.keyboard.press('ArrowRight',{delay:250})
    assert(await page.evaluate(()=>camera.x!==places[here].view[0]))

    // Exercise device pixel density separately from the CSS layout and camera.
    const hires = await browser.newPage({
      viewport:{width:390,height:844}, deviceScaleFactor:3, reducedMotion:'reduce'
    })
    await hires.context().setOffline(true)
    hires.on('pageerror', error => errors.push(error.message))
    await hires.goto(url)
    await hires.waitForFunction(() => ready && !moving)
    const resolution = () => hires.evaluate(() => [world.width,world.height])
    assert.deepEqual(await resolution(),[1170,2532])
    assert.deepEqual(await hires.evaluate(() => [scene.detail.canvas.width,scene.detail.canvas.height]),[3548,1774])
    await hires.setViewportSize({width:1280,height:720})
    await hires.waitForFunction(() => scene.width === 1280)
    assert.deepEqual(await resolution(),[3840,2160])
    await hires.keyboard.press('r')
    await hires.waitForFunction(() => !dirty)
    const pin = await hires.locator('[aria-label="Travel to Post Alley"]').boundingBox()
    assert(Math.abs(pin.x + pin.width/2 - 640) < 1)
    await hires.setViewportSize({width:1920,height:1080})
    await hires.waitForFunction(() => scene.width === 1920)
    assert.deepEqual(await resolution(),[3840,2160])
    await hires.close()
    await checkTouchControls(browser,url,errors)
    assert.deepEqual(errors,[])
    console.log('All tour checks passed.')
  } finally {
    if(errors.length) console.error(errors)
    await browser.close()
  }
}
test().catch(error=>{console.error(error);process.exitCode=1})
