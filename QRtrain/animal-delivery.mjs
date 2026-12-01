const center = 4;
const radius = 38;
const ringAngles = [[0,-150],[9,-120],[1,-90],[2,-60],[10,-30],[5,0],[8,30],[11,60],[7,90],[6,120],[12,150],[3,180]];
const ring = ringAngles.map(([id]) => id);
const angles = new Map(ringAngles.map(([id,degrees]) => [id,degrees*Math.PI/180]));
const names = ['はな駅','きた駅','もり駅','にし駅','まんなか駅','ひがし駅','かわ駅','みなみ駅','そら駅','あおば駅','いずみ駅','こもれび駅','つき駅','きたなか駅','みなみなか駅'];
const loopTracks = ring.map((id,index) => [id,ring[(index+1)%ring.length]]);

function onRing(angle) {
  return {x:50+radius*Math.cos(angle),y:50+radius*Math.sin(angle)};
}

const stations = names.map((name,id) => ({
  name,...(angles.has(id) ? onRing(angles.get(id)) : {x:50,y:50+(id === 13 ? -radius/2 : id === 14 ? radius/2 : 0)}),
}));
const crossTracks = [[1,13],[13,4],[4,14],[14,7],[3,4],[4,5]];
const tracks = [...loopTracks,...crossTracks];
const animals = [
  {name:'うさぎ',picture:'🐰',home:0},
  {name:'ぞう',picture:'🐘',home:1},
  {name:'ねこ',picture:'🐱',home:2},
  {name:'くま',picture:'🐻',home:6},
  {name:'ペンギン',picture:'🐧',home:7},
  {name:'きりん',picture:'🦒',home:8},
];
const goal = 3;
const maxOnboard = 2;
const rankingKey = 'qr-tetsudo.delivery-station-count.v1';
const arrowDirections = new Map([
  ['ArrowUp',[0,-1]],['ArrowDown',[0,1]],['ArrowLeft',[-1,0]],['ArrowRight',[1,0]],
]);

function shuffle(items) {
  const ordered = [...items];
  for (let index=ordered.length-1;index>0;index--) {
    const swap = Math.floor(Math.random()*(index+1));
    [ordered[index],ordered[swap]] = [ordered[swap],ordered[index]];
  }
  return ordered;
}

export function createAnimalDelivery({map,sprite,homes,rider,progress,status,main,select,sound,metrics,ranking}) {
  let frame, passengers = [], location = center, delivered = 0, visits = 0, phase = 'idle';
  let records = [];
  const clearRanking = ranking.querySelector('#mini-ranking-reset');
  const rankingFeedback = ranking.querySelector('#mini-ranking-feedback');
  const token = document.createElement('span');
  token.className = 'animal-token';
  token.hidden = true;
  let audio, muted = false;
  const Audio = window.AudioContext || window.webkitAudioContext;
  sound.hidden = !Audio;

  const buttons = stations.map(({name,x,y},id) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'animal-station';
    button.dataset.label = angles.has(id) ? (y < 49 ? 'above' : 'below') : 'side';
    button.dataset.station = id;
    button.style.setProperty('--station-x',x+'%');
    button.style.setProperty('--station-y',y+'%');
    const symbols = document.createElement('span');
    symbols.className = 'station-symbols';
    const home = document.createElement('span');
    home.className = 'station-home';
    home.setAttribute('aria-hidden','true');
    const waiting = document.createElement('span');
    waiting.className = 'station-waiting';
    waiting.setAttribute('aria-hidden','true');
    const label = document.createElement('small');
    label.textContent = name;
    symbols.append(home,waiting);
    button.append(symbols,label);
    button.onclick = () => move(id);
    homes.append(button);
    return {button,home,waiting};
  });

  function drawMap() {
    const ctx = map.getContext('2d');
    const x = value => value*map.width/100;
    const y = value => value*map.height/100;
    ctx.clearRect(0,0,map.width,map.height);
    ctx.lineCap = 'round';
    function drawTracks(edges,color) {
      ctx.beginPath();
      for (const [from,to] of edges) {
        const a = stations[from], b = stations[to];
        ctx.moveTo(x(a.x),y(a.y));
        ctx.lineTo(x(b.x),y(b.y));
      }
      ctx.lineWidth = 14;
      ctx.strokeStyle = '#536052';
      ctx.stroke();
      ctx.lineWidth = 7;
      ctx.strokeStyle = color;
      ctx.stroke();
    }
    ctx.beginPath();
    for (let angle=0;angle<2*Math.PI;angle+=.105) {
      const dx = Math.cos(angle), dy = Math.sin(angle);
      ctx.moveTo(x(50+dx*(radius-2)),y(50+dy*(radius-2)));
      ctx.lineTo(x(50+dx*(radius+2)),y(50+dy*(radius+2)));
    }
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#947b58';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x(50),y(50),x(radius),0,Math.PI*2);
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#536052';
    ctx.stroke();
    ctx.lineWidth = 7;
    ctx.strokeStyle = '#e8bb6f';
    ctx.stroke();
    drawTracks(crossTracks,'#a3d2c3');
  }

  function place(x,y,returning = false) {
    sprite.style.setProperty('--route-x',x+'%');
    sprite.style.setProperty('--route-y',y+'%');
    sprite.classList.toggle('returning',returning);
  }

  function adjacent(id) {
    return tracks.some(([from,to]) => from === location && to === id || to === location && from === id);
  }

  function updateMap() {
    for (const [id,{button,home,waiting}] of buttons.entries()) {
      const animal = animals.find(item => item.home === id);
      const arrived = passengers.some(item => item.home === id && item.state === 'home');
      const pickup = passengers.find(item => item.pickup === id && item.state === 'waiting');
      home.hidden = !animal;
      home.textContent = animal?.picture || '';
      home.classList.toggle('arrived',arrived);
      waiting.hidden = !pickup;
      waiting.textContent = pickup?.picture || '';
      const label = [stations[id].name];
      if (animal) label.push(animal.name+'のおうち');
      if (pickup) label.push(pickup.name+'が待っています');
      if (id === location) label.push('現在地');
      button.setAttribute('aria-label',label.join('、'));
      if (id === location) button.setAttribute('aria-current','location');
      else button.removeAttribute('aria-current');
      button.classList.toggle('has-symbol',Boolean(animal || pickup));
      button.disabled = phase !== 'choosing' || !adjacent(id);
    }
  }

  function silence() {
    if (audio?.state === 'running') audio.suspend().catch(() => {});
  }

  sound.onclick = () => {
    muted = !muted;
    sound.setAttribute('aria-pressed',String(!muted));
    sound.textContent = muted ? '音 オフ' : '音 オン';
    if (muted) silence();
  };

  function railSound(duration) {
    if (!Audio || muted) return;
    try {
      audio ??= new Audio();
      if (audio.state === 'suspended') audio.resume().catch(() => {});
      const now = audio.currentTime;
      for (let beat=.02;beat<duration;beat+=.31) {
        for (const [delay,frequency] of [[0,112],[.085,84]]) {
          const start = now+beat+delay;
          const oscillator = audio.createOscillator();
          const volume = audio.createGain();
          oscillator.type = 'triangle';
          oscillator.frequency.setValueAtTime(frequency,start);
          oscillator.frequency.exponentialRampToValueAtTime(frequency*.69,start+.065);
          volume.gain.setValueAtTime(.001,start);
          volume.gain.exponentialRampToValueAtTime(.12,start+.009);
          volume.gain.exponentialRampToValueAtTime(.001,start+.075);
          oscillator.connect(volume).connect(audio.destination);
          oscillator.start(start);
          oscillator.stop(start+.08);
        }
      }
    } catch {}
  }

  function stop() {
    cancelAnimationFrame(frame);
    phase = 'idle';
    sprite.classList.remove('rolling');
    token.hidden = true;
    updateMap();
  }

  function readRecords() {
    try {
      const saved = JSON.parse(localStorage.getItem(rankingKey) ?? 'null');
      if (Array.isArray(saved)) return saved.filter(n => Number.isSafeInteger(n) && n > 0).sort((a,b) => a-b).slice(0,5);
    } catch {}
    return records;
  }

  function showRanking() {
    const list = ranking.querySelector('ol');
    list.replaceChildren(...records.map(n => {
      const row = document.createElement('li');
      row.textContent = n+'回';
      return row;
    }));
    ranking.querySelector('p').hidden = records.length > 0;
    clearRanking.disabled = records.length === 0;
  }

  clearRanking.onclick = () => {
    if (!window.confirm('駅の回数 ベスト5を消しますか？')) return;
    try {
      localStorage.removeItem(rankingKey);
    } catch {
      rankingFeedback.textContent = 'きろくを けせませんでした。';
      return;
    }
    records = [];
    showRanking();
    rankingFeedback.textContent = 'きろくを けしたよ。';
  };

  function updateCount() {
    metrics.textContent = '駅に ついた回数　'+visits+'回';
  }

  function reset(available) {
    passengers = [];
    delivered = visits = 0;
    location = center;
    stop();
    progress.max = goal;
    progress.value = 0;
    rider.hidden = true;
    homes.hidden = !available;
    ranking.hidden = !available;
    ranking.open = false;
    rankingFeedback.textContent = '';
    if (available) {
      records = readRecords();
      showRanking();
      updateCount();
      sprite.append(token);
      drawMap();
      const point = stations[location];
      place(point.x,point.y);
    }
  }

  function showStation(message) {
    const onboard = passengers.filter(animal => animal.state === 'aboard');
    const pictures = onboard.map(animal => animal.picture).join('');
    token.textContent = pictures;
    token.hidden = !pictures;
    rider.hidden = false;
    rider.firstElementChild.textContent = pictures || '🚉';
    rider.lastElementChild.textContent = onboard.length
      ? onboard.map(animal => animal.name).join('と')+'が のっているよ'
      : 'どうぶつを むかえにいこう';
    main.hidden = true;
    status.textContent = message || stations[location].name+'。つぎの駅を タップしよう。';
    updateMap();
  }

  function arrive() {
    visits++;
    updateCount();
    const messages = [];
    const drop = passengers.find(animal => animal.home === location && animal.state === 'aboard');
    if (drop) {
      drop.state = 'home';
      progress.value = ++delivered;
      messages.push(drop.name+'が おうちに ついたよ！');
    }
    const pickup = passengers.find(animal => animal.pickup === location && animal.state === 'waiting');
    if (pickup && passengers.filter(animal => animal.state === 'aboard').length < maxOnboard) {
      pickup.state = 'aboard';
      token.classList.remove('boarding');
      void token.offsetWidth;
      token.classList.add('boarding');
      messages.push(pickup.name+'が のったよ！');
    } else if (pickup) messages.push('でんしゃは まんいん。おうち駅で おろそう！');
    if (delivered === goal) {
      stop();
      select.disabled = false;
      rider.hidden = true;
      main.hidden = false;
      main.textContent = 'もういちど';
      records = [...readRecords(),visits].sort((a,b) => a-b).slice(0,5);
      try { localStorage.setItem(rankingKey,JSON.stringify(records)); } catch {}
      showRanking();
      ranking.open = true;
      status.textContent = 'クリア！ '+visits+'回で 3びきとも おうちに ついたよ！';
    } else showStation(messages.join(' '));
  }

  function move(to) {
    if (phase !== 'choosing' || !adjacent(to)) return;
    const from = stations[location], target = stations[to];
    const onLoop = angles.has(location) && angles.has(to);
    const startAngle = angles.get(location);
    const angleChange = onLoop ? (angles.get(to)-startAngle+3*Math.PI)%(2*Math.PI)-Math.PI : 0;
    phase = 'moving';
    main.hidden = true;
    status.textContent = target.name+'へ しゅっぱつ！';
    sprite.classList.add('rolling');
    updateMap();
    const began = performance.now();
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 870;
    railSound((duration || 400)/1000);
    function step(now) {
      const amount = duration ? Math.min(1,Math.max(0,(now-began)/duration)) : 1;
      const point = onLoop ? onRing(startAngle+angleChange*amount) : {
        x:from.x+(target.x-from.x)*amount,
        y:from.y+(target.y-from.y)*amount,
      };
      const leftward = onLoop ? Math.sin(startAngle+angleChange*amount)*angleChange > 0 : target.x < from.x;
      place(point.x,point.y,leftward);
      if (amount < 1) frame = requestAnimationFrame(step);
      else {
        location = to;
        sprite.classList.remove('rolling');
        phase = 'choosing';
        arrive();
      }
    }
    frame = requestAnimationFrame(step);
  }

  function start() {
    if (phase !== 'idle') return;
    reset(true);
    const available = shuffle(ring.filter(id => id < 9));
    passengers = shuffle(animals).slice(0,goal).map(animal => {
      const index = available.findIndex(id => id !== animal.home);
      const [pickup] = available.splice(index,1);
      return {...animal,pickup,state:'waiting'};
    });
    select.disabled = true;
    phase = 'choosing';
    showStation('どうぶつが まつ駅へ しゅっぱつ！');
    buttons.find(({button}) => !button.disabled)?.button.focus({preventScroll:true});
  }

  document.addEventListener('keydown',event => {
    const vector = arrowDirections.get(event.key);
    if (!vector || phase !== 'choosing' || event.defaultPrevented ||
        event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.target.closest?.('input, select, textarea, [contenteditable]')) return;
    event.preventDefault();
    if (event.repeat) return;
    const origin = stations[location];
    let best = -1, alignment = .2;
    for (const [id,station] of stations.entries()) {
      if (!adjacent(id)) continue;
      const dx = station.x-origin.x, dy = station.y-origin.y;
      const score = (dx*vector[0]+dy*vector[1])/Math.hypot(dx,dy);
      if (score <= alignment) continue;
      best = id;
      alignment = score;
    }
    if (best >= 0) move(best);
  });

  return {start,reset,stop};
}
