// enginebundle.js - Injetor de Frequência HS Cabeça
import { SensitivityEngine } from './engine.js';

const engine = new SensitivityEngine();
let active = false;
let lastCoord = { x: 0, y: 0 };

// Função que processa o movimento e envia para o sistema
const processMove = (rawX, rawY) => {
  const result = engine.apply(rawX, rawY);
  
  // Dispara o evento que o PWA usa para estabilizar o toque
  window.dispatchEvent(new CustomEvent('hs_active', {
    detail: { x: result.x, y: result.y }
  }));
};

// Captura o início do toque (Clique no botão de tiro)
window.addEventListener('touchstart', (e) => {
  active = true;
  lastCoord = { x: e.touches[0].clientX, y: e.touches[0].clientY };
}, { passive: false });

// Captura o arraste (O Puxadão)
window.addEventListener('touchmove', (e) => {
  if (!active) return;
  const touch = e.touches[0];
  
  const dx = touch.clientX - lastCoord.x;
  const dy = touch.clientY - lastCoord.y;
  
  // Sincroniza com a taxa de atualização do iPhone 14
  requestAnimationFrame(() => processMove(dx, dy));
  
  lastCoord = { x: touch.clientX, y: touch.clientY };
  
  // Impede o Safari de "rolar" a página enquanto você atira
  if (e.cancelable) e.preventDefault();
}, { passive: false });

// Finaliza o auxílio ao soltar o dedo
window.addEventListener('touchend', () => {
  active = false;
});