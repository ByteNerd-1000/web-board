const editor = new jsdraw.Editor(document.body);

const GRID_SIZE = 24;              // px between lines [7]
const GRID_COLOR = '#D7DDE5';      // subtle grid line [7]
const SURFACE = '#F7F9FC';         // canvas bg neutral [8]
const TOOLBAR_BG = '#111827';      // dark neutral bar [8]
const ACCENT = '#8B5CF6';          // purple accent (meets 4.5:1 on dark) [8]
const ICON_IDLE = '#E5E7EB';       // 4.5:1 on #111827 [8]
const ICON_ACTIVE = '#FFFFFF';     // high contrast on dark [8]

function cssGrid(size, color) {

  const dpr = Math.max(1, Math.round(window.devicePixelRatio || 1)); // integer DPR [10]
  const lineCssPx = Math.max(1, Math.round(1 * dpr)) / dpr; // 0.5px at 2x, 0.333px at 3x [10]
  return {
    image: `
      linear-gradient(${color} ${lineCssPx}px, transparent ${lineCssPx}px),
      linear-gradient(90deg, ${color} ${lineCssPx}px, transparent ${lineCssPx}px)
    `,
    size: `${size}px ${size}px`,
  }; 
}

function resizeEditor() {
  const root = editor.getRootElement();
  root.style.width = window.innerWidth + 'px';
  root.style.height = window.innerHeight + 'px';

  // Clean surface + crisp CSS grid [7]
  const g = cssGrid(GRID_SIZE, GRID_COLOR); // compute DPR‑aware line width [10]
  root.style.backgroundColor = SURFACE;     // light neutral for clean UI [8]
  root.style.backgroundImage = g.image;     // vertical + horizontal lines [7]
  root.style.backgroundSize = g.size;       // consistent grid spacing [7]
  root.style.backgroundPosition = '0.5px 0.5px'; // half‑pixel align at 1x [7]
}

const root = editor.getRootElement();
root.addEventListener("mousemove", (event) => {
  // Coordinates relative to the editor
  const rect = root.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  console.log(`Mouse X: ${x}, Y: ${y}`);
});

root.addEventListener("click", (event) => {
  if (event.target instanceof HTMLElement) {
    console.log("Button clicked:", event.target.innerText || event.target.tagName);
  }
});

root.addEventListener("change", (event) => {
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) {
    console.log("Setting changed:", event.target.name || event.target.id, "→", event.target.value);
  }
});



resizeEditor();
window.addEventListener('resize', resizeEditor);



editor.addToolbar();

