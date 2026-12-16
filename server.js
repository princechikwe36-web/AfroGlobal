require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const demoTracks = [
  { id: "demo-1", title: "Midnight Motion", artist: "AfroWave Demo", genre: "Afrobeats", source: "Demo catalogue", artwork: "", previewUrl: "", downloadUrl: null },
  { id: "demo-2", title: "Piano Sunrise", artist: "AfroWave Demo", genre: "Amapiano", source: "Demo catalogue", artwork: "", previewUrl: "", downloadUrl: null },
  { id: "demo-3", title: "Global Rhythm", artist: "AfroWave Demo", genre: "Afropop", source: "Demo catalogue", artwork: "", previewUrl: "", downloadUrl: null }
];

app.get("/api/health", (_req, res) => res.json({ ok: true, app: "AfroWave Global" }));

// Safe starter endpoint. Replace/extend this with provider adapters for catalogues
// that explicitly permit streaming and downloads.
app.get("/api/search", (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();
  const genre = String(req.query.genre || "").trim().toLowerCase();
  const results = demoTracks.filter(track =>
    (!q || `${track.title} ${track.artist} ${track.genre}`.toLowerCase().includes(q)) &&
    (!genre || track.genre.toLowerCase().includes(genre))
  );
  res.json({ results, mode: "demo", message: "Connect a licensed catalogue API to show live global results." });
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, () => console.log(`AfroWave Global running on port ${PORT}`));
