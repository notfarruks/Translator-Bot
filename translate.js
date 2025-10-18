const axios = require("axios");

module.exports = async (text, from, to) => {
  try {
    const res = await axios.get("https://api.mymemory.translated.net/get", {
      params: { q: text, langpair: `${from}|${to}` },
      timeout: 10000
    });
    return { data: { text: [res.data.responseData.translatedText] } };
  } catch (e) {
    console.error("Translation error:", e.message);
    return { data: { text: ["Translation failed."] } };
  }
};
