// Run with Node.js to make a single-file GitHub Pages release.
const fs = require('node:fs');
const path = require('node:path');
process.chdir(__dirname);
const read = file => fs.readFileSync(file,'utf8');
const {financialStatements,certificates,hospitalDirectory} = require('./content.js');
const types = {'.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.pdf':'application/pdf','.mp4':'video/mp4'};
const dataURL = file => 'data:'+types[path.extname(file)]+';base64,'+fs.readFileSync(file).toString('base64');
const images = Object.fromEntries(fs.readdirSync('assets')
  .filter(name=>types[path.extname(name)]?.startsWith('image/') && !['coffee.webp','hills.webp'].includes(name))
  .map(name=>[name,dataURL('assets/'+name)]));
images['board-meeting.mp4']=dataURL('assets/board-meeting.mp4');
for(const {file} of [...financialStatements,...certificates,hospitalDirectory]){
  if(!/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.pdf$/.test(file)) throw Error('Invalid PDF filename: '+file);
  images[file]=dataURL('assets/'+file);
}
const styles = read('style.css').replace(/assets\/fonts\/[\w.-]+\.woff2/g,dataURL);
const licenses = ['assets/lucide-LICENSE.txt',...fs.readdirSync('assets/fonts').filter(name=>name.endsWith('.txt')).map(name=>'assets/fonts/'+name)]
  .map(file=>read(file)).join('\n\n');
const scripts = [
  'window.siteImages='+JSON.stringify(images)+';',
  read('assets/icons.js'),read('content.js'),read('site.js')
].map(source=>'<script>\n'+source.replace(/<\/script/gi,'<\\/script')+'\n</script>').join('\n');
const html = read('index.html')
  .replace('assets/emblem.svg',images['emblem.svg'])
  .replace(/ *<link rel="preload".*>\r?\n/,'')
  .replace(/ *<script defer src="[^"]+"><\/script>\r?\n/g,'')
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>\n'+styles+'\n</style>')
  .replace('</body>',()=>scripts+'\n<script type="text/plain" id="licenses">'+licenses+'</script>\n</body>');
if (/<(?:link|script)\b[^>]*(?:href|src)="(?!data:)/i.test(html)) throw Error('Unexpected external dependency');
fs.mkdirSync('github-ready',{recursive:true});
fs.writeFileSync('github-ready/index.html',html);
console.log('github-ready/index.html',Buffer.byteLength(html),'bytes');

