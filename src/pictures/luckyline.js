import { pictureSet } from './index.js';

export const luckylinePictures = pictureSet(
  import.meta.glob('./luckyline/shots/*.webp', {
    query: '?w=320;560;1120;1600&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
  import.meta.glob('./luckyline/logo.webp', {
    query: '?w=640;1280&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
  // Posters have one size: <video poster> can't take a srcset.
  import.meta.glob(['./luckyline/lucky-line-*.jpg', './luckyline/trailer-poster.jpg'], {
    query: '?w=1040&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
);
