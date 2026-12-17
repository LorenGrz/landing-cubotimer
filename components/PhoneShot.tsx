import Image from 'next/image';
import { BASE } from '@/lib/base';

type Props = {
  /** file name in public/capturas */
  file: string;
  alt: string;
  className?: string;
  priority?: boolean;
  /** the hero's picture: the motion layer settles it once on load */
  enterMedia?: boolean;
  /** the frame's corners and border; smaller for thumbnails */
  frame?: string;
  /** classes for the image, to crop it inside a shorter frame */
  imgClassName?: string;
};

/** A real 390x844 screenshot of the app, in a plain phone frame. */
export function PhoneShot({
  file,
  alt,
  className = '',
  priority = false,
  enterMedia = false,
  frame = 'rounded-[2.25rem] border-[6px]',
  imgClassName = 'h-auto',
}: Props) {
  return (
    <div
      className={`overflow-hidden border-mesa bg-fondo shadow-[0_24px_60px_-28px_rgba(0,0,0,0.75)] ${frame} ${className}`}
      data-enter-media={enterMedia ? '' : undefined}
    >
      <Image
        src={`${BASE}/capturas/${file}`}
        alt={alt}
        width={600}
        height={1298}
        priority={priority}
        className={`block w-full ${imgClassName}`}
      />
    </div>
  );
}
