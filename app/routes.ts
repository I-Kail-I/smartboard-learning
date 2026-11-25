import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("./routes/_index.tsx"),
  route("pelajaran", "./routes/pelajaran.tsx"),
  route("pelajaran/penjumlahan", "./routes/pelajaran.penjumlahan.tsx"),
  route("pelajaran/mengenal-angka", "./routes/pelajaran.mengenal-angka.tsx"),
  route("pelajaran/pengurangan", "./routes/pelajaran.pengurangan.tsx"),
  route("pelajaran/perkalian", "./routes/pelajaran.perkalian.tsx"),
  route("bermain", "./routes/bermain.tsx"),
  route("hadiah", "./routes/hadiah.tsx"),
  route(
    "bermain/petualangan-angka",
    "./routes/bermain.petualangan-angka.tsx",
  ),
  route("bermain/balon-berhitung", "./routes/bermain.balon-berhitung.tsx"),
] satisfies RouteConfig;
