const profiles = {
  town: {
    distance:800,
    points:[[490,342],[565,342],[610,342],[648,287],[627,211],[568,194],[554,116],[490,93],[432,138],[321,217],[221,307],[128,333],[65,279],[88,209],[151,196],[167,131],[230,137],[321,217],[344,302],[374,342]],
  },
  mountain: {
    distance:700,
    points:[[158,314],[227,311],[322,269],[251,233],[119,222],[90,183],[187,164],[238,106],[332,147],[392,75],[476,57],[552,102],[598,181],[548,243],[610,317],[557,365],[488,326],[417,376],[338,338],[259,388],[177,382],[115,371]],
  },
};
const width = 720, height = 440;
export const laneColors = ['#ad392f','#204f9b','#17613b','#78418a'];

export function specialty(train) {
  if (['locomotive','dieselLocomotive'].includes(train.profile)) return '坂道が得意';
  if (['bullet','highSpeed','express','maglev'].includes(train.profile)) return '直線が得意';
  if (['electric','tram','mono'].includes(train.profile)) return 'カーブが得意';
  return 'バランス型';
}

function performanceFor(train,segment) {
  const type = specialty(train);
  if (segment === 'straight' || segment === 'bridge') {
    return type === '直線が得意' ? [train.a*1.13,train.v*1.16] : [train.a,train.v];
  }
  if (segment === 'sweeper') return [train.a*.95,train.v*.93];
  if (segment === 'curve') {
    if (type === 'カーブが得意') return [train.a*1.12,Math.max(26,train.v*1.14)];
    if (type === '坂道が得意') return [train.a*.88,Math.min(23,train.v)];
    return [train.a*.79,Math.min(train.v,19)];
  }
  if (type === '坂道が得意') return [train.a*1.7,train.v*1.36];
  return [train.a*.47,Math.min(train.v*.73,17)];
}

const step = .025;

export function simulateRace(train,course) {
  const {sections,distance} = profiles[course];
  const samples = [0];
  let position = 0, speed = 0, segment = 0;
  while (position < distance) {
    if (position >= sections[segment][0]*distance && segment < sections.length-1) segment++;
    const [acceleration,limit] = performanceFor(train,sections[segment][1]);
    const nextSpeed = speed > limit ? Math.max(limit,speed-13*step) : Math.min(limit,speed+acceleration*step);
    position += (speed+nextSpeed)*step/2;
    speed = nextSpeed;
    samples.push(position/distance);
  }
  const i = samples.length-1;
  const time = step*(i-1+(1-samples[i-1])/(samples[i]-samples[i-1]));
  return {time,positionAt(seconds) {
    if (seconds >= time) return 1;
    const index = Math.max(0,seconds/step);
    const left = Math.floor(index);
    return samples[left]+(samples[left+1]-samples[left])*(index-left);
  }};
}

function spline(points) {
  const out = [];
  const read = i => points[(i+points.length)%points.length];
  const interpolate = (a,b,c,d,t) => .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
  for (let i=0;i<points.length;i++) {
    const [a,b,c,d] = [read(i-1),read(i),read(i+1),read(i+2)];
    for (let sample=0;sample<24;sample++){
      const t = sample/24;
      out.push([interpolate(a[0],b[0],c[0],d[0],t),b[1] === c[1] ? b[1] : interpolate(a[1],b[1],c[1],d[1],t)]);
    }
  }
  out.push(out[0]);
  let length = 0;
  const lengths = out.map(([x,y],i) => {
    if (i) length += Math.hypot(x-out[i-1][0],y-out[i-1][1]);
    return length;
  });
  return {out,lengths,length};
}

const paths = Object.fromEntries(Object.entries(profiles).map(([key,{points}])=>[key,spline(points)]));
const fractionOf = (course,index) => paths[course].lengths[index*24]/paths[course].length;
const overpass = fractionOf('town',9);
const underpass = fractionOf('town',17);
profiles.town.sections = [
  [fractionOf('town',2),'straight'],
  [fractionOf('town',8),'curve'],
  [fractionOf('town',10),'bridge'],
  [fractionOf('town',12),'sweeper'],
  [fractionOf('town',19),'curve'],
  [1,'straight'],
];
const tunnelFrom = fractionOf('mountain',11)-.015;
const tunnelTo = fractionOf('mountain',12)+.012;
profiles.mountain.sections = [
  [fractionOf('mountain',4),'curve'],
  [fractionOf('mountain',7),'grade'],
  [fractionOf('mountain',9),'curve'],
  [tunnelFrom,'grade'],
  [tunnelTo,'tunnel'],
  [fractionOf('mountain',15),'curve'],
  [1,'curve'],
];
const crossingRoadX = 193;
const townRiver = [508,571];

export function coursePoint(course,fraction,offset=0) {
  const {out,lengths,length} = paths[course];
  const distance = ((fraction%1+1)%1)*length;
  let low=0, high=out.length-1;
  while (high-low>1) {
    const middle = (low+high)>>1;
    if (lengths[middle] > distance) high=middle;
    else low=middle;
  }
  const ratio = (distance-lengths[low])/(lengths[high]-lengths[low]);
  const dx = out[high][0]-out[low][0], dy = out[high][1]-out[low][1];
  const angle = Math.atan2(dy,dx);
  return {
    x:out[low][0]+dx*ratio-Math.sin(angle)*offset,
    y:out[low][1]+dy*ratio+Math.cos(angle)*offset,
    angle,
  };
}

function polygon(ctx,color,points) {
  ctx.fillStyle = color;
  ctx.beginPath();
  points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
  ctx.closePath();
  ctx.fill();
}

function road(ctx,x,y,w,h) {
  ctx.fillStyle = '#b9aaa0';
  ctx.fillRect(x-3,y-3,w+6,h+6);
  ctx.fillStyle = '#686f70';
  ctx.fillRect(x,y,w,h);
  ctx.fillStyle = '#e8daa4';
  if(h>w) for(let at=y+3;at<y+h;at+=18) ctx.fillRect(x+w/2-1,at,2,8);
  else for(let at=x+3;at<x+w;at+=18) ctx.fillRect(at,y+h/2-1,8,2);
}

function car(ctx,x,y,angle,color) {
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(angle);
  ctx.fillStyle='#293634';ctx.fillRect(-8,-5,16,10);
  ctx.fillStyle=color;ctx.fillRect(-7,-4,14,8);
  ctx.fillStyle='#b4ccd0';ctx.fillRect(-3,-3,6,6);
  ctx.fillStyle='#fff3ac';ctx.fillRect(6,-3,2,2);ctx.fillRect(6,1,2,2);
  ctx.restore();
}

function highrise(ctx,x,y,w,h,color) {
  polygon(ctx,'#586b6a',[[x+w,y],[x+w+8,y-7],[x+w+8,y+h-7],[x+w,y+h]]);
  polygon(ctx,'#cbd2bc',[[x,y],[x+8,y-7],[x+w+8,y-7],[x+w,y]]);
  ctx.fillStyle=color;ctx.fillRect(x,y,w,h);
  ctx.fillStyle='#c9e5df';
  for(let a=x+5;a<x+w-5;a+=10) for(let b=y+6;b<y+h-7;b+=10) ctx.fillRect(a,b,5,5);
}

function city(ctx,seconds) {
  ctx.fillStyle='#c8dbc5';ctx.fillRect(0,0,width,height);
  const [riverLeft,riverRight]=townRiver;
  ctx.fillStyle='#80b6c5';ctx.fillRect(riverLeft,0,riverRight-riverLeft,height);
  ctx.strokeStyle='#b2dce0';ctx.lineWidth=3;
  for(let y=0;y<height;y+=18){
    ctx.beginPath();ctx.moveTo(riverLeft+5,y);ctx.lineTo(riverRight-4,y+4);ctx.stroke();
  }
  for(const [x,y,w,h] of [[0,404,720,28],[crossingRoadX-16,0,32,408],[674,0,32,440]]) road(ctx,x,y,w,h);
  for(const [i,[x,y,w,h]] of [
    [17,28,32,74],[59,29,27,49],[103,28,35,63],[227,175,30,68],[273,187,27,43],
    [421,189,29,45],[459,184,25,57],[585,28,31,66],[627,37,27,41],[18,197,29,52],
    [627,340,26,30],[279,16,33,64],
  ].entries()) highrise(ctx,x,y,w,h,['#76979a','#ad877b','#98aaa1','#a49ab1'][i%4]);
  const palette=['#e27258','#f2ad4d','#d6ebdf','#659cc7','#d694a5','#eee1ad'];
  for(let i=0;i<20;i++){
    const sign=i%2===0 ? 1 : -1;
    const distance=((i*72+sign*seconds*(52+i%3*9))%758+758)%758-19;
    if(i<10) car(ctx,distance,411+(i%2)*14,sign>0?0:Math.PI,palette[i%6]);
    else {
      const y=((distance*height/720)+height)%height;
      const x=(i<16 ? crossingRoadX : 690)+(i%2?8:-8);
      car(ctx,x,y,sign*Math.PI/2,palette[i%6]);
    }
  }
}

function hills(ctx) {
  ctx.fillStyle='#c3d8ae';ctx.fillRect(0,0,width,height);
  for (const [color, left, base, crown, right] of [
    ['#a8bf96',-45,206,5,333],
    ['#98b68b',136,237,15,576],
    ['#86a97f',322,258,11,692],
  ]) {
    const middle=(left+right)/2;
    const span=right-left;
    ctx.fillStyle=color;
    ctx.beginPath();
    ctx.moveTo(left,base);
    ctx.bezierCurveTo(left+span*.18,base,left+span*.23,crown,middle,crown);
    ctx.bezierCurveTo(right-span*.23,crown,right-span*.18,base,right,base);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle='#78b5c4';ctx.lineWidth=29;
  ctx.beginPath();
  ctx.moveTo(683,0);ctx.bezierCurveTo(630,90,738,137,677,221);ctx.bezierCurveTo(626,291,712,337,670,440);ctx.stroke();
  ctx.strokeStyle='#b8dfe2';ctx.lineWidth=4;ctx.stroke();
  for (const [x,y,w,h] of [[391,276,53,25],[452,270,56,24],[293,423,50,14],[354,419,50,18],[479,412,54,25],[562,413,56,24]]) {
    polygon(ctx,'#63834b',[[x,y],[x+w,y],[x+w-6,y+h],[x-6,y+h]]);
    polygon(ctx,'#9cc29b',[[x+4,y+4],[x+w-5,y+4],[x+w-10,y+h-4],[x,y+h-4]]);
    ctx.fillStyle='#679651';
    for (let row=y+9;row<y+h-5;row+=8) {
      for (let stem=x+6;stem<x+w-10;stem+=8) ctx.fillRect(stem,row,3,4);
    }
  }
  for(const [x,y,size] of [[64,65,25],[284,213,31],[479,193,40],[131,269,25],[405,266,32],[607,47,24],[34,328,31]]) {
    polygon(ctx,'#788476',[[x-size,y+10],[x-size*.7,y-7],[x-4,y-16],[x+size*.58,y-10],[x+size,y+10]]);
    polygon(ctx,'#a3aea0',[[x-size*.7,y-7],[x-4,y-16],[x+size*.58,y-10],[x+5,y+1]]);
  }
}

function scenery(ctx,course,seconds) {
  if(course==='town') city(ctx,seconds);
  else hills(ctx);
}

function trace(ctx,course,offset,start=0,end=1) {
  ctx.beginPath();
  const count = Math.max(4,Math.ceil((end-start)*220));
  for (let i=0;i<=count;i++) {
    const {x,y}=coursePoint(course,start+(end-start)*i/count,offset);
    if (i===0) ctx.moveTo(x,y);
    else ctx.lineTo(x,y);
  }
}

export function drawRaceCourse(ctx,course,lanes,positions,seconds=0) {
  scenery(ctx,course,seconds);
  const count=Math.max(2,lanes.length);
  const offsets=Array.from({length:count},(_,i)=>(i-(count-1)/2)*15);
  ctx.lineJoin='round';
  const mountainCrossing=fractionOf('mountain',20);
  if(course==='mountain'){
    const {x,y,angle}=coursePoint(course,mountainCrossing);
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    road(ctx,-10,-47,20,94);
    car(ctx,0,36+Math.sin(seconds)*8,-Math.PI/2,'#e6ac60');
    ctx.restore();
  }
  for (const offset of offsets) {
    trace(ctx,course,offset);
    ctx.strokeStyle='#ae9d7f';ctx.lineWidth=11;ctx.stroke();
    ctx.strokeStyle='#4c544a';ctx.lineWidth=5;ctx.stroke();
    ctx.strokeStyle='#e9d6ba';ctx.lineWidth=2;ctx.stroke();
  }
  if(course==='town'){
    const intervals=[];
    let start=null;
    for(let i=0;i<=200;i++){
      const p=i/200;
      const {x}=coursePoint(course,p);
      if (x>=townRiver[0] && x<=townRiver[1] && start===null) start=p;
      else if ((x<townRiver[0] || x>townRiver[1]) && start!==null){intervals.push([start,p]);start=null;}
    }
    for (const [from,to] of intervals) for (const offset of [offsets[0]-8,offsets.at(-1)+8]) {
      trace(ctx,course,offset,from,to);
      ctx.strokeStyle='#426d70';ctx.lineWidth=4;ctx.stroke();
      ctx.beginPath();
      for(let p=from;p+.010<to;p+=.012){
        const a=coursePoint(course,p,offset);
        const b=coursePoint(course,p+.005,offset+(offset<0?-9:9));
        const c=coursePoint(course,p+.010,offset);
        ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);
      }
      ctx.strokeStyle='#537b79';ctx.lineWidth=2;ctx.stroke();
    }
    trace(ctx,course,0,overpass-.042,overpass+.042);
    ctx.lineWidth=count*15+15;ctx.strokeStyle='#78938c';ctx.stroke();
    ctx.lineWidth=count*15+8;ctx.strokeStyle='#c4b493';ctx.stroke();
    for(const offset of offsets) {
      trace(ctx,course,offset,overpass-.042,overpass+.042);
      ctx.lineWidth=5;ctx.strokeStyle='#4c544a';ctx.stroke();
      ctx.lineWidth=2;ctx.strokeStyle='#e9d6ba';ctx.stroke();
    }
  } else {
    for (const [stroke,color] of [[count*15+22,'#657956'],[count*15+5,'#425b4c']]) {
      trace(ctx,course,0,tunnelFrom,tunnelTo);
      ctx.lineWidth=stroke;ctx.strokeStyle=color;ctx.stroke();
    }
  }
  const crossings = course === 'mountain' ? [mountainCrossing] : roadIntersections();
  for(const crossing of crossings) drawCrossing(ctx,course,crossing,offsets.at(-1)+15);
  drawStartFinish(ctx,course,count);
  for (const [i,lane] of lanes.entries()) {
    const p=positions[i] ?? 0;
    if(course==='mountain' && p>=tunnelFrom && p<=tunnelTo || course==='town' && Math.abs(p-underpass)<.028) continue;
    const {x,y,angle}=coursePoint(course,p,offsets[i]);
    const leftward = Math.cos(angle)<0;
    ctx.save();ctx.translate(x,y);
    ctx.rotate(leftward ? angle-Math.sign(angle)*Math.PI : angle);
    if(lane.illustration) {
      if (!leftward) ctx.scale(-1,1);
      const ratio = Math.min(76/lane.illustration.width,40/lane.illustration.height);
      const w = lane.illustration.width*ratio, h = lane.illustration.height*ratio;
      ctx.drawImage(lane.illustration,-w/2,3-h,w,h);
    } else {
      if(leftward) ctx.scale(-1,1);
      ctx.drawImage(lane.sprite,-26,-14,52,20);
    }
    ctx.restore();
    const offset=positions[i] ? 18 : 20+i*13;
    const bx=x-Math.cos(angle)*offset, by=y-Math.sin(angle)*offset-14;
    ctx.fillStyle=laneColors[i];ctx.beginPath();ctx.arc(bx,by,9,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#fffdf0';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#fffdf0';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(String(i+1),bx,by+1);
  }
}

function drawStartFinish(ctx,course,count) {
  const {x,y,angle}=coursePoint(course,0);
  const rows=count*2+2;
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(angle);
  ctx.fillStyle='#233a33';
  ctx.fillRect(-11,-rows*4-1,22,rows*8+2);
  for (let row=0;row<rows;row++) {
    for (let col=0;col<2;col++) {
      ctx.fillStyle=(row+col)%2?'#fff9e7':'#233a33';
      ctx.fillRect(col*9-9,row*8-rows*4,9,8);
    }
  }
  ctx.restore();
  const labelX=course==='town' ? x : 114;
  const labelY=y+(course==='town' ? 48 : 105);
  ctx.fillStyle='#233a33';
  ctx.fillRect(labelX-94,labelY-14,188,28);
  ctx.fillStyle='#fff9e7';
  ctx.font='bold 20px sans-serif';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillText('スタート / ゴール',labelX,labelY+1);
}

function roadIntersections() {
  const result=[];
  for(let i=1;i<=200;i++){
    const from=coursePoint('town',(i-1)/200).x, to=coursePoint('town',i/200).x;
    if((from<crossingRoadX)!==(to<crossingRoadX)) result.push((i-1+(crossingRoadX-from)/(to-from))/200);
  }
  return result;
}

function drawCrossing(ctx,course,p,edge) {
  const {x,y,angle}=coursePoint(course,p);
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(angle);
  for(const [i,side] of [-1,1].entries()) {
    const gy=side*edge;
    ctx.fillStyle='#3c423a';ctx.fillRect(-17,gy-6,5,12);
    ctx.fillStyle='#f8cd55';ctx.fillRect(-17,gy-5,5,4);
    ctx.fillStyle='#2f3630';ctx.fillRect(-14,gy-2,26,5);
    ctx.fillStyle='#edce69';
    for(let vx=-13;vx<12;vx+=8) ctx.fillRect(vx,gy-2,4,5);
    ctx.fillStyle=i ? '#f46754' : '#ed573f';
    ctx.beginPath();ctx.arc(-14,gy-7,3,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
}

export function startRaceSound() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return () => {};
  try {
    const context = new Audio();
    if (context.state === 'suspended') context.resume().catch(() => {});
    const now = context.currentTime+.025;
    for (let cue=0;cue<4;cue++) {
      const start = now+cue;
      const duration = cue === 3 ? .72 : .11;
      const oscillator = context.createOscillator();
      const level = context.createGain();
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(cue === 3 ? 880 : 440,start);
      level.gain.setValueAtTime(.001,start);
      level.gain.exponentialRampToValueAtTime(cue === 3 ? .14 : .10,start+.009);
      level.gain.exponentialRampToValueAtTime(.001,start+duration);
      oscillator.connect(level).connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start+duration+.015);
    }
    return () => context.close().catch(() => {});
  } catch { return () => {}; }
}
