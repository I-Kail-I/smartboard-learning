import { MathActivity } from "~/components/MathActivity";
import { numberRecognitionActivity } from "~/data/math-activities";

export function meta() {
  return [
    { title: "Belajar Mengenal Angka | KiddieMath" },
    {
      name: "description",
      content: "Hitung benda dan kenali angka di setiap level.",
    },
  ];
}

export default function MengenalAngka() {
  return <MathActivity activity={numberRecognitionActivity} />;
}
