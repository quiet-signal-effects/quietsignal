import {portraitFor} from './portraits.mjs';

const cache = new Map();
const sheets = new Map();

function loadSheet(file) {
  if (!sheets.has(file)) {
    const image = new Image();
    image.src = './images/'+file;
    sheets.set(file,image.decode().then(() => image));
  }
  return sheets.get(file);
}

export function racePortrait(train) {
  if (!cache.has(train.id)) cache.set(train.id,prepare(train));
  return cache.get(train.id);
}

async function prepare(train) {
  const {file,crop} = portraitFor(train);
  return cutoutPortrait(await loadSheet(file),crop);
}

export function cutoutPortrait(image,crop) {
  const canvas = document.createElement('canvas');
  const width = canvas.width = 156;
  const height = canvas.height = Math.round(width*crop[3]/crop[2]);
  const ctx = canvas.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(image,...crop,0,0,width,height);
  const pixels = ctx.getImageData(0,0,width,height);
  const {data} = pixels;
  const queue = [];
  function remove(index) {
    if (data[index*4+3]===0) return;
    const [r,g,b] = data.subarray(index*4,index*4+3);
    // The portrait sheets share warm, pale paper. Remove only paper reached from an edge.
    if (r<204 || g<188 || b<164 || r-g>32 || g-b>35 || b>g+9) return;
    data[index*4+3]=0;
    queue.push(index);
  }
  for (let x=0;x<width;x++) {remove(x);remove((height-1)*width+x);}
  for (let y=0;y<height;y++) {remove(y*width);remove(y*width+width-1);}
  for(let i=0;i<queue.length;i++){
    const index=queue[i],x=index%width;
    if(x>0) remove(index-1);
    if(x<width-1) remove(index+1);
    if(index>=width) remove(index-width);
    if(index+width<width*height) remove(index+width);
  }
  ctx.putImageData(pixels,0,0);
  let left=width,right=-1,top=height,bottom=-1;
  for(let y=0;y<height;y++) for(let x=0;x<width;x++) {
    if (!data[(y*width+x)*4+3]) continue;
    left=Math.min(left,x);right=Math.max(right,x);
    top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  if(right<left) throw new Error('Missing train illustration');
  const fitted=document.createElement('canvas');
  fitted.width=right-left+1;fitted.height=bottom-top+1;
  fitted.getContext('2d').drawImage(canvas,left,top,fitted.width,fitted.height,0,0,fitted.width,fitted.height);
  return fitted;
}
