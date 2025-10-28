// Picks a random pastel color and applies it to document.body
function randomPastel() {
  // HSL: hue 0-360, sat 60-90, light 70-85 for pastel
  const h = Math.floor(Math.random() * 360);
  const s = 60 + Math.floor(Math.random() * 30);
  const l = 70 + Math.floor(Math.random() * 15);
  return `hsl(${h} ${s}% ${l}%)`;
}

const btn = document.getElementById('colorBtn');
btn.addEventListener('click', () => {
  const color = randomPastel();
  document.body.style.backgroundColor = color;
});

// Allow pressing Enter/Space when the button is focused to trigger the same action (native behavior exists, this is extra safety)
btn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    btn.click();
  }
});

// Optional: set an initial soft background color
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.backgroundColor = 'hsl(210 40% 96%)';
});