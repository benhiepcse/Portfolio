import type { Locale, ProjectImage } from '../data/portfolio';
import { ResponsivePicture } from './ResponsivePicture';

export function ProjectArtifact({ image, locale }: { image: ProjectImage; locale: Locale }) {
  const full = import.meta.env.BASE_URL + image.src;
  const caption = image.caption[locale];
  return (
    <figure className={'evidence' + (image.crop ? ' crop-' + image.crop : '')}>
      <a href={full} target="_blank" rel="noopener noreferrer" aria-label={caption}>
        <ResponsivePicture
          src={image.src}
          responsive={image.responsive}
          sizes="(max-width: 1023px) calc(100vw - 48px), 560px"
          loading="lazy"
          decoding="async"
          alt={caption}
          width={image.width}
          height={image.height}
        />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
