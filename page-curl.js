const samples = [-1, -2/3, -1/3, 0, 1/3, 2/3, 1];

function clip(rectangle, nx, ny, limit, side) {
 const polygon = [];
 for (let i = 0; i < rectangle.length; i++) {
  const a = rectangle[i], b = rectangle[(i + 1) % rectangle.length];
  const da = (a[0]*nx + a[1]*ny - limit)*side;
  const db = (b[0]*nx + b[1]*ny - limit)*side;
  if (da <= 0) polygon.push(a);
  if ((da < 0 && db > 0) || (da > 0 && db < 0)) {
   const t = da/(da-db);
   polygon.push([a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t]);
  }
 }
 return polygon;
}

const polygon = points => `polygon(${points.map(([x,y])=>`${x.toFixed(2)}px ${y.toFixed(2)}px`).join(',')})`;

export function foldGeometry(width, height, anchor, pull) {
 const direction = anchor.x === 0 ? -1 : 1;
 const travel = Math.max(0,Math.min(2*width,direction*(anchor.x-pull.x)));
 const requestedTilt = anchor.y-pull.y;
 const gap = requestedTilt >= 0 ? height-anchor.y : anchor.y;
 // Preserve the entire sewn edge outside the fold. Its farther end limits
 // the diagonal pull, and that allowance closes as the leaf lands flat.
 const maxTilt = Math.hypot(gap,Math.sqrt(travel*(2*width-travel)))-gap;
 const dy = Math.sign(requestedTilt)*Math.min(Math.abs(requestedTilt),.92*maxTilt);
 const dx = direction*travel;
 const distance = Math.hypot(dx,dy);
 const nx = distance > 0 ? dx/distance : direction;
 const ny = distance > 0 ? dy/distance : 0;
 const crease = (anchor.x-dx/2)*nx+(anchor.y-dy/2)*ny;
 const spineX = direction > 0 ? 0 : width;
 const spineLimit = spineX*nx+Math.max(0,height*ny);
 const radius = 29 + 15*Math.sin(Math.PI*travel/(2*width));
 const bend = Math.max(0,Math.min(radius,distance*.24,crease-spineLimit));
 return {nx,ny,crease,bend,distance};
}

export function createPageCurl(book, source, underneath, reverse, front = source) {
 const bookRect = book.getBoundingClientRect();
 const {left, top, width, height} = source.getBoundingClientRect();
 const sheet = document.createElement('div');
 sheet.className = 'page-curl';
 sheet.inert = true;
 sheet.setAttribute('aria-hidden','true');
 Object.assign(sheet.style, {
  left:`${left-bookRect.left}px`, top:`${top-bookRect.top}px`, width:`${width}px`, height:`${height}px`,
 });
 underneath.classList.add('curl-underneath');
 const shadow = document.createElement('div');
 shadow.className = 'curl-shadow';
 sheet.append(underneath, shadow);

 const pieces = Array.from({length:samples.length+1}, (_,i)=>{
  const back = i > samples.length/2;
  const piece = document.createElement('div');
  piece.className = `curl-piece ${back?'curl-back':'curl-front'}`;
  piece.append((back?reverse:front).cloneNode(true));
  piece.querySelectorAll('[id]').forEach(child=>child.removeAttribute('id'));
  piece.firstElementChild.hidden = false;
  sheet.append(piece);
  return piece;
 });
 const rectangle = [[0,0],[width,0],[width,height],[0,height]];
 source.classList.add('curl-source');
 book.append(sheet);

 function draw(anchor, pull) {
  const {nx,ny,crease,bend,distance} = foldGeometry(width,height,anchor,pull);
  const cuts = samples.map(unit=>unit*bend);
  // Project the rounded fold along its normal. The two flat portions meet the
  // cylinder tangentially. The far side reflects across the constrained crease.
  const curve = unit => bend*(-1+2/Math.PI*Math.sin((unit+1)*Math.PI/2));
  const stops = cuts.map((cut,i)=>[cut,curve(samples[i])]);
  const angle = Math.atan2(nx,-ny)*180/Math.PI;
  const line = Math.abs(nx)*width+Math.abs(ny)*height;
  const light = crease-(nx*width+ny*height)/2+line/2;
  sheet.style.setProperty('--fold-angle',`${angle}deg`);
  sheet.style.setProperty('--fold-light',`${light}px`);
  sheet.style.setProperty('--fold-width',`${bend}px`);

  pieces.forEach((piece,i)=>{
   const start = stops[i-1], end = stops[i];
   let shape = end ? clip(rectangle,nx,ny,crease+end[0],1) : rectangle;
   if (start) shape = clip(shape,nx,ny,crease+start[0],-1);
   piece.hidden = shape.length<3 || (start&&end&&bend<.02) || (!end&&distance<.05);
   if (piece.hidden) return;
   const slope = !start ? 1 : !end ? -1 : (end[1]-start[1])/(end[0]-start[0]);
   const shift = start ? start[1]-slope*start[0]+(1-slope)*crease : 0;
   const skew = (slope-1)*nx*ny;
   piece.style.clipPath = polygon(shape);
   piece.style.transform = `matrix(${1+(slope-1)*nx*nx},${skew},${skew},${1+(slope-1)*ny*ny},${shift*nx},${shift*ny})`;
  });

  const progress = Math.min(1,distance/(2*width));
  const lift = Math.sin(Math.PI*progress);
  const folded = clip(rectangle,nx,ny,crease,-1).map(([x,y])=>{
   const depth = 2*(x*nx+y*ny-crease);
   return [width+x-depth*nx-3-7*lift, y-depth*ny+3+8*lift];
  });
  shadow.hidden = folded.length<3 || distance<1;
  if (!shadow.hidden) {
   shadow.style.setProperty('--shadow-shape',polygon(folded));
   shadow.style.setProperty('--shadow-softness',`${4+9*lift}px`);
   shadow.style.opacity = String(Math.min(.54,distance/90)*(1-.5*progress));
  }
 }

 return {left,top,width,height,draw,remove(){source.classList.remove('curl-source');sheet.remove();}};
}
