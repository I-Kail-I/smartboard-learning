import { GameActivity } from "~/components/GameActivity";
import { additionActivity } from "~/data/math-activities";

const activity = { ...additionActivity, id: "adventure", title: "Petualangan Angka" };

export function meta() {
  return [
    { title: "Petualangan Angka | KiddieMath" },
    {
      name: "description",
      content: "Selesaikan tantangan angka dan lanjutkan petualanganmu.",
    },
  ];
}

export default function PetualanganAngka() {
  return <GameActivity activity={activity} mode="adventure" />;
}
