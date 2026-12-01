import {catalog} from './catalog.mjs';

const profiles = {
  bullet: ['新幹線', 3.4, 53],
  highSpeed: ['高速鉄道', 3.4, 53],
  express: ['電車', 4.8, 38],
  electric: ['電車', 6.0, 27],
  mono: ['モノレール', 6.9, 20],
  diesel: ['気動車', 4.2, 29],
  tram: ['路面電車', 7.6, 18],
  maglev: ['リニア', 2.8, 62],
  steam: ['SL', 2.9, 22],
  locomotive: ['電気機関車', 4.4, 30],
  dieselLocomotive: ['ディーゼル機関車', 3.9, 27],
};
const starters = {
  1: ['zero',3.1,58,'丸い鼻がトレードマークの初代新幹線。'],
  13: ['hinotori',4.7,42,'深紅のボディが目印の近鉄特急。'],
  20: ['e235',6.6,24,'黄緑の顔で、東京の街をぐるり。'],
  32: ['kiha40',3.8,26,'朱色のボディで、のどかなローカル線へ。'],
  47: ['hiro650',8.2,18,'クリームと緑の、広島を走る路面電車。'],
};

// Give replacement vehicles fresh IDs so their predecessors' saves never unlock them.
const replacementIds = {55:'ef210',56:'eh500',59:'aoniyoshi'};
const catalogId = number => starters[number]?.[0] ?? replacementIds[number] ?? 'train-' + number;
export const trains = catalog.flatMap((entry, index) => {
  if (!entry) return [];
  const [name, company, profile, body, stripe, retired] = entry;
  const number = index + 1;
  const [type, acceleration, speed] = profiles[profile];
  const [id,a,v,info] = starters[number] ?? [
    catalogId(number), acceleration + (number % 7 - 3) * 0.16, speed + (number % 9 - 4) * 0.75, company,
  ];
  return [{id, number, name, company, profile, body, stripe, type, status: retired ? '引退' : '現役', a, v, info, starter: Boolean(starters[number])}];
});
export const byId = new Map(trains.map(train => [train.id, train]));
// Permanent QR slots in catalog number order. Future entries use dedicated codes.
const everydaySlots = Object.freeze(Array.from({length:81}, (_, index) => catalogId(index + 1)));
// 06–81 were reserved in version 1. The four vacated starter numbers
// supply codes for catalog numbers 02–05 while preserving that namespace.
const reassignedSlots = {13:2, 20:3, 32:4, 47:5};
const byNumber = new Map(trains.map(train => [train.number, train.id]));
const officialSlots = new Map();
for (let slot = 6; slot <= catalog.length; slot++) {
  const id = byNumber.get(reassignedSlots[slot] ?? slot);
  if (id) officialSlots.set(String(slot).padStart(2,'0'),id);
}
export const expansionCode = /^QR-TETSUDO:V1:(0[6-9]|[1-8][0-9]|9[0-9]|10[0-9]|11[01])$/u;

export function codeFor(train) {
  const entry = [...officialSlots].find(([,id]) => id === train.id);
  return entry ? 'QR-TETSUDO:V1:' + entry[0] : null;
}

export function resolvePayload(payload) {
  const reserved = expansionCode.exec(payload);
  if (reserved && reserved[0] === payload) return byId.get(officialSlots.get(reserved[1])) ?? null;
  let hash = 2166136261;
  for (const byte of new TextEncoder().encode(payload)) hash = Math.imul(hash ^ byte, 16777619);
  return byId.get(everydaySlots[(hash >>> 0) % everydaySlots.length]);
}

export function distanceAt(train, time) {
  const ramp = train.v / train.a;
  return time <= ramp ? train.a * time ** 2 / 2 : train.v * (time - ramp / 2);
}

export function finishTime(train, distance) {
  const rampDistance = train.v ** 2 / (2 * train.a);
  return distance <= rampDistance ? Math.sqrt(2 * distance / train.a) : distance / train.v + train.v / (2 * train.a);
}
