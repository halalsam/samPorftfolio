import { OG_SIZE, renderOg } from '@/lib/og';
import { SITE } from '@/lib/site';

export const alt = `Blog by ${SITE.name}`;
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return renderOg({
    eyebrow: 'Blog',
    title: 'How it was built, and what to check before you pay for yours.',
    display: false,
  });
}
