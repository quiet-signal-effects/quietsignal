import {createAnimalDelivery} from './animal-delivery.mjs';
import {racePortrait} from './race-portraits.mjs';
import {measureConsist,paintStopScene} from './stop-scene.mjs';

const games = {
  stop: {
    title:'ぴったり停車',
    instructions:'ブレーキをかけて車両の先頭を停止線に合わせよう。3両編成で3回挑戦。何人降りられるかな？',
    progress:'降りられた人数',
  },
  shuttle: {
    title:'お届け運行',
    instructions:'駅を タップ。パソコンは 矢印キーでも うごけるよ！',
    progress:'とどけた どうぶつ',
  },
};
const stopLines = [.76,.67,.82];
const passengersPerTrain = 10;
const brakingRate = 1.1;
const stopRankingKey = 'qr-tetsudo.stop-passengers.v1';
const maxPassengers = stopLines.length * passengersPerTrain;

export function isMinigame(value) {
  return Object.hasOwn(games,value);
}

export function createMinigames(getTrains,trainArt,trainConsistArt) {
  const el = id => document.getElementById('mini-' + id);
  const select = el('train');
  const stage = el('stage');
  const sprite = el('sprite');
  const status = el('status');
  const progress = el('progress');
  const main = el('main');
  const metrics = el('metrics');
  const ranking = el('stop-ranking');
  const rankingList = ranking.querySelector('ol');
  const resetRanking = el('stop-ranking-reset');
  const rankingFeedback = ranking.querySelector('[role=status]');
  const map = el('map');
  const stopCanvas = el('stop-scene');
  const stopContext = stopCanvas.getContext('2d');
  const delivery = createAnimalDelivery({map,sprite,status,progress,main,select,homes:el('homes'),rider:el('rider'),sound:el('sound'),metrics,ranking:el('ranking')});

  let mode, chosenId, animation, run, consist, passengersFrame;
  let active = false;
  let stopScene;
  let last = 0;
  let position = 0;
  let round = 0, unloaded = 0, speed = 0, braking = false;

  function readStopRecords() {
    try {
      const stored = JSON.parse(localStorage.getItem(stopRankingKey));
      if (Array.isArray(stored)) {
        return stored.filter(score => Number.isInteger(score) && score >= 0 && score <= maxPassengers)
          .sort((a,b) => b-a).slice(0,5);
      }
    } catch {}
    return [];
  }

  function showStopRanking(records) {
    rankingList.replaceChildren(...records.map(score => {
      const row = document.createElement('li');
      row.textContent = score + ' / ' + maxPassengers + ' 人';
      return row;
    }));
    resetRanking.disabled = records.length === 0;
  }

  resetRanking.onclick = () => {
    if (!window.confirm('ぴったり停車のランキングをリセットしますか？')) return;
    try {
      localStorage.removeItem(stopRankingKey);
    } catch {
      rankingFeedback.textContent = 'きろくを けせませんでした。';
      return;
    }
    showStopRanking([]);
    rankingFeedback.textContent = 'きろくを けしたよ。';
  };

  function stop() {
    cancelAnimationFrame(animation);
    cancelAnimationFrame(passengersFrame);
    active = false;
    select.disabled = false;
    main.disabled = false;
    delivery.stop();
  }

  function paintStop(line = stopLines[Math.min(round,stopLines.length-1)],count = 0,walk = 0) {
    stopScene = [line,count,walk];
    if (consist) paintStopScene(stopContext,consist,position,...stopScene);
  }

  function reset() {
    stop();
    run = getTrains().find(train => train.id === select.value);
    round = unloaded = speed = position = 0;
    braking = false;
    const shuttle = mode === 'shuttle';
    map.hidden = !shuttle || !run;
    stopCanvas.hidden = shuttle || !run;
    sprite.hidden = !shuttle || !run;
    if (!shuttle) paintStop();
    delivery.reset(shuttle && Boolean(run));
    ranking.hidden = shuttle;
    rankingFeedback.textContent = '';
    if (!shuttle) {
      showStopRanking(readStopRecords());
      progress.max = maxPassengers;
      progress.value = 0;
      showSpeed();
    }
    main.hidden = !run;
    el('find').hidden = Boolean(run);
    for (const name of ['picker','stage','progress-label']) el(name).hidden = !run;
    metrics.hidden = !run;
    el('sound').hidden = !shuttle || !run || !(window.AudioContext || window.webkitAudioContext);
    status.textContent = run ? 'スタートを押して出発！' : 'QRで車両を1両見つけると遊べます。';
    main.textContent = 'スタート';
  }

  function syncTrains(force = false) {
    const available = getTrains();
    if (!force && available.length === select.options.length && available.every((t,i) => t.id === select.options[i].value)) return;
    select.replaceChildren(...available.map(train => new Option(train.name,train.id)));
    if (available.some(train => train.id === chosenId)) select.value = chosenId;
    selectTrain();
  }

  function show(game) {
    mode = game;
    const settings = games[mode];
    el('title').textContent = settings.title;
    el('instructions').textContent = settings.instructions;
    el('progress-caption').textContent = settings.progress;
    stage.dataset.game = mode;
    syncTrains(true);
  }

  function selectTrain(keepRounds = false) {
    chosenId = select.value;
    consist = mode === 'stop' && chosenId ? measureConsist(trainConsistArt(chosenId)) : null;
    sprite.replaceChildren(...(mode === 'shuttle' && chosenId ? [trainArt(chosenId)] : []));
    if (keepRounds && mode === 'stop' && round > 0 && round < stopLines.length) {
      run = getTrains().find(train => train.id === chosenId);
      position = 0;
      cancelAnimationFrame(passengersFrame);
      paintStop();
      showSpeed();
    } else reset();

    if (mode === 'stop' && run) {
      const selected = run;
      const placeholder = consist;
      racePortrait(selected).then(portrait => {
        if (mode !== 'stop' || consist !== placeholder) return;
        consist = measureConsist(trainConsistArt(selected.id,portrait));
        paintStop(...stopScene);
      }).catch(() => {});
    }
  }
  select.onchange = () => selectTrain(true);

  function disembark(line,count) {
    const duration = 540 + count*55;
    if (!count || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paintStop(line,count,duration);
      return;
    }
    const began = performance.now();
    function step(now) {
      const elapsed = now-began;
      paintStop(line,count,elapsed);
      if (elapsed < duration) passengersFrame = requestAnimationFrame(step);
    }
    passengersFrame = requestAnimationFrame(step);
  }

  function showSpeed() {
    const displayedRound = active ? round + 1 : Math.max(1,round);
    const text = '速さ ' + Math.round(speed*115) + ' km/h　・　' + displayedRound + ' / ' + stopLines.length + ' 回目';
    if (metrics.textContent !== text) metrics.textContent = text;
  }

  function finishStop() {
    stop();
    const gap = position - stopLines[round];
    const distance = Math.abs(gap);
    const missed = Math.min(passengersPerTrain,Math.ceil(Math.max(0,distance-.012)/.021));
    const count = passengersPerTrain - missed;
    unloaded += count;
    disembark(stopLines[round],count);
    round++;
    speed = 0;
    progress.value = unloaded;
    showSpeed();
    const reason = missed === 0 ? 'ぴったり！' : gap > 0 ? '停止線を通りすぎたよ。' : '停止線に届かなかったよ。';
    const finished = round === stopLines.length;
    if (finished) {
      const records = [...readStopRecords(), unloaded].sort((a,b) => b-a).slice(0,5);
      rankingFeedback.textContent = '';
      try {
        localStorage.setItem(stopRankingKey,JSON.stringify(records));
      } catch {
        rankingFeedback.textContent = 'きろくを ほぞんできませんでした。';
      }
      showStopRanking(records);
      ranking.open = true;
    }
    const total = finished ? ' 合計 ' + unloaded + ' / ' + maxPassengers + ' 人。' : '';
    status.textContent = reason + ' ' + count + ' / 10 人が降りられたよ。' + total;
    main.hidden = false;
    main.textContent = finished ? 'もう一度' : '次の車両へ';
  }

  function tickStop(dt) {
    const cruise = .28 + run.v*.011;
    const acceleration = .36 + run.a*.045;
    const change = braking ? -brakingRate : acceleration;
    const nextSpeed = Math.min(cruise,Math.max(0,speed + change*dt));
    const movingTime = braking ? Math.min(dt,speed/brakingRate) : dt;
    position += (speed + nextSpeed) * movingTime / 2;
    speed = nextSpeed;
    paintStop();
    showSpeed();
    if ((braking && speed === 0) || position >= 1.12) finishStop();
  }

  function tick(now) {
    if (!active) return;
    const dt = Math.min(.05,Math.max(0,(now-last)/1000));
    last = now;
    tickStop(dt);
    if (active) animation = requestAnimationFrame(tick);
  }

  main.onclick = () => {
    if (!run) return;
    if (mode === 'shuttle') {
      delivery.start();
      return;
    }
    if (active) {
      if (!braking) {
        braking = true;
        main.disabled = true;
        main.textContent = 'ブレーキ中';
        status.textContent = '停止線のどこで止まるかな？';
      }
      return;
    }
    if (round === stopLines.length) reset();
    active = true;
    select.disabled = true;
    cancelAnimationFrame(passengersFrame);
    position = 0;
    speed = .20;
    braking = false;
    paintStop();
    showSpeed();
    main.textContent = 'ブレーキ';
    status.textContent = (round + 1) + ' / 3 回目。先頭を停止線に合わせよう！';
    last = performance.now();
    animation = requestAnimationFrame(tick);
  };
  return {show,stop,syncTrains};
}
