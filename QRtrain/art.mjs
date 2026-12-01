import {byId} from './game.mjs';

const shapes = {
  e235: {body:'#e2e7da', stripe:'#9ed043', face:'#abd748', nose:0},
  kiha40: {body:'#ee7849', stripe:'#cc5533', face:'#ef8654', nose:0},
  hinotori: {body:'#b52642', stripe:'#e76162', face:'#d13a4d', nose:24},
  zero: {body:'#fbf9df', stripe:'#3f75b9', face:'#fbf9df', nose:36},
  hiro650: {body:'#f5dca1', stripe:'#53925e', face:'#f1d3a2', nose:0},
  'train-62': {body:'#e69a56', stripe:'#354c65', face:'#e69a56', nose:0},
};
function round(ctx,x,y,w,h,r,color) {
  ctx.fillStyle=color; ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fill();
}
function oval(ctx,x,y,w,h,color) {
  ctx.fillStyle=color; ctx.beginPath(); ctx.ellipse(x,y,w,h,0,0,Math.PI*2); ctx.fill();
}
function drawTrain(ctx, id, x, y, scale) {
  const train = byId.get(id);
  const profile = train.profile;
  const noseByProfile = {bullet:36, highSpeed:36, express:21, maglev:40};
  const {body,stripe,face,nose} = shapes[id] ?? {
    body:train.body, stripe:train.stripe, face:train.body, nose:noseByProfile[profile] ?? 0,
  };
  const ink = '#233f43';
  ctx.save(); ctx.translate(x,y); ctx.scale(scale,scale);
  oval(ctx,113,86,104,7,'#27474938');
  if (profile === 'steam') {
    round(ctx,16,52,191,22,5,ink);
    for (const wheel of [49,96,133,178]) {
      oval(ctx,wheel,73,13,13,ink); oval(ctx,wheel,73,8,8,stripe); oval(ctx,wheel,73,3,3,'#c4b4a1');
    }
    round(ctx,27,13,57,49,7,ink); round(ctx,31,17,49,41,5,body);
    round(ctx,19,9,68,9,4,ink); round(ctx,44,23,26,18,4,'#a5c7c0');
    round(ctx,77,30,120,31,12,ink); round(ctx,79,34,113,23,9,body);
    round(ctx,166,14,14,23,3,ink); round(ctx,160,13,27,7,3,ink);
    round(ctx,22,59,180,6,3,stripe); oval(ctx,195,34,5,5,'#ffeba3');
    ctx.restore();
    return;
  }
  if (profile === 'mono') round(ctx,28,74,162,7,3,'#686752');
  for (const wheel of profile === 'maglev' || profile === 'mono' ? [] : [39,72,148,177]) {
    oval(ctx,wheel,75,12,12,ink); oval(ctx,wheel,75,5,5,'#758781');
  }
  round(ctx,13,9,191,67,17,ink);
  round(ctx,17,13,183,59,13,body);
  if (nose) {
    ctx.fillStyle = ink; ctx.beginPath(); ctx.moveTo(165,9); ctx.lineTo(186,9); ctx.quadraticCurveTo(202,9,207,32); ctx.quadraticCurveTo(216,41,201+nose/2,59); ctx.quadraticCurveTo(208+nose,76,189,76); ctx.lineTo(147,76); ctx.closePath(); ctx.fill();
    ctx.fillStyle = face; ctx.beginPath(); ctx.moveTo(165,13); ctx.lineTo(185,13); ctx.quadraticCurveTo(200,13,204,35); ctx.quadraticCurveTo(209,41,198+nose/2,61); ctx.quadraticCurveTo(203+nose,72,189,72); ctx.lineTo(147,72); ctx.closePath(); ctx.fill();
  } else {
    round(ctx,149,13,51,59,14,face);
  }
  round(ctx,17,53,nose?188:183,11,3,stripe);
  if (id==='hiro650') round(ctx,17,58,183,14,5,stripe);
  const sideWindows = profile === 'locomotive' ? [26,119] : [26,57,88,119];
  for (const window of sideWindows) {
    round(ctx,window,25,24,22,4,ink);
    round(ctx,window+3,28,18,6,2,'#98c7bf');
  }
  round(ctx,154,20,nose?47:41,25,7,ink);
  round(ctx,157,23,nose?39:35,7,3,'#9ac8c1');
  if (id==='e235') round(ctx,166,16,20,5,2,'#345854');
  if (profile==='locomotive') {
    for (let x=60;x<108;x+=7) round(ctx,x,26,3,13,1,ink);
    if (id==='eh500') round(ctx,103,13,4,59,1,ink);
  }
  if (profile==='tram' || profile==='locomotive') {
    ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(85,10);ctx.lineTo(97,0);ctx.lineTo(111,10);ctx.stroke();
  }
  const lampX = nose ? 208 : 186;
  oval(ctx,lampX-13,56,4,4,'#ffedaf'); oval(ctx,lampX+1,56,4,4,'#ffedaf');
  ctx.restore();
}
export function trainArt(id, resolution = 2.06) {
  const canvas=document.createElement('canvas');
  canvas.width=Math.round(233 * resolution); canvas.height=Math.round(92 * resolution); canvas.setAttribute('aria-hidden','true');
  drawTrain(canvas.getContext('2d'),id,2 * resolution,2 * resolution,resolution);
  return canvas;
}

function drawCoupledCar(ctx,train,x,rear) {
  const ink = '#233f43';
  ctx.save();
  ctx.translate(x,0);
  for (const wheel of [24,116]) {
    oval(ctx,wheel,75,10,10,ink);
    oval(ctx,wheel,75,4,4,'#758781');
  }
  round(ctx,5,10,140,64,rear?14:8,ink);
  round(ctx,9,14,132,56,rear?11:6,train.body);
  round(ctx,9,53,132,10,2,train.stripe);
  for (const window of [15,39,63,87,111]) {
    round(ctx,window,25,18,21,3,ink);
    round(ctx,window+3,28,12,5,1,'#98c7bf');
  }
  if (rear) oval(ctx,15,59,3,3,'#ec755d');
  round(ctx,141,47,19,16,2,ink);
  ctx.restore();
}

export function trainConsistArt(id,portrait) {
  const train = byId.get(id);
  const canvas = document.createElement('canvas');
  canvas.className = 'consist';
  canvas.width = 1090;
  canvas.height = 184;
  canvas.setAttribute('aria-hidden','true');
  const ctx = canvas.getContext('2d');
  ctx.scale(2,2);
  drawCoupledCar(ctx,train,0,true);
  drawCoupledCar(ctx,train,160,false);
  if (portrait) {
    const scale = Math.min(221/portrait.width,80/portrait.height);
    const width = portrait.width*scale;
    const height = portrait.height*scale;
    ctx.translate(320+width,0);
    ctx.scale(-1,1);
    ctx.drawImage(portrait,0,86-height,width,height);
  } else {
    drawTrain(ctx,id,305,0,1);
  }
  return canvas;
}
