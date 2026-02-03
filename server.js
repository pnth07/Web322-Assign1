/********************************************************************************
* WEB322 - Assignment 01
* 
* I declare that this assignment is my own work in accordance with Seneca's
* Academic Integrity Policy:
* 
* https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
* 
* Name: Nhat Thinh Phan  Student ID: 121480248  Date: 2026-02-02
*
********************************************************************************/

const express = require("express");
const path = require("path");
const { loadSightings } = require("./utils/dataLoader");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "dist", "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "views", "index.html"));
});

app.get("/api/sightings", async (req, res) => {
  try {
    const sightings = await loadSightings();
    res.json(sightings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/sightings/verified", async (req, res) => {
  try {
    const sightings = await loadSightings();
    const verified = sightings.filter(s => s.verified === true);
    res.json(verified);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/sightings/species-list", async (req, res) => {
  try {
    const sightings = await loadSightings();
    const species = [...new Set(sightings.map(s => s.species))];
    res.json(species);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/sightings/habitat/forest", async (req, res) => {
  try {
    const sightings = await loadSightings();
    const forestSightings = sightings.filter(s => s.habitat === "forest");

    res.json({
      habitat: "forest",
      sightings: forestSightings,
      count: forestSightings.length
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/sightings/search/eagle", async (req, res) => {
  try {
    const sightings = await loadSightings();
    const result = sightings.find(s =>
      s.species.toLowerCase().includes("eagle")
    );
    res.json(result || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/sightings/find-index/moose", async (req, res) => {
  try {
    const sightings = await loadSightings();
    const index = sightings.findIndex(s => s.species === "Moose");

    res.json({
      index,
      sighting: sightings[index]
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/sightings/recent", async (req, res) => {
  try {
    const sightings = await loadSightings();

    const recent = sightings
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 3)
      .map(s => ({
        species: s.species,
        location: s.location,
        date: s.date,
        observer: s.observer
      }));

    res.json(recent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
