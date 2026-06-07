'use strict';

/**
 * Реальные классические иллюзии — Wikimedia Commons (общественное достояние / свободные лицензии).
 * URL получены через Wikimedia API (thumb 800–960px).
 */
const ILLUSION_IMAGES = {
  'duck-rabbit': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Kaninchen_und_Ente.svg/960px-Kaninchen_und_Ente.svg.png',
    alt: '«Кролик и утка» — Fliegende Blätter, 1892',
  },
  'rubin-vase': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Rubin%27s_Vase.png',
    alt: 'Ваза Рубина — два профиля или ваза',
  },
  'old-young-woman': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/My_Wife_and_My_Mother-in-Law.jpg/960px-My_Wife_and_My_Mother-in-Law.jpg',
    alt: '«Моя жена и моя свекровь» — Puck, 1915',
  },
  'necker-cube': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Necker_cube.svg/960px-Necker_cube.svg.png',
    alt: 'Куб Неккера',
  },
  'young-old-man': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Charles_Allan_Gilbert_-_All_is_Vanity.jpg/960px-Charles_Allan_Gilbert_-_All_is_Vanity.jpg',
    alt: '«All is Vanity» — Charles Allan Gilbert, 1892',
  },
  'saxophone-face': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Hidden_Photo_Optical_Illusion.jpg/960px-Hidden_Photo_Optical_Illusion.jpg',
    alt: 'Скрытое лицо в фотографии',
  },
  'horse-frog': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Anomalous_motion_illusion1.svg/960px-Anomalous_motion_illusion1.svg.png',
    alt: 'Иллюзия аномального движения',
  },
  'stairs': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Impossible_staircase.svg/960px-Impossible_staircase.svg.png',
    alt: 'Лестница Пенrose',
  },
  'chalice-faces': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Rubin_vase.png/960px-Rubin_vase.png',
    alt: 'Ваза Рубина — вариант с профилями',
  },
  'spinning-silhouette': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Left_spinning_dancer.gif',
    alt: 'Силуэт танцовщицы',
  },
  'mueller-lyrer': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/M%C3%BCller-Lyer_Illusion_-_MathWorld_version.svg/960px-M%C3%BCller-Lyer_Illusion_-_MathWorld_version.svg.png',
    alt: 'Иллюзия Мюллера-Лайера',
  },
  'ebbinghaus': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Ill%C3%BCzyon.png',
    alt: 'Иллюзия Эббингауза',
  },
  'ponzo': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Ponzo_illusion.svg/960px-Ponzo_illusion.svg.png',
    alt: 'Иллюзия Понцо',
  },
  'checker-shadow': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Checker_shadow_illusion.svg/960px-Checker_shadow_illusion.svg.png',
    alt: 'Шахматная тень — клетки A и B одного оттенка',
  },
  'hermann-grid': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Grid_illusion.svg/960px-Grid_illusion.svg.png',
    alt: 'Сетка Германа',
  },
  'kanizsa-triangle': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Kanizsa_triangle.svg/960px-Kanizsa_triangle.svg.png',
    alt: 'Треугольник Канizsa',
  },
  'penrose-triangle': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Penrose_triangle.svg/960px-Penrose_triangle.svg.png',
    alt: 'Треугольник Пенrose',
  },
  'cafe-wall': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Caf%C3%A9_wall.svg/960px-Caf%C3%A9_wall.svg.png',
    alt: 'Иллюзия «стена кафе»',
  },
  'elephant-legs': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Poiuyt--opaque.svg/960px-Poiuyt--opaque.svg.png',
    alt: 'Невозможная «вилка» (бливет)',
  },
  'ambiguous-arch': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Schroeder%27s_stairs.svg/960px-Schroeder%27s_stairs.svg.png',
    alt: 'Лестница Шrödera',
  },
  'moon-crater': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Recent_Impact_Crater_on_the_Lunar_Surface_Showing_Crater_Illusion.jpg',
    alt: 'Лунный кратер — иллюзия выпуклости (NASA)',
  },
  'rotating-snakes': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Rotating_snakes_peripheral_drift_illusion.svg/960px-Rotating_snakes_peripheral_drift_illusion.svg.png',
    alt: '«Вращающиеся змеи» — Kitaoka',
  },
  'goblet-faces': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Rubin%27s_Vase.png',
    alt: 'Бокал или два профиля',
  },
  'butterfly-vase': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Original_My_Wife_and_My_Mother-in-Law_postcard_%281888%29.png',
    alt: 'Двойной профиль — открытка 1888 года',
  },
  'jastrow': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Jastrow_illusion.svg/960px-Jastrow_illusion.svg.png',
    alt: 'Иллюзия Ястрова',
  },
  'scintillating-grid': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Primrose_field_peripheral_drift_illusion.svg/960px-Primrose_field_peripheral_drift_illusion.svg.png',
    alt: 'Мерцающее поле — периферийный дрейф',
  },
  'sphere-packing': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Grey_spheres_optical_illusion.png/960px-Grey_spheres_optical_illusion.png',
    alt: 'Сферы с иллюзией объёма',
  },
  'hidden-word': {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Double_optical_illusion.svg/960px-Double_optical_illusion.svg.png',
    alt: 'Невозможная вилка на искривлённой сетке',
  },
};
