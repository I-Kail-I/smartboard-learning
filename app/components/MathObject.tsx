import {
  Apple,
  Bird,
  Bug,
  Cherry,
  Citrus,
  Fish,
  Flower2,
  Rainbow,
  Star,
  Turtle,
  type LucideIcon,
} from "lucide-react";
import type { MathObjectKind } from "~/data/math-activities";

const objects: Record<
  MathObjectKind,
  { Icon: LucideIcon; color: string; filled?: boolean }
> = {
  apple: { Icon: Apple, color: "text-[#f2545b]", filled: true },
  star: { Icon: Star, color: "text-[#f7b928]", filled: true },
  turtle: { Icon: Turtle, color: "text-[#2f9e6e]" },
  orange: { Icon: Citrus, color: "text-[#f08a24]" },
  flower: { Icon: Flower2, color: "text-[#d96fb4]" },
  fish: { Icon: Fish, color: "text-[#2f93c9]" },
  bird: { Icon: Bird, color: "text-[#8a64d6]" },
  cherry: { Icon: Cherry, color: "text-[#e0526b]" },
  rainbow: { Icon: Rainbow, color: "text-[#7c62d6]" },
  bug: { Icon: Bug, color: "text-[#c2443f]" },
};

export function MathObject({
  object,
  className = "h-5 w-5",
}: {
  object: MathObjectKind;
  className?: string;
}) {
  const { Icon, color, filled } = objects[object];

  return (
    <Icon
      aria-hidden="true"
      className={`${className} ${color}`}
      fill={filled ? "currentColor" : "none"}
      strokeWidth={2}
    />
  );
}
