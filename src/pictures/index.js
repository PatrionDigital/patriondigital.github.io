// Pictures that vite-imagetools resizes at build time. Content refers to one by
// its path in this folder: '/tools/tumbler.webp' is src/pictures/tools/tumbler.webp.
// <Picture> turns that path into a srcset. Files in public/ are served as they are.
//
// The widths have to be written out in each import.meta.glob call, because Vite
// reads them without running the code. The last width is the largest
// worth sending, and never more than the file has.

export function pictureSet(...globs) {
  return Object.fromEntries(
    Object.entries(Object.assign({}, ...globs)).map(([file, image]) => [file.replace(/^\./, ''), image]),
  );
}
