const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const games = [
  {
    id: "gta",
    title: "GTA V",
    img: "images/gta.png",
    desc: "لعبة عالم مفتوح مليانة أكشن.",
    steam: "https://store.steampowered.com",
    epic: "https://store.epicgames.com"
  }
];

app.get("/api/games", (req, res) => {
  res.json(games);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});