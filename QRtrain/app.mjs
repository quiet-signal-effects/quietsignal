import {trains, byId, codeFor, resolvePayload} from './game.mjs';
import {trainArt, trainConsistArt} from './art.mjs';
import {drawRaceCourse, laneColors, simulateRace, specialty, startRaceSound} from './race-course.mjs';
import {racePortrait} from './race-portraits.mjs';
import {cameraPasses, createQrDecoder, imagePasses} from './scanner.mjs';
import {createMinigames, isMinigame} from './minigames.mjs';
import {collectionArt, kodamaCoverArt} from './portraits.mjs';

const $ = id => document.getElementById(id);
const make = (tag, value) => {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  return node;
};
const icons = {
  key:'<circle cx="8" cy="9" r="4"/><path d="m11 12 9 9m-5-5 2-2m1 5 2-2"/>',
  train:'<rect x="5" y="3" width="14" height="15" rx="4"/><path d="M5 11h14M8 21l2-3m6 3-2-3M9 14h.01M15 14h.01"/>',
  scan:'<path d="M8 3H3v5m13-5h5v5m0 8v5h-5M8 21H3v-5m3-4h12"/>',
  camera:'<path d="M8 6l2-3h4l2 3h4a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"/><circle cx="12" cy="13" r="4"/>',
  book:'<path d="M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2zm0 0v15"/>',
  flag:'<path d="M5 22V3m0 1c4-4 9 4 15 0v12c-6 4-11-4-15 0"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-5 4 4 3-3 5 5"/>',
  keyboard:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M9 15h6"/>',
};
function renderIcon(node, name) {
  node.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+icons[name]+'</svg>';
}
for (const node of document.querySelectorAll('[data-icon]')) renderIcon(node,node.dataset.icon);
const heroLineup = [
  ['train-8','train-7','train-5','train-80','eh500'],
  ['train-14','train-11','zero','train-58','train-66'],
  ['train-63','train-75','e235','train-73','train-44'],
];
for (const ids of heroLineup) {
  const row = make('div');
  row.className = 'hero-train-row';
  for (const id of ids) {
    const tile = make('div');
    tile.className = 'hero-train';
    tile.append(id === 'zero' ? kodamaCoverArt() : collectionArt(byId.get(id)));
    row.append(tile);
  }
  $('hero-trains').append(row);
}

const saveKey = 'qr-tetsudo.collection.v1';
const unlocked = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(saveKey) || '[]');
  if (Array.isArray(saved)) for (const id of saved) if (byId.has(id)) unlocked.add(id);
} catch {}
const lineup = new Set();
let previewAll = false;
let screen;
function showCount() {
  $('count').textContent = unlocked.size + ' / ' + trains.length;
  $('progress').textContent = trains.length + '車両のうち ' + unlocked.size + '車両を発見';
}
function route() {
  const hash = location.hash.slice(1);
  const target = {cargo:'stop',balance:'shuttle'}[hash] ?? hash;
  const next = ['collection','race'].includes(target) || isMinigame(target) ? target : 'scan';
  const isMini = isMinigame(next);
  const page = isMini ? 'minigame' : next;
  if (screen !== next && screen === 'scan') { stopCamera(); imageRequest++; scanMessage(''); }
  if (screen !== next && screen === 'race') stopRace();
  if (screen !== next && isMinigame(screen)) minigames.stop();
  if (screen !== next && screen === 'collection') $('reset-status').textContent = '';
  screen = next;
  for (const section of document.querySelectorAll('.screen')) section.hidden = section.id !== page;
  for (const action of document.querySelectorAll('[data-action]')) action.hidden = action.dataset.action !== page;
  $('play-menu').hidden = !isMini && next !== 'race';
  for (const link of document.querySelectorAll('[data-game]')) {
    if (link.dataset.game === next) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  const tab = isMini ? 'race' : next;
  for (const link of document.querySelectorAll('[data-tab]')) {
    if (link.dataset.tab === tab) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  showCount();
  if (screen === 'collection') renderCollection();
  if (screen === 'race') renderRace();
  if (isMini) minigames.show(next);
  window.scrollTo(0,0);
}
function scanMessage(value) {
  $('scan-status').textContent = value;
  $('scan-status').hidden = !value;
}
function discover(payload) {
  if (payload.length === 0) { scanMessage('QRの内容を入力してください。'); return; }
  stopCamera();
  const train = resolvePayload(payload);
  if (!train) { scanMessage('この車両の専用QRは現在使えません。'); return; }
  scanMessage('');
  const known = unlocked.has(train.id);
  unlocked.add(train.id);
  try {
    const current = JSON.parse(localStorage.getItem(saveKey) || '[]');
    if (Array.isArray(current)) for (const id of current) if (byId.has(id)) unlocked.add(id);
    localStorage.setItem(saveKey, JSON.stringify([...unlocked]));
  } catch { scanMessage('このブラウザーでは図鑑を保存できませんでした。'); }
  showCount();
  $('reveal-badge').textContent = known ? '発見済み' : '新しい車両を発見！';
  $('reveal-name').textContent = train.name;
  $('reveal-form').textContent = train.company;
  $('reveal-description').textContent = train.starter ? train.info : '';
  $('reveal-description').hidden = !train.starter;
  const discovery = $('discovery');
  discovery.dataset.effect = [58,82].includes(train.number) ? 'yellow' : train.profile === 'highSpeed' ? 'bullet' : train.profile;
  $('reveal-art').replaceChildren(collectionArt(train));
  if (!discovery.open) discovery.showModal();
}
$('again').onclick = () => $('discovery').close();
$('open-book').onclick = () => { $('discovery').close(); location.hash = 'collection'; };
$('manual-toggle').onclick = () => {
  $('manual').hidden = !$('manual').hidden;
  $('manual-toggle').setAttribute('aria-expanded',String(!$('manual').hidden));
  if (!$('manual').hidden) $('payload').focus();
};
$('manual').onsubmit = event => { event.preventDefault(); imageRequest++; discover($('payload').value); };

const catalogNumber = train => String(train.number).padStart(2,'0');
for (const train of trains.filter(train => !train.starter)) {
  const option = make('option', catalogNumber(train) + '　' + train.name);
  option.value = train.id;
  $('code-choice').append(option);
}
function renderCode() {
  const train = byId.get($('code-choice').value);
  const code = window.qrcode(0,'M');
  code.addData(codeFor(train),'Alphanumeric');
  code.make();
  const canvas = $('official-code');
  const ctx = canvas.getContext('2d');
  const count = code.getModuleCount();
  const size = Math.floor(canvas.width / (count + 8));
  const padding = Math.floor((canvas.width - size * count) / 2);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = '#000';
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (code.isDark(row,col)) ctx.fillRect(padding + col * size,padding + row * size,size,size);
    }
  }
  canvas.setAttribute('aria-label',train.name + 'のQRコード');
}
$('official-codes').ontoggle = () => { if ($('official-codes').open) renderCode(); };
$('code-choice').onchange = renderCode;
$('use-code').onclick = () => {
  imageRequest++;
  discover(codeFor(byId.get($('code-choice').value)));
};

const decode = createQrDecoder(make('canvas'),(...args) => window.jsQR(...args));
let cameraRequest = 0;
let imageRequest = 0;
let stream;
let frame = 0;
function stopCamera() {
  cameraRequest++;
  delete $('camera').dataset.pending;
  cancelAnimationFrame(frame);
  stream?.getTracks().forEach(track => track.stop());
  stream = null;
  $('video').srcObject = null;
  $('viewfinder').hidden = true;
  $('scan').classList.remove('camera-active');
  $('scan-heading').textContent = 'QRを読み取る';
  renderCameraButton('カメラを起動');
}
function renderCameraButton(label) {
  const icon = make('span');
  renderIcon(icon,'camera');
  $('camera').replaceChildren(icon,document.createTextNode(label));
}
$('camera').onclick = async () => {
  if (stream || $('camera').dataset.pending) {
    stopCamera(); delete $('camera').dataset.pending; scanMessage(''); return;
  }
  imageRequest++;
  scanMessage('');
  if (!navigator.mediaDevices?.getUserMedia) {
    scanMessage('カメラを使うにはHTTPSで開いてください。QR画像や文字でも試せます。'); return;
  }
  const request = ++cameraRequest;
  $('camera').dataset.pending = 'true';
  renderCameraButton('キャンセル');
  try {
    const acquired = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30}},audio:false});
    if (request !== cameraRequest) { acquired.getTracks().forEach(track => track.stop()); return; }
    stream = acquired;
    const track = stream.getVideoTracks()[0];
    if (track?.getCapabilities?.().focusMode?.includes('continuous')) {
      track.applyConstraints({advanced:[{focusMode:'continuous'}]}).catch(() => {});
    }
    $('video').srcObject = stream;
    $('viewfinder').hidden = false;
    $('scan').classList.add('camera-active');
    $('scan-heading').textContent = '枠にQRを合わせよう';
    window.scrollTo(0,0);
    await $('video').play();
    if (request !== cameraRequest) return;
    renderCameraButton('カメラを停止');
    let nextScan = 0;
    let pass = 0;
    const began = performance.now();
    function scan(time) {
      if (request !== cameraRequest) return;
      const video = $('video');
      const {videoWidth:width,videoHeight:height} = video;
      if (video.readyState >= 2 && width && height && time >= nextScan) {
        const started = performance.now();
        try {
          const passes = cameraPasses(width,height,video.getBoundingClientRect(),$('scan-guide').getBoundingClientRect());
          const {region,maxSize,inversion,enhance} = passes[pass % passes.length];
          const qr = decode(video,region,maxSize,inversion,enhance);
          if (qr?.data) { discover(qr.data); return; }
          pass++;
          nextScan = performance.now() + Math.max(65,performance.now()-started);
          if (time - began > 3500 && $('scan-status').hidden) {
            scanMessage('QR全体と白いふちを枠に入れ、少し離してピントを合わせてみよう。');
          }
        } catch {
          stopCamera();
          scanMessage('カメラ映像を読み取れませんでした。QR画像でも試せます。');
          return;
        }
      }
      frame = requestAnimationFrame(scan);
    }
    frame = requestAnimationFrame(scan);
  } catch {
    if (request === cameraRequest) {
      stopCamera();
      scanMessage('カメラを使えませんでした。ブラウザーの許可を確認するか、QR画像を選んでください。');
    }
  } finally {
    if (request === cameraRequest) delete $('camera').dataset.pending;
  }
};
$('file').onchange = async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  stopCamera();
  const request = ++imageRequest;
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    if (request !== imageRequest) return;
    scanMessage('QR画像を読み取り中…');
    for (const {region,maxSize,enhance} of imagePasses(img.naturalWidth,img.naturalHeight)) {
      await new Promise(resolve => setTimeout(resolve,0));
      if (request !== imageRequest) return;
      const qr = decode(img,region,maxSize,undefined,enhance);
      if (qr?.data) { discover(qr.data); return; }
    }
    scanMessage('QRが見つかりませんでした。白いふちまで写った、ピントの合う画像で試してください。');
  } catch {
    if (request === imageRequest) scanMessage('画像を開けませんでした。別の画像を選んでください。');
  } finally { URL.revokeObjectURL(url); }
};
window.addEventListener('pagehide',stopCamera);
document.addEventListener('visibilitychange',() => { if (document.hidden) stopCamera(); });

function renderCollection() {
  $('cards').replaceChildren();
  const filter = $('collection-filter').value;
  const preview = filter === 'all' && previewAll;
  $('secret-controls').hidden = filter !== 'all';
  $('preview-status').hidden = !preview;
  $('secret-toggle').setAttribute('aria-pressed',String(preview));
  const visible = trains.filter(train => filter === 'all' || (filter === 'found' ? unlocked : lineup).has(train.id));
  $('no-cards').hidden = visible.length !== 0;
  $('no-cards').textContent = filter === 'picked' ? '選択中の車両はありません。' : 'スキャン画面で車両を発見しよう。';
  for (const train of visible) {
    const found = unlocked.has(train.id);
    const picked = lineup.has(train.id);
    const showDetails = found || preview;
    const card = make('button');
    card.type = 'button';
    card.dataset.id = train.id;
    card.className = showDetails ? 'card' : 'card unidentified';
    card.disabled = !found;
    if (found) card.setAttribute('aria-pressed',String(picked));
    const art = make('div'); art.className = 'card-art'; art.append(showDetails ? collectionArt(train, true) : trainArt(train.id, 1));
    const number = make('span',catalogNumber(train));
    number.className = 'catalog-number';
    if (train.starter) {
      const star = make('span',' ★');
      star.setAttribute('aria-label','初期車両');
      number.append(star);
    }
    art.append(number);
    if (picked) {
      const check = make('span','✓'); check.className = 'selected'; check.setAttribute('aria-hidden','true'); art.append(check);
    }
    const copy = make('div'); copy.className = 'card-copy';
    const detail = showDetails ? train.type + ' ・ ' + train.status : train.type;
    copy.append(make('b',showDetails ? train.name : '未発見'), make('small',detail));
    if (showDetails) {
      copy.append(make('small',train.company));
      if (!found) copy.append(make('small','未発見'));
      const stats = make('div'); stats.className = 'meters';
      for (const [label, value, max] of [['加速',train.a,9],['最高速',train.v,65]]) {
        const row = make('span',label);
        const meter = make('meter'); meter.max = max; meter.value = value; meter.setAttribute('aria-label',label);
        row.append(meter); stats.append(row);
      }
      copy.append(stats);
    }
    if (found) {
      card.onclick = () => {
        if (lineup.has(train.id)) lineup.delete(train.id);
        else if (lineup.size < 4) lineup.add(train.id);
        else { $('selection').textContent = '出走できるのは4車両までです。'; return; }
        renderCollection();
        const newCard = $('cards').querySelector('[data-id="'+train.id+'"]') ?? $('collection-filter');
        newCard.focus({preventScroll:true});
      };
    }
    card.append(art,copy);
    $('cards').append(card);
  }
  $('selection').textContent = lineup.size ? lineup.size + '車両を選択中（2〜4車両）' : '発見した車両から2〜4車両を選ぼう。';
  $('to-race').disabled = lineup.size < 2;
  $('reset-records').disabled = unlocked.size === 0;
}
$('collection-filter').onchange = renderCollection;
$('secret-toggle').onclick = () => {
  previewAll = !previewAll;
  renderCollection();
  if (previewAll) {
    $('collection-filter').focus({preventScroll:true});
    window.scrollTo(0,0);
  }
};
$('to-race').onclick = () => { location.hash = 'race'; };
$('reset-records').onclick = () => {
  $('reset-status').textContent = '';
  $('reset-error').hidden = true;
  $('reset-dialog').showModal();
};
$('reset-cancel').onclick = () => $('reset-dialog').close();
$('reset-confirm').onclick = () => {
  try {
    localStorage.removeItem(saveKey);
  } catch {
    $('reset-error').textContent = '記録を消せませんでした。ブラウザーの保存設定を確認してください。';
    $('reset-error').hidden = false;
    return;
  }
  unlocked.clear();
  lineup.clear();
  showCount();
  renderCollection();
  $('reset-dialog').close();
  $('reset-status').textContent = '発見記録をリセットしました。';
};

window.addEventListener('storage',event => {
  if (event.storageArea !== localStorage || (event.key !== saveKey && event.key !== null)) return;
  try {
    // Read the current value so older queued events cannot restore cleared records.
    const saved = JSON.parse(localStorage.getItem(saveKey) || '[]');
    unlocked.clear();
    if (Array.isArray(saved)) for (const id of saved) if (byId.has(id)) unlocked.add(id);
  } catch { return; }
  let lineupChanged = false;
  for (const id of lineup) {
    if (!unlocked.has(id)) {
      lineup.delete(id);
      lineupChanged = true;
    }
  }
  showCount();
  if (screen === 'collection') renderCollection();
  if (screen === 'race' && lineupChanged) renderRace();
  if (isMinigame(screen)) minigames.syncTrains();
});


let raceFrame = 0;
let lanes = [];
let racePositions = [];
let raceSceneryTime = 0;
let stopSignal = () => {};
function stopRace() {
  cancelAnimationFrame(raceFrame);
  stopSignal();
  stopSignal = () => {};
  $('courses').disabled = false;
  $('start').disabled = lineup.size < 2;
  $('start').hidden = lineup.size < 2;
  $('edit-lineup').hidden = lineup.size >= 2;
}
const selectedTerrain = () => document.querySelector('[name=terrain]:checked').value;
function paintRace(terrain,positions,seconds=raceSceneryTime) {
  racePositions = positions;
  raceSceneryTime = seconds;
  const canvas = $('race-course');
  drawRaceCourse(canvas.getContext('2d'),terrain,lanes,positions,seconds);
}
function renderRace() {
  stopRace();
  $('lanes').replaceChildren();
  $('results').hidden = true;
  $('race-lights').dataset.phase = '0';
  $('start-label').textContent = 'スタート';
  $('race-status').textContent = lineup.size < 2 ? '図鑑で2〜4車両を選ぶと出走できます。' : 'スタートを押して出発！';
  const terrain = selectedTerrain();
  lanes = [...lineup].map((id,index) => {
    const train = byId.get(id);
    const lane = {train,sprite:trainArt(id)};
    const label = make('div');
    label.className = 'race-entry';
    label.style.setProperty('--lane-color',laneColors[index]);
    const badge = make('span',String(index+1));
    badge.className = 'race-number';
    label.append(badge,collectionArt(train,true),make('strong',train.name),make('small',specialty(train)));
    $('lanes').append(label);
    racePortrait(train).then(illustration => {
      lane.illustration = illustration;
      if (screen === 'race' && lanes.includes(lane)) paintRace(selectedTerrain(),racePositions);
    }).catch(() => {});
    return lane;
  });
  $('race-course').setAttribute('aria-label',terrain === 'town'
    ? '町コース。長い直線、立体交差、大きな高速カーブを通って一周'
    : '山コース。山を登り、トンネルを抜けて、田んぼのそばのカーブを通って一周');
  paintRace(terrain,[],0);
}
$('courses').onchange = renderRace;
$('start').onclick = () => {
  if (lanes.length < 2 || $('start').disabled) return;
  const terrain = selectedTerrain();
  const runs = lanes.map(({train}) => simulateRace(train,terrain));
  const order = runs.map(({time},i) => ({train:lanes[i].train,time,number:i+1})).sort((a,b) => a.time - b.time);
  const duration = order.at(-1).time;
  $('start').disabled = true;
  $('start-label').textContent = 'レース中';
  $('courses').disabled = true;
  $('results').hidden = true;
  $('race-status').textContent = 'よーい… 3';
  $('race-status').scrollIntoView({block:'nearest'});
  $('race-lights').dataset.phase = '1';
  paintRace(terrain,[],0);
  const start = performance.now();
  if ($('race-audio').checked) stopSignal = startRaceSound();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const playback = Math.max(1,duration/9);
  function tick(now) {
    const elapsed = (now-start)/1000;
    if (elapsed < 3) {
      const message = 'よーい… ' + Math.ceil(3-elapsed);
      $('race-lights').dataset.phase = String(1+Math.floor(elapsed));
      if ($('race-status').textContent !== message) $('race-status').textContent = message;
    } else {
      const time = (elapsed-3)*playback;
      $('race-lights').dataset.phase = elapsed < 4 ? 'go' : '0';
      if (!reduced || time >= duration) paintRace(terrain,runs.map(run => run.positionAt(time)),elapsed);
      if (time >= duration) {
        $('race-status').textContent = 'ゴール！';
        $('results').replaceChildren(...order.map(({train,time,number},index) => {
          const row = make('li');
          row.append(make('strong',(index+1)+'位　'+number+'号 '+train.name),make('span',time.toFixed(2)+' 秒'));
          return row;
        }));
        $('results').hidden = false;
        $('start-label').textContent = 'もう一度走る';
        stopRace();
        $('results').scrollIntoView({block:'nearest'});
        return;
      }
      const message = elapsed < 4 ? 'ドン！' : 'レース中';
      if ($('race-status').textContent !== message) $('race-status').textContent = message;
    }
    raceFrame = requestAnimationFrame(tick);
  }
  raceFrame = requestAnimationFrame(tick);
};
const minigames = createMinigames(() => trains.filter(train => unlocked.has(train.id)),trainArt,trainConsistArt);
window.addEventListener('hashchange',route);
route();
