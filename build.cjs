// Bundle every resource once so a copied HTML file opens without a local server.
const fs = require('node:fs')
const read = file => fs.readFileSync(file,'utf8')
const data = (file,type) => 'data:' + type + ';base64,' + fs.readFileSync(file).toString('base64')
const css = read('style.css').replace(/url\((assets\/[^)]+\.woff2)\)/g,
  (_,file) => 'url(' + data(file,'font/woff2') + ')')
const assets = fs.readdirSync('assets')
const art = {}
for(const file of assets.filter(name=>name.endsWith('.png'))) {
  art[file.slice(0,-4)] = data('assets/'+file,'image/png')
}
const trial = process.argv.includes('--ai')
if (trial) {
  art.ai = Object.fromEntries(Object.keys(art).map(id =>
    [id, data('assets/ai/' + id + '.webp', 'image/webp')]))
}
const licenses = assets.filter(name=>name.endsWith('-LICENSE.txt')).map(file=>read('assets/'+file))
const output = read('index.html')
  .replace(/^.* data-online[ >].*\r?\n/gm, '')
  .replace('tour.js?v=walk', 'tour.js')
  .replace(/<link rel="preload".*?>/, '')
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + css + '</style>')
  .replace(/<script src="([^"]+)"><\/script>/g, (_,file) => '<script>\n' + read(file) + '\n</script>')
  .replace('<body>', () => '<body>\n<script>window.embeddedPanoramas=' + JSON.stringify(art) + '</script>')
  .replace('</body>', () => '<!-- Font licenses\n' + licenses.join('\n') + '\n-->\n</body>')
const filename = trial ? 'Seattle-2099-AI.html' : 'Seattle-2099.html'
fs.writeFileSync(filename,output)
console.log(filename + ' written (' + (Buffer.byteLength(output)/1048576).toFixed(1) + ' MiB)')
