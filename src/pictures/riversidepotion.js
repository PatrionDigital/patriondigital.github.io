import { pictureSet } from './index.js';

export const riversidepotionPictures = pictureSet(
  import.meta.glob('./riversidepotion/shots/*.webp', {
    query: '?w=240;400;660&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
  import.meta.glob('./riversidepotion/header.webp', {
    query: '?w=800;1280;1600;1920&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
  // Posters have one size: <video poster> can't take a srcset.
  import.meta.glob('./riversidepotion/preview-poster.jpg', {
    query: '?w=560&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
  import.meta.glob('./riversidepotion/trailer-poster.jpg', {
    query: '?w=1280&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
);
