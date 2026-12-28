import { createContext, use } from 'react';

// The page's resized pictures (see src/pictures), by path.
export const PicturesContext = createContext({});

// The largest resized copy of a picture, for a link or a video poster.
export function usePictureUrl() {
  const pictures = use(PicturesContext);
  return (path) => pictures[path]?.src ?? path;
}
