import { MathActivity } from "~/components/MathActivity";
import { additionActivity } from "~/data/math-activities";

export function meta() {
  return [
    { title: "Belajar Penjumlahan | KiddieMath" },
    {
      name: "description",
      content: "Selesaikan level penjumlahan dan kumpulkan poin.",
    },
  ];
}

export default function Penjumlahan() {
  return <MathActivity activity={additionActivity} />;
}
