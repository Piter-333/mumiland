const stage = document.getElementById('stage');
const samurai = document.getElementById('samurai');

const scaleInput = document.getElementById('scale');
const rotateInput = document.getElementById('rotate');
const opacityInput = document.getElementById('opacity');
const resetButton = document.getElementById('reset');
const layerSelect = document.getElementById('layerSelect');
const editorTitle = document.getElementById('editorTitle');
const editorHint = document.getElementById('editorHint');

const state = {
  x: 0,
  y: 0,
  scale: 1,
  rotate: 0,
  opacity: 1,
};

function applyTransform() {
  samurai.style.transform = `translate(-50%, -50%) translate(${state.x}px, ${state.y}px) scale(${state.scale}) rotate(${state.rotate}deg)`;
  samurai.style.opacity = String(state.opacity);
}

function getLayerName(fileName) {
  return fileName.replace(/\.[^/.]+$/, '');
}

function applyLayer(fileName) {
  const layerName = getLayerName(fileName);
  samurai.src = fileName;
  samurai.alt = `${layerName} layer`;
  editorTitle.textContent = `Редактор ${layerName}`;
  editorHint.textContent = `Подсказка: перетаскивайте ${layerName} мышкой внутри контейнера.`;
}

function clampPosition() {
  const stageRect = stage.getBoundingClientRect();
  const maxX = stageRect.width / 2;
  const maxY = stageRect.height / 2;

  state.x = Math.max(-maxX, Math.min(maxX, state.x));
  state.y = Math.max(-maxY, Math.min(maxY, state.y));
}

let pointerId = null;
let startX = 0;
let startY = 0;
let originX = 0;
let originY = 0;

samurai.addEventListener('pointerdown', (event) => {
  pointerId = event.pointerId;
  startX = event.clientX;
  startY = event.clientY;
  originX = state.x;
  originY = state.y;
  samurai.setPointerCapture(pointerId);
  samurai.classList.add('dragging');
});

samurai.addEventListener('pointermove', (event) => {
  if (pointerId !== event.pointerId) return;

  state.x = originX + (event.clientX - startX);
  state.y = originY + (event.clientY - startY);
  clampPosition();
  applyTransform();
});

function stopDragging(event) {
  if (pointerId !== event.pointerId) return;
  samurai.releasePointerCapture(pointerId);
  samurai.classList.remove('dragging');
  pointerId = null;
}

samurai.addEventListener('pointerup', stopDragging);
samurai.addEventListener('pointercancel', stopDragging);

scaleInput.addEventListener('input', () => {
  state.scale = Number(scaleInput.value) / 100;
  applyTransform();
});

rotateInput.addEventListener('input', () => {
  state.rotate = Number(rotateInput.value);
  applyTransform();
});

opacityInput.addEventListener('input', () => {
  state.opacity = Number(opacityInput.value) / 100;
  applyTransform();
});

layerSelect.addEventListener('change', () => {
  applyLayer(layerSelect.value);
});

resetButton.addEventListener('click', () => {
  state.x = 0;
  state.y = 0;
  state.scale = 1;
  state.rotate = 0;
  state.opacity = 1;

  scaleInput.value = '100';
  rotateInput.value = '0';
  opacityInput.value = '100';

  applyTransform();
});

window.addEventListener('resize', () => {
  clampPosition();
  applyTransform();
});

applyLayer(layerSelect.value);
applyTransform();
