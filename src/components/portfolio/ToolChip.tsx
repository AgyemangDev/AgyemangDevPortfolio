import { skillIcon } from "../../lib/skillIcons";

/** Small white label with the tool's logo, when there is one. */
export function ToolChip({ name }: { name: string }) {
  const icon = skillIcon(name);
  return (
    <li className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-medium">
      {icon && <img src={icon} alt="" width={16} height={16} loading="lazy" className="size-4 object-contain" />}
      {name}
    </li>
  );
}
