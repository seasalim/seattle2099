// Night Frequency • an eight-phrase score in D minor, arranged live for each stop.
class NightScore {
  constructor() {
    this.playing = false
    this.location = 0
    this.beat = 60 / 72
    this.phrase = 0
  }

  gain(level, output) {
    const node = this.ctx.createGain()
    node.gain.value = level
    node.connect(output)
    return node
  }

  noise(seconds, decay) {
    const buffer = this.ctx.createBuffer(2, this.ctx.sampleRate * seconds, this.ctx.sampleRate)
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch)
      for (let i = 0; i < data.length; i++)
        data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** decay
    }
    return buffer
  }

  init() {
    const c = this.ctx = new AudioContext()
    const limiter = c.createDynamicsCompressor()
    limiter.threshold.value = -13
    limiter.ratio.value = 5
    limiter.connect(c.destination)
    this.master = this.gain(0, limiter)
    this.music = this.gain(0, this.master)
    this.rain = this.gain(0, this.master)

    const hall = c.createConvolver()
    hall.buffer = this.noise(4.5, 2.6)
    hall.connect(this.gain(.55, this.music))
    this.bus = this.gain(1, this.music)
    this.bus.connect(hall)
    const echo = c.createDelay(2)
    echo.delayTime.value = this.beat * .75
    const damp = c.createBiquadFilter()
    damp.frequency.value = 2100
    echo.connect(damp)
    damp.connect(this.gain(.35, echo))
    damp.connect(this.bus)
    this.lead = this.gain(1, this.bus)
    this.lead.connect(this.gain(.38, echo))

    const sky = c.createBufferSource()
    sky.buffer = this.noise(7, 0)
    sky.loop = true
    for (const [frequency, amount, type] of [[550, .28, 'lowpass'], [5200, .048, 'bandpass'], [105, .33, 'lowpass']]) {
      const filter = c.createBiquadFilter()
      filter.type = type
      filter.frequency.value = frequency
      filter.Q.value = .55
      sky.connect(filter)
      filter.connect(this.gain(amount, this.rain))
    }
    sky.start()
    this.next = c.currentTime + .05
    this.scheduler = setInterval(() => this.schedule(), 300)
    this.schedule()
  }

  // Each note opens its own filter as it swells. Stereo pairs drift slightly apart.
  note(midi, when, duration, volume, attack, cutoff, type, pan = 0, cents = 0, bend = 0, out = this.bus) {
    const c = this.ctx
    const osc = c.createOscillator()
    osc.type = type
    osc.frequency.value = 440 * 2 ** ((midi - 69) / 12)
    osc.detune.setValueAtTime(cents + bend, when)
    osc.detune.linearRampToValueAtTime(cents, when + Math.max(.09, attack * .88))
    const filter = c.createBiquadFilter()
    filter.Q.value = .4
    filter.frequency.setValueAtTime(cutoff * .44, when)
    filter.frequency.exponentialRampToValueAtTime(cutoff, when + attack)
    filter.frequency.exponentialRampToValueAtTime(cutoff * .32, when + duration)
    const stereo = c.createStereoPanner()
    stereo.pan.value = pan
    stereo.connect(out)
    const env = this.gain(0, stereo)
    env.gain.setValueAtTime(0, when)
    env.gain.linearRampToValueAtTime(volume, when + attack)
    env.gain.exponentialRampToValueAtTime(volume * .35, when + duration * .74)
    env.gain.linearRampToValueAtTime(0, when + duration)
    osc.connect(filter).connect(env)
    osc.start(when)
    osc.stop(when + duration + .01)
  }

  schedule() {
    if (this.ctx.currentTime + .6 < this.next) return
    const chords = [
      [38, 50, 57, 60, 65, 76], [34, 50, 53, 57, 60, 72],
      [31, 50, 53, 58, 65, 69], [36, 48, 55, 62, 64, 67],
      [38, 50, 53, 60, 64, 69], [34, 46, 53, 60, 62, 69],
      [31, 46, 53, 58, 62, 69], [33, 48, 52, 55, 62, 67]
    ]
    const melody = [
      [[.25, 69, 4, -45], [5, 72, 2.7], [6.5, 76, 2]],
      [[0, 74, 6.3, 120]], [[2, 65, 3], [5, 69, 3.5, -75]],
      [[0, 67, 5.5]], [[1, 76, 3], [4.5, 77, 4, -90]],
      [[.5, 72, 4.4], [5, 69, 3.4]], [[0, 70, 4], [4, 69, 2], [6, 65, 2]],
      [[0, 64, 5, 80], [5.5, 60, 2.4]]
    ]
    const i = this.phrase++ % chords.length
    const [bass, ...pad] = chords[i]
    const t = Math.max(this.next, this.ctx.currentTime)
    const b = this.beat
    const place = this.location
    const brightness = [1, .72, .9, 1.22, 1.1][place]
    this.note(bass, t, b * 8.6, .2, .45, 270, 'triangle')
    for (let j = 0; j < pad.length; j++) {
      for (const side of [-1, 1]) {
        this.note(pad[j], t + j * .055, 10.5 * b, .044, 2.3 + j * .15,
          (750 + j * 240) * brightness, 'sawtooth', side * .65, side * (4 + j * .7))
      }
    }
    for (const [offset, pitch, length, bend = 0] of melody[i]) {
      const start = t + offset * b
      this.note(pitch, start, length * b, .09, .43, 1900, 'triangle', -.17, 0, bend, this.lead)
      this.note(pitch, start, length * b, .05, .6, 1400, 'sawtooth', .19, 6, bend, this.lead)
    }
    const pattern = [0, 2, 1, 3, 4, 2, 3, 1]
    for (let j = 0; j < 16; j++) {
      const start = t + j * b / 2
      if (j % 2 === 0)
        this.note(bass, start, .48, .135, .018, 480, 'sine', 0, 550)
      if (place === 3 || j % 4 === 3 || (place !== 1 && j % 2 === 1)) {
        this.note(pad[pattern[j % 8]] + 12, start, .83, .036, .022, 2550,
          'sine', Math.sin(j) * .8, 0, 0, this.lead)
      }
    }
    this.next = t + 8 * b
  }

  travel(index) {
    this.location = index
    if (!this.playing) return
    const t = this.ctx.currentTime
    this.note(86, t, 1.75, .043, .035, 3000, 'sine', -.45, 0, 0, this.lead)
    this.note(81, t + .11, 2.5, .05, .04, 3000, 'sine', .45, 0, 0, this.lead)
  }

  levels(music, rain) {
    if (!this.ctx) return
    this.music.gain.setTargetAtTime(music / 76, this.ctx.currentTime, .06)
    this.rain.gain.setTargetAtTime(rain / 95, this.ctx.currentTime, .06)
  }

  enable(on) {
    if (!this.ctx) this.init()
    this.playing = on
    clearTimeout(this.sleep)
    if (on) this.ctx.resume()
    this.master.gain.setTargetAtTime(on ? .85 : 0, this.ctx.currentTime, .075)
    if (!on) this.sleep = setTimeout(() => this.ctx.suspend(), 500)
  }
}
