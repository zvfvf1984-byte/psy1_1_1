'use strict';

const Illusions = {
  render(id, container) {
    const data = ILLUSION_IMAGES[id];
    if (!data) {
      container.innerHTML = '<p class="illusion-missing">Иллюзия не найдена</p>';
      return;
    }

    container.innerHTML = `
      <figure class="illusion-photo">
        <img
          class="illusion-img"
          src="${data.src}"
          alt="${data.alt}"
          loading="eager"
          decoding="async"
          referrerpolicy="no-referrer"
        />
      </figure>`;

    const img = container.querySelector('.illusion-img');
    img.addEventListener('error', () => {
      container.innerHTML = `
        <p class="illusion-missing">Не удалось загрузить изображение.<br>
        Проверьте подключение к интернету.</p>`;
    });
  },
};
