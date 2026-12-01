import type { SkillIconComponent } from "./icons/types";

interface SkillIconProps {
  Icon: SkillIconComponent;
  color: string;
  multicolor?: boolean;
}

const iconSizeClass = "h-8 w-8 shrink-0";

export default function SkillIcon({ Icon, color, multicolor }: SkillIconProps) {
  if (multicolor) {
    return <Icon className={iconSizeClass} aria-hidden="true" />;
  }

  return (
    <Icon
      style={{ color, width: "2rem", height: "2rem" }}
      className={iconSizeClass}
      aria-hidden="true"
    />
  );
}