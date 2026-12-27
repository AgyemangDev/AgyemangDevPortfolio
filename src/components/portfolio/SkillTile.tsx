import { skillIcon } from "../../lib/skillIcons";

/** Glass tile with the skill's own logo. */
export function SkillTile({ name }: { name: string }) {
  return (
    <div className="glass group flex h-full flex-col items-center justify-center gap-2.5 rounded-2xl px-2 py-4 text-center hover:-translate-y-1">
      <img
        src={skillIcon(name)}
        alt=""
        width={36}
        height={36}
        loading="lazy"
        decoding="async"
        className="size-9 object-contain transition duration-500 group-hover:scale-110"
      />
      <span className="text-sm font-semibold leading-tight">{name}</span>
    </div>
  );
}
