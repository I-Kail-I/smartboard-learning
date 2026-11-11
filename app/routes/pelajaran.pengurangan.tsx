import { MathActivity } from "~/components/MathActivity";
import { subtractionActivity } from "~/data/math-activities";

export function meta() {
  return [
    { title: "Belajar Pengurangan | KiddieMath" },
    {
      name: "description",
      content: "Latih kemampuan pengurangan dan kumpulkan poin.",
    },
  ];
}

export default function Pengurangan() {
  return <MathActivity activity={subtractionActivity} />;
}
