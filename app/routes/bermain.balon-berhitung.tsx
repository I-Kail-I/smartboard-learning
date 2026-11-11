import { GameActivity } from "~/components/GameActivity";
import { numberRecognitionActivity } from "~/data/math-activities";

const activity = {
  ...numberRecognitionActivity,
  id: "balloon-counting",
  title: "Balon Berhitung",
};

export function meta() {
  return [
    { title: "Balon Berhitung | KiddieMath" },
    {
      name: "description",
      content: "Hitung benda dan pecahkan balon dengan jawaban yang tepat.",
    },
  ];
}

export default function BalonBerhitung() {
  return <GameActivity activity={activity} mode="balloons" />;
}
