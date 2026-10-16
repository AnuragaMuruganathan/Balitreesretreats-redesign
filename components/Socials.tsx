import { MAP_LINK, SOCIALS } from "@/lib/site";

export default function Socials({ withMap = false }: { withMap?: boolean }) {
  const links = withMap ? [...SOCIALS, MAP_LINK] : SOCIALS;
  return (
    <ul className="socials" aria-label="Balitrees on social media">
      {links.map((s) => (
        <li key={s.href}>
          <a href={s.href} target="_blank" rel="noopener" aria-label={`${s.label} (opens in a new tab)`}>
            <svg aria-hidden="true"><use href={`#i-${s.icon}`} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
