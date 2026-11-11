import { MathActivity } from "~/components/MathActivity";
import { multiplicationActivity } from "~/data/math-activities";

export function meta() {
  return [
    { title: "Belajar Perkalian | KiddieMath" },
    {
      name: "description",
      content: "Latih kemampuan perkalian dan kumpulkan poin.",
    },
  ];
}

export default function Perkalian() {
  return <MathActivity activity={multiplicationActivity} />;
}
