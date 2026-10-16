/** <Icon name="lotus" /> — a symbol from IconSprite. */
export default function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg aria-hidden="true" className={className}>
      <use href={`#i-${name}`} />
    </svg>
  );
}
