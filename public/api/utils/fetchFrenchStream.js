const axios = require("axios");
const cheerio = require("cheerio");

async function getFrenchStreamURL() {
  try {
    const pageURL = "https://french-stream.one/films/15120936-mission-impossible-the-final-reckoning.html"; // Remplace par l'URL réelle
    const res = await axios.get(pageURL);
    const $ = cheerio.load(res.data);

    // Exemple : chercher une balise <source src="...">
    const hlsURL = $('source[type="application/x-mpegURL"]').attr("src");

    return hlsURL || null;
  } catch (error) {
    console.error("Erreur lors de l'extraction de l'URL :", error);
    return null;
  }
}

module.exports = { getFrenchStreamURL };
