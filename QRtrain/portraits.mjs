// Viewports into the original 1536 × 1024 illustration.
const originals = {
  e235: [35,108,470,390],
  kiha40: [523,104,480,394],
  hinotori: [1021,110,494,388],
  zero: [159,570,577,390],
  hiro650: [810,519,512,444],
};

const sheets = [
  [2,3,4,5,6,7,8,9,10,11,12,14],
  [15,16,17,18,19,21,22,23,24,25,26,27],
  [28,29,30,31,33,34,35,36,37,38,39,40],
  [41,42,43,44,45,46,48,49,50,51,52,53],
  [54,55,56,57,58,null,60,61,62,63,64,65],
  [66,67,68,69,70,71,72,73,74,75,76,77],
  [78,79,80,81],
];

const portraits = new Map();
for (const [sheet, numbers] of sheets.entries()) {
  for (const [index, number] of numbers.entries()) {
    if (number === null) continue;
    const row = Math.floor(index / 4);
    const left = index % 4 * 384;
    const top = Math.round(row * 1024 / 3);
    const bottom = numbers.length === 4 ? 380 : Math.round((row + 1) * 1024 / 3);
    portraits.set(number, {
      file: 'catalog-' + (sheet + 1) + '.webp',
      crop: [left,top,384,bottom-top],
    });
  }
}

portraits.set(14, {file:'shimakaze.webp',crop:[73,88,1400,862],scale:.91});
portraits.set(62, {file:'vista-car.webp',crop:[70,35,1390,945],scale:.91});
portraits.set(70, {file:'catalog-hokusei.webp',crop:[165,32,1210,965],scale:.94});

for (const [index,number] of [59,82,83,84,85,86,87,88,89].entries()) {
  const row = Math.floor(index / 3);
  const top = Math.round(row * 1024 / 3);
  portraits.set(number, {
    file:'catalog-expansion.webp',
    crop:[index % 3 * 512,top,512,Math.round((row + 1) * 1024 / 3)-top],
  });
}

portraits.set(90, {file:'catalog-locomotives.webp',crop:[0,190,768,644]});
portraits.set(91, {file:'catalog-locomotives.webp',crop:[768,190,768,644]});

for (let index = 0; index < 6; index++) {
  portraits.set(92 + index, {
    file:'catalog-international.webp',
    crop:[index % 3 * 512,Math.floor(index/3)*512+40,512,432],
  });
}

for (let index = 0; index < 5; index++) {
  portraits.set(98 + index, {
    file:'catalog-tourism.webp',
    crop:[index % 3 * 512,Math.floor(index/3)*512+40,512,432],
  });
}

portraits.set(103, {file:'catalog-joban.webp',crop:[0,282,768,580]});
portraits.set(104, {file:'catalog-joban.webp',crop:[768,282,768,580]});

portraits.set(105, {file:'catalog-first-locomotive.webp',crop:[0,0,1536,1024],scale:.94});

portraits.set(106, {file:'catalog-enshu-panorama.webp',crop:[0,222,768,656]});
portraits.set(107, {file:'catalog-regional.webp',crop:[768,190,768,644]});

portraits.set(108, {file:'catalog-matsusaka.webp',crop:[0,0,1536,1024],scale:.94});

portraits.set(109, {file:'catalog-dr-max.webp',crop:[0,190,768,644]});
portraits.set(110, {file:'catalog-dr-max.webp',crop:[768,190,768,644]});

portraits.set(111, {file:'catalog-enshu-panorama.webp',crop:[768,222,768,656]});

const frameRatio = 384 / 341;

export function portraitFor(train) {
  const original = originals[train.id];
  return original
    ? {file:'starter-trains.png',crop:original,scale:.88}
    : portraits.get(train.number);
}

export function collectionArt(train, lazy = false) {
  return renderPortrait(portraitFor(train),lazy);
}

export function kodamaCoverArt() {
  return renderPortrait({file:'kodama-green.webp',crop:[172,104,1188,803],scale:.89},false);
}

function renderPortrait({file,crop,scale=1},lazy) {
  const [left,top,width,height] = crop;

  const frame = document.createElement('div');
  frame.className = 'train-portrait';
  frame.style.setProperty('--portrait-ratio',frameRatio);
  frame.setAttribute('aria-hidden','true');

  const viewport = document.createElement('div');
  const cropRatio = width / height;
  viewport.className = 'portrait-crop';
  viewport.style.aspectRatio = cropRatio;
  viewport.style.width = 100 * scale * Math.min(1,cropRatio / frameRatio) + '%';

  const img = document.createElement('img');
  img.alt = '';
  img.decoding = 'async';
  if (lazy) img.loading = 'lazy';
  img.src = './images/' + file;
  img.style.width = 1536 / width * 100 + '%';
  img.style.height = 1024 / height * 100 + '%';
  img.style.left = -left / width * 100 + '%';
  img.style.top = -top / height * 100 + '%';
  viewport.append(img);
  frame.append(viewport);
  return frame;
}
