const fs = require("fs").promises;
const path = require("path");

async function loadSightings() {
  try {
    const filePath = path.join(
      __dirname,
      "..",
      "dist",
      "data",
      "sightings.json"
    );

    const data = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(data);
    return parsed.sightings;
  } catch (err) {
    console.error(err);
    throw new Error("Unable to load sightings data");
  }
}

module.exports = { loadSightings };
