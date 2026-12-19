const filters = document.querySelector('.filters');
const workCards = [...document.querySelectorAll('[data-category]')];
const filterButtons = [...filters.querySelectorAll('button')];

filters.hidden = false;
for (const button of filterButtons) {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    for (const item of filterButtons) {
      item.setAttribute('aria-pressed', String(item === button));
    }
    for (const card of workCards) {
      card.hidden = selected !== 'all' && card.dataset.category !== selected;
    }
  });
}

const tracks = [...document.querySelectorAll('audio')];
for (const track of tracks) {
  track.addEventListener('play', () => {
    for (const other of tracks) {
      if (other !== track) other.pause();
    }
  });
}
