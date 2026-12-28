import { use } from 'react';
import { PicturesContext } from '@/hooks/usePictureUrl';

const PHONE = '(min-resolution: 2.5dppx)';

// `box` is the [width, height] in CSS px that the picture has to fill or, with
// `contain`, fit inside. A cropped picture is drawn wider than its box.
function boxWidth({ w, h }, [width, height], contain) {
  const fromHeight = (height * w) / h;
  return Math.round(contain ? Math.min(width, fromHeight) : Math.max(width, fromHeight));
}

// An <img> that downloads only the size it needs. Give it a `box`, or `sizes` as
// one CSS length when the layout is fluid. A path with no resized copies, such as
// an itch.io address, is used as it is.
export default function Picture({ src, box, contain = false, sizes, ...rest }) {
  const image = use(PicturesContext)[src];
  if (!image) return <img src={src} {...rest} />;
  const width = box ? `${boxWidth(image, box, contain)}px` : sizes;
  return (
    <img
      // Phones with 3x screens get 2x pictures: the difference doesn't show.
      // sizes and srcSet come before src, or Safari can fetch src as well.
      sizes={`${PHONE} calc(${width} * 2 / 3), ${width}`}
      srcSet={image.srcset}
      src={image.src}
      width={image.w}
      height={image.h}
      {...rest}
    />
  );
}
