const fullFrame = (width,height) => [0,0,width,height];

export function cameraRegion(width,height,videoBox,guideBox) {
  const scale = Math.min(videoBox.width / width,videoBox.height / height);
  if (!scale || !guideBox.width || !guideBox.height) return fullFrame(width,height);
  const offsetX = videoBox.left + (videoBox.width - width * scale) / 2;
  const offsetY = videoBox.top + (videoBox.height - height * scale) / 2;
  // Keep the QR's white border and tolerate drift around the guide.
  const padding = Math.max(guideBox.width,guideBox.height) * .18;
  const left = Math.max(0,Math.floor((guideBox.left - padding - offsetX) / scale));
  const top = Math.max(0,Math.floor((guideBox.top - padding - offsetY) / scale));
  const right = Math.min(width,Math.ceil((guideBox.right + padding - offsetX) / scale));
  const bottom = Math.min(height,Math.ceil((guideBox.bottom + padding - offsetY) / scale));
  return right > left && bottom > top ? [left,top,right-left,bottom-top] : fullFrame(width,height);
}

export function cameraPasses(width,height,videoBox,guideBox) {
  const guide = cameraRegion(width,height,videoBox,guideBox);
  const full = fullFrame(width,height);
  return [
    {region:guide,maxSize:1700,inversion:'dontInvert'},
    {region:full,maxSize:900,inversion:'dontInvert'},
    {region:guide,maxSize:2200,enhance:true},
    {region:full,maxSize:2000},
  ];
}

export function imagePasses(width,height) {
  const full = fullFrame(width,height);
  const size = Math.max(width,height);
  const passes = [{region:full,maxSize:960}];
  if (size > 960) passes.push({region:full,maxSize:1800});
  if (size > 1800) {
    // Overlap neighboring crops so codes close to a crop boundary retain their borders.
    const tileWidth = Math.ceil(width * .65);
    const tileHeight = Math.ceil(height * .65);
    for (const top of [0,height-tileHeight]) {
      for (const left of [0,width-tileWidth]) {
        passes.push({region:[left,top,tileWidth,tileHeight],maxSize:2100});
      }
    }
  }
  passes.push({region:full,maxSize:2000,enhance:true});
  return passes;
}

function enhanceContrast(data,width,height) {
  const gray = new Uint8Array(width*height);
  const histogram = new Uint32Array(256);
  for (let index=0;index<gray.length;index++) {
    const pixel = index*4;
    const value = (77*data[pixel]+150*data[pixel+1]+29*data[pixel+2]) >> 8;
    gray[index] = value;
    histogram[value]++;
  }
  const tail = gray.length*.005;
  let low=0, high=255;
  for (let sum=0;low<255 && sum+histogram[low]<tail;low++) sum+=histogram[low];
  for (let sum=0;high>0 && sum+histogram[high]<tail;high--) sum+=histogram[high];
  const stretch = Math.min(6,255/Math.max(1,high-low));
  for (let y=1;y<height-1;y++) {
    for (let x=1;x<width-1;x++) {
      const index = y*width+x;
      const value = gray[index];
      const neighbors = gray[index-1]+gray[index+1]+gray[index-width]+gray[index+width];
      const sharpened = (value-low+(value-neighbors/4)*.65)*stretch;
      const pixel = index*4;
      data[pixel] = data[pixel+1] = data[pixel+2] = sharpened;
    }
  }
}

export function createQrDecoder(canvas,readQr) {
  const context = canvas.getContext('2d',{willReadFrequently:true,alpha:false});
  return function decode(source,region,maxSize,inversionAttempts = 'attemptBoth',enhance = false) {
    const [left,top,width,height] = region;
    const scale = Math.min(1,maxSize / Math.max(width,height));
    const pixelWidth = Math.max(1,Math.round(width * scale));
    const pixelHeight = Math.max(1,Math.round(height * scale));
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    context.fillStyle = '#fff';
    context.fillRect(0,0,pixelWidth,pixelHeight);
    context.drawImage(source,left,top,width,height,0,0,pixelWidth,pixelHeight);
    const pixels = context.getImageData(0,0,pixelWidth,pixelHeight);
    if (enhance) enhanceContrast(pixels.data,pixelWidth,pixelHeight);
    return readQr(pixels.data,pixelWidth,pixelHeight,{inversionAttempts});
  };
}
