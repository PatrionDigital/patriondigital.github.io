import { pictureSet } from './index.js';

// The home page and its item pages.
export const homePictures = pictureSet(
  import.meta.glob(['./tools/*.webp', './luckyline/shots/*.webp'], {
    query: '?w=320;560;1120;1600&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
  import.meta.glob(['./luckyline/thumb.jpg', './riversidepotion/thumb.jpg'], {
    query: '?w=320;560;900&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
  import.meta.glob(['./luckyline/capsule.jpg', './riversidepotion/key-art.jpg'], {
    query: '?w=560;1120&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
  import.meta.glob('./riversidepotion/shots/en-*.webp', {
    query: '?w=240;400;660&format=webp&quality=75&as=img',
    import: 'default',
    eager: true,
  }),
);
