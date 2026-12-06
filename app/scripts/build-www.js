// ブラウザ版（リポジトリ直下の index.html）から、アプリ版（app/www/index.html）を作る。
// npm run build-www で実行。GitHub Actions でも自動で呼ばれる。
// 今は広告を入れず、そのまま写すだけ（広告の置き場所が決まったら、ここで差し込む）。
const fs = require('fs');
const path = require('path');
const app = path.join(__dirname, '..');
const src = path.join(app, '..', 'index.html');
const s = fs.readFileSync(src, 'utf8');
if (!s.includes('<title>スクラップエデン')) { console.error('index.html がスクラップエデンではないようです'); process.exit(1); }
fs.mkdirSync(path.join(app, 'www'), { recursive: true });
fs.writeFileSync(path.join(app, 'www', 'index.html'), s);
console.log('app/www/index.html を作りました（' + (Buffer.byteLength(s) / 1048576).toFixed(1) + 'MB）');
