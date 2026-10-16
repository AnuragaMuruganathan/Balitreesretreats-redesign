import sizes from "@/lib/image-sizes.json";

// Images that have an 800px "-sm" variant in public/assets/img.
import smallVariants from "@/lib/image-small.json";

type Props = {
  name: string;
  alt?: string;
  className?: string;
  eager?: boolean;
  /** Rendered width hint for srcset; defaults to half the viewport on desktop. */
  sizes?: string;
};

const SIZES: Record<string, number[]> = sizes;
const SMALL = new Set(smallVariants as string[]);

/** Responsive <img> for a file in public/assets/img (name.webp + name-sm.webp). */
export default function Img({ name, alt = "", className, eager, sizes: sizesHint }: Props) {
  const size = SIZES[name];
  if (!size) throw new Error(`Unknown image: ${name}`);
  const [w, h] = size;
  const responsive = SMALL.has(name) && w > 800;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/assets/img/${name}.webp`}
      srcSet={responsive ? `/assets/img/${name}-sm.webp 800w, /assets/img/${name}.webp ${w}w` : undefined}
      sizes={responsive ? sizesHint ?? "(max-width: 960px) 100vw, 50vw" : undefined}
      width={w}
      height={h}
      alt={alt}
      className={className}
      {...(eager ? { fetchPriority: "high" as const } : { loading: "lazy" as const, decoding: "async" as const })}
    />
  );
}
