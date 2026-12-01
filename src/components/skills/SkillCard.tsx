import SkillIcon from "./SkillIcon";
import type { SkillIconComponent } from "./icons/types";

interface SkillCardProps {
  title: string;
  Icon: SkillIconComponent;
  color: string;
  multicolor?: boolean;
}

export default function SkillCard({
  title,
  Icon,
  color,
  multicolor,
}: SkillCardProps) {
  return (
    <div className="flex w-full flex-row items-center gap-3 border border-white/10 bg-[#121212] p-4 transition-colors hover:border-[#a855f7]">
      <SkillIcon Icon={Icon} color={color} multicolor={multicolor} />
      <span className="text-left text-sm font-medium text-white">{title}</span>
    </div>
  );
}