import { pictureSet } from './index.js';

export const chameleonsPictures = pictureSet(
  import.meta.glob('./chameleons/shots/*.webp', {
    query: '?w=240;400;660&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
  // Posters have one size: <video poster> can't take a srcset.
  import.meta.glob('./chameleons/preview-poster.jpg', {
    query: '?w=560&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
);
