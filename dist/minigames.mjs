const games = {
  cargo: {
    title:'荷物運び',
    instructions:'黄色い駅の枠に車両が入ったら「とめる」！ 3つの駅に荷物を届けよう。',
    progress:'届けた荷物',
  },
  balance: {
    title:'綱渡り',
    instructions:'車両が傾いたら、反対側のボタンを押して綱の真ん中に戻そう。',
    progress:'ゴールまで',
  },
};
const cargoStops = 3;
const cargoZone = [.65,.91];
const crossingTime = 10;

export function isMinigame(value) {
  return Object.hasOwn(games,value);
}

export function createMinigames(getTrains,trainArt) {
  const el = id => document.getElementById('mini-' + id);
  const select = el('train');
  const stage = el('stage');
  const sprite = el('sprite');
  const status = el('status');
  const progress = el('progress');
  const main = el('main');
  const steer = el('steer');
  let mode, chosenId, animation;
  let active = false;
  let stopped = 0, delivered = 0, position = 0, tilt = 0, elapsed = 0, last = 0;

  function stop() {
    cancelAnimationFrame(animation);
    active = false;
    select.disabled = false;
    steer.hidden = true;
  }

  function place() {
    sprite.style.setProperty('--position',String(position));
    sprite.style.setProperty('--tilt',String(tilt));
  }

  function reset() {
    stop();
    stopped = delivered = position = tilt = elapsed = 0;
    place();
    progress.max = mode === 'cargo' ? cargoStops : 1;
    progress.value = 0;
    main.hidden = !select.value;
    el('find').hidden = Boolean(select.value);
    for (const name of ['picker','stage','progress-label']) el(name).hidden = !select.value;
    status.textContent = select.value ? 'スタートを押して出発！' : 'QRで車両を1両見つけると遊べます。';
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

  function selectTrain() {
    chosenId = select.value;
    sprite.replaceChildren(...(chosenId ? [trainArt(chosenId)] : []));
    reset();
  }
  select.onchange = selectTrain;

  function finishCargoStop(hit) {
    stop();
    stopped++;
    if (hit) delivered++;
    progress.value = delivered;
    if (stopped === cargoStops) {
      status.textContent = delivered === cargoStops ? '大成功！ 荷物を3つ届けたよ！' : '運べた荷物は ' + delivered + ' / 3 個！';
      main.textContent = 'もう一度';
      return;
    }
    status.textContent = hit ? '荷物を届けたよ！' : '駅で止まれなかったよ。次の駅へ！';
    main.textContent = '次の駅へ';
  }

  function finishBalance(success) {
    stop();
    main.hidden = false;
    main.textContent = 'もう一度';
    status.textContent = success ? 'ゴール！ 綱を渡りきったよ！' : '綱から外れたよ。もう一度チャレンジ！';
  }

  function tick(now) {
    if (!active) return;
    const dt = Math.min(.05,(now-last)/1000);
    last = now;
    elapsed += dt;
    if (mode === 'cargo') {
      position = Math.min(1,elapsed / (2.65 - stopped*.23));
      place();
      if (position >= 1) { finishCargoStop(false); return; }
    } else {
      const wind = Math.cos(elapsed * .78) * .74 + Math.sin(elapsed * 1.57) * .13;
      tilt = Math.max(-1,Math.min(1,tilt + wind*dt));
      position = Math.min(1,elapsed/crossingTime);
      progress.value = position;
      place();
      if (Math.abs(tilt) >= 1 || position >= 1) {
        finishBalance(Math.abs(tilt) < 1);
        return;
      }
    }
    animation = requestAnimationFrame(tick);
  }

  main.onclick = () => {
    if (!select.value) return;
    if (active && mode === 'cargo') {
      finishCargoStop(position >= cargoZone[0] && position <= cargoZone[1]);
      return;
    }
    if (mode === 'balance' || stopped === cargoStops) reset();
    elapsed = position = tilt = 0;
    place();
    active = true;
    select.disabled = true;
    if (mode === 'cargo') {
      status.textContent = (stopped + 1) + 'つ目の駅へ出発！';
      main.textContent = 'とめる';
    } else {
      status.textContent = 'バランスをとって渡ろう！';
      main.hidden = true;
      steer.hidden = false;
    }
    last = performance.now();
    animation = requestAnimationFrame(tick);
  };

  function steerBy(direction) {
    if (!active || mode !== 'balance') return;
    tilt += direction*.24;
    place();
    if (Math.abs(tilt) >= 1) finishBalance(false);
  }
  el('left').onclick = () => steerBy(-1);
  el('right').onclick = () => steerBy(1);
  document.addEventListener('keydown',event => {
    if (!active || mode !== 'balance' || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    if (!event.repeat) steerBy(event.key === 'ArrowLeft' ? -1 : 1);
  });
  return {show, stop, syncTrains};
}
