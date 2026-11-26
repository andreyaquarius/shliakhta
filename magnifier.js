const magnification = 2.4;
const pageSelector = '.index-page,.case-page';
const scrollerSelector = '.index-list,.case-reading';
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function createBookMagnifier({ book, toggle, returnButton, lens, copyPage, onPickUp }) {
 const glass = lens.querySelector('.magnifier-glass');
 const handle = lens.querySelector('.magnifier-handle');
 const restingHandle = toggle.querySelector('.desk-magnifier-handle');
 const restingImage = toggle.querySelector('img');
 const label = toggle.querySelector('.desk-magnifier-label');
 let active = false, placed = false, suppressDeskClick = false;
 let source, copy, sample, position, frame, grip, drawnScrollY;

 function releaseGrip() {
  const held = grip;
  grip = null;
  cancelAnimationFrame(frame);
  toggle.classList.remove('is-grabbed', 'is-drop-target');
  lens.classList.remove('is-grabbed');
  if (held?.target.hasPointerCapture(held.id)) held.target.releasePointerCapture(held.id);
 }

 function hide() {
  releaseGrip();
  lens.hidden = true;
  glass.replaceChildren();
  source = copy = sample = position = null;
  placed = false;
 }

 function pageAt(x, y) {
  return document.elementsFromPoint(x, y).map(element => element.closest(pageSelector))
   .find(element => element && book.contains(element) && !element.inert);
 }

 function paint(page, x, y, mirrored, sampleX = x, sampleY = y) {
  if (source !== page) {
   source = page;
   glass.replaceChildren();
   if (page) {
    copy = copyPage(page);
    copy.inert = true;
    lens.classList.toggle('list-mode', book.classList.contains('list-mode'));
    glass.append(copy);
   }
  }
  lens.hidden = false;
  lens.style.translate = `${x}px ${y}px`;
  lens.classList.toggle('is-mirrored', mirrored);
  lens.classList.toggle('has-page', Boolean(page));
  position = { x, y, mirrored };
  drawnScrollY = scrollY;
  if (!page) { sample = null; return; }

  const rect = page.getBoundingClientRect();
  const radius = glass.clientWidth / 2;
  copy.style.width = `${rect.width}px`;
  copy.style.height = `${rect.height}px`;
  const scroller = page.querySelector(scrollerSelector);
  if (scroller) copy.querySelector(scrollerSelector).scrollTop = scroller.scrollTop;
  copy.style.transform = `translate(${radius - (sampleX - rect.left) * magnification}px, ${radius - (sampleY - rect.top) * magnification}px) scale(${magnification})`;
  sample = { x: sampleX, y: sampleY };
 }

 function pointAt(x, y, touch = false, keepLast = false) {
  const page = pageAt(x, y);
  if (!page) {
   if (!keepLast) hide();
   return;
  }
  lens.hidden = false;
  const radius = glass.clientWidth / 2;
  const viewportWidth = document.documentElement.clientWidth;
  const centerX = clamp(x, radius + 6, viewportWidth - radius - 6);
  const touchY = y >= radius * 2 + 26 ? y - radius - 20 : y + radius + 20;
  const centerY = clamp(touch ? touchY : y, radius + 6, innerHeight - radius - 6);
  paint(page, centerX, centerY, centerX + radius * 3.2 > viewportWidth, x, y);
 }

 function pickUp(event) {
  onPickUp(event);
  active = true;
  returnButton.hidden = false;
  toggle.setAttribute('aria-pressed', 'true');
  label.textContent = 'Покласти сюди';
  book.classList.add('is-magnifying');
 }

 function putDown() {
  if (!active) return;
  active = false;
  returnButton.hidden = true;
  toggle.setAttribute('aria-pressed', 'false');
  label.textContent = 'Взяти лупу';
  book.classList.remove('is-magnifying');
  hide();
 }

 function initialSample() {
  const page = [...book.querySelectorAll(pageSelector)].find(element => {
   const rect = element.getBoundingClientRect();
   return !element.inert && rect.bottom > 0 && rect.top < innerHeight && rect.width > 0;
  });
  if (!page) return;
  const rect = page.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: (Math.max(0, rect.top) + Math.min(innerHeight, rect.bottom)) / 2 };
 }

 function overDesk({ x, y }) {
  const rect = toggle.getBoundingClientRect();
  return x >= rect.left - 10 && x <= rect.right + 10 && y >= rect.top - 10 && y <= rect.bottom + 10;
 }

 function drawGrip() {
  const x = grip.x - grip.offsetX;
  const y = grip.y - grip.offsetY;
  const page = pageAt(x, y);
  toggle.classList.toggle('is-drop-target', overDesk(grip));
  paint(page, x, y, grip.mirrored);
  return page;
 }

 function dragFrame() {
  const edge = 54;
  const speed = (Math.max(0, grip.y - innerHeight + edge) - Math.max(0, edge - grip.y)) * .32;
  if (speed) window.scrollBy({ top: speed, behavior: 'instant' });
  drawGrip();
  if (speed) frame = requestAnimationFrame(dragFrame);
 }

 function grabHandle(event) {
  const target = event.currentTarget;
  const fromDesk = target === restingHandle;
  if (grip || !event.isPrimary || event.button !== 0) return;
  if (fromDesk ? active : !active || !position) return;
  const { clientX: x, clientY: y, pointerId: id } = event;
  grip = { target, id, x, y, startX: x, startY: y, fromDesk };
  target.setPointerCapture(id);
 }

 function dragHandle(event) {
  if (grip?.id !== event.pointerId) return;
  grip.x = event.clientX;
  grip.y = event.clientY;
  if (!grip.started) {
   if (Math.hypot(grip.x - grip.startX, grip.y - grip.startY) < 5) return;
   if (grip.fromDesk) {
    const image = restingImage.getBoundingClientRect();
    pickUp(event);
    suppressDeskClick = true;
    lens.hidden = false;
    // The same point on the handle stays under the pointer as the lens is lifted.
    const liftScale = glass.clientWidth * 2.35 / image.width;
    grip.offsetX = (grip.startX - image.left - image.width * .283) * liftScale;
    grip.offsetY = (grip.startY - image.top - image.height * .386) * liftScale;
    grip.mirrored = false;
   } else {
    grip.offsetX = grip.startX - position.x;
    grip.offsetY = grip.startY - position.y;
    grip.mirrored = position.mirrored;
   }
   grip.started = true;
   lens.classList.add('is-grabbed');
   toggle.classList.add('is-grabbed');
  }
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(dragFrame);
 }

 function dropHandle(event) {
  if (grip?.id !== event.pointerId) return;
  if (!grip.started) { releaseGrip(); return; }
  grip.x = event.clientX;
  grip.y = event.clientY;
  const shouldReturn = overDesk(grip) || !drawGrip();
  releaseGrip();
  if (shouldReturn) putDown();
  else placed = true;
 }

 function cancelGrip(event) {
  if (grip?.id !== event.pointerId) return;
  if (grip.started) putDown();
  else releaseGrip();
 }

 for (const target of [restingHandle, handle]) {
  target.addEventListener('pointerdown', grabHandle);
  target.addEventListener('pointermove', dragHandle);
  target.addEventListener('pointerup', dropHandle);
  target.addEventListener('pointercancel', cancelGrip);
  target.addEventListener('lostpointercapture', cancelGrip);
 }

 toggle.addEventListener('pointerdown', () => { suppressDeskClick = false; }, true);
 toggle.addEventListener('click', event => {
  if (suppressDeskClick && event.detail) { suppressDeskClick = false; return; }
  if (active) { putDown(); return; }
  pickUp(event);
  if (event.detail) return;
  book.focus({ preventScroll: true });
  const point = initialSample();
  if (point) pointAt(point.x, point.y);
 });
 returnButton.addEventListener('click', () => {
  putDown();
  toggle.focus({ preventScroll: true });
 });

 book.addEventListener('pointerdown', event => {
  if (active && !grip && event.isPrimary && event.pointerType !== 'mouse') pointAt(event.clientX, event.clientY, true);
 });
 book.addEventListener('pointermove', event => {
  if (!active || grip || !event.isPrimary || (placed && event.pointerType === 'mouse')) return;
  if (event.pointerType !== 'mouse' && !event.buttons) return;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => pointAt(event.clientX, event.clientY, event.pointerType !== 'mouse'));
 });
 book.addEventListener('pointerleave', event => {
  if (active && !grip && !placed && event.pointerType === 'mouse' && event.relatedTarget !== handle) hide();
 });
 book.addEventListener('pointercancel', () => { if (!grip) hide(); });
 book.addEventListener('click', event => {
  if (!active || !event.detail) return;
  if (position) placed = true;
  event.preventDefault();
  event.stopPropagation();
 }, true);

 book.addEventListener('keydown', event => {
  if (!active || event.target !== book) return;
  const delta = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[event.key];
  if (!delta) return;
  event.preventDefault();
  event.stopPropagation();
  const point = sample || initialSample();
  if (point) pointAt(point.x + delta[0], point.y + delta[1], false, true);
 });
 document.addEventListener('keydown', event => {
  if (!active || event.key !== 'Escape' || event.defaultPrevented || document.querySelector('dialog[open]')) return;
  putDown();
  toggle.focus({ preventScroll: true });
 });
 window.addEventListener('resize', () => { if (grip?.started) putDown(); else hide(); });
 window.addEventListener('scroll', event => {
  if (!active || grip) return;
  if (event.target === document ? scrollY !== drawnScrollY : event.target instanceof Node && book.contains(event.target)) hide();
 }, { capture: true, passive: true });

 return { get active() { return active; }, hide, putDown };
}
