const sceneWidth = 600;
const sceneHeight = 228;
const railY = 140;
const startX = 14;
const travel = 561;
const trainWidth = 352;

export function measureConsist(train) {
  const {width,height} = train;
  const pixels = train.getContext('2d').getImageData(0,0,width,height).data;
  let left = width, right = 0, bottom = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (pixels[(y*width+x)*4+3] < 190) continue;
      left = Math.min(left,x);
      right = Math.max(right,x);
      bottom = Math.max(bottom,y);
    }
  }
  const scale = trainWidth/width;
  return {
    train, scale,
    front:right*scale,
    length:(right-left)*scale,
    wheelY:bottom*scale,
  };
}

function person(ctx,x,y) {
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = '#253f35';
  ctx.fillStyle = '#ffdcaf';
  ctx.beginPath();
  ctx.arc(x,y-14,3.3,0,Math.PI*2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x,y-10);
  ctx.lineTo(x,y-4);
  ctx.lineTo(x-4,y+2);
  ctx.moveTo(x,y-4);
  ctx.lineTo(x+4,y+2);
  ctx.moveTo(x-4,y-7);
  ctx.lineTo(x+4,y-9);
  ctx.stroke();
}

export function paintStopScene(ctx,consist,position,line,people=0,walk=0) {
  const stopX = startX+travel*line;
  const nose = startX+travel*position;
  const platformLeft = stopX-consist.length;
  ctx.fillStyle = '#d3eae1';
  ctx.fillRect(0,0,sceneWidth,sceneHeight);
  ctx.fillStyle = '#e7efda';
  ctx.fillRect(0,96,sceneWidth,sceneHeight-96);
  ctx.fillStyle = '#c1af90';
  ctx.fillRect(0,railY-3,sceneWidth,20);
  ctx.fillStyle = '#8d775e';
  for (let x=3; x<sceneWidth; x+=21) ctx.fillRect(x,railY-3,7,20);
  ctx.fillStyle = '#4d5d56';
  ctx.fillRect(0,railY,sceneWidth,3);
  ctx.fillRect(0,railY+11,sceneWidth,3);

  const platformY = railY+19;
  ctx.fillStyle = '#d1cabb';
  ctx.fillRect(platformLeft,platformY,consist.length,31);
  ctx.fillStyle = '#acaa97';
  ctx.fillRect(platformLeft,platformY+28,consist.length,3);
  ctx.fillStyle = '#e7b951';
  ctx.fillRect(platformLeft,platformY,consist.length,6);
  ctx.fillStyle = '#788b79';
  for (const offset of [.18,.54,.88]) {
    ctx.fillRect(platformLeft+offset*consist.length,169,4,23);
  }

  ctx.drawImage(consist.train,nose-consist.front,railY-consist.wheelY,
    trainWidth,consist.train.height*consist.scale);
  ctx.fillStyle = '#b66521';
  ctx.fillRect(stopX-1,80,3,railY-80+3);
  ctx.beginPath();
  ctx.moveTo(stopX-7,78);
  ctx.lineTo(stopX+7,78);
  ctx.lineTo(stopX,88);
  ctx.fill();

  for (let i=0; i<people; i++) {
    const progress = Math.max(0,Math.min(1,(walk-i*55)/530));
    if (!progress) continue;
    const door = nose-consist.length*(.18+(i%3)*.3);
    const lane = Math.floor(i/3);
    const x = door+(lane-1.5)*10*progress;
    person(ctx,x,railY-11+(33+lane*5)*progress);
  }
}
