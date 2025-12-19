const americanOnly = require("./american-only.js");
const americanToBritishSpelling = require("./american-to-british-spelling.js");
const americanToBritishTitles = require("./american-to-british-titles.js");
const britishOnly = require("./british-only.js");

class Translator {
  translate(text, locale) {
    let result = text;
    let changed = false;

    const highlight = (word) => `<span class="highlight">${word}</span>`;
    const escape = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1);

    if (locale === "american-to-british") {
      // TITLES
      for (const title in americanToBritishTitles) {
        const british = americanToBritishTitles[title];
        const regex = new RegExp(`\\b${escape(title)}`, "gi");

        result = result.replace(regex, () => {
          changed = true;
          return highlight(capitalize(british));
        });
      }

      // SPELLING
      for (const word in americanToBritishSpelling) {
        const regex = new RegExp(`\\b${escape(word)}\\b`, "gi");

        result = result.replace(regex, () => {
          changed = true;
          return highlight(americanToBritishSpelling[word]);
        });
      }

      // AMERICAN ONLY
      for (const word in americanOnly) {
        const regex = new RegExp(`\\b${escape(word)}\\b`, "gi");

        result = result.replace(regex, () => {
          changed = true;
          return highlight(americanOnly[word]);
        });
      }

      // TIME
      result = result.replace(/\b(\d{1,2}):(\d{2})\b/g, (_, h, m) => {
        changed = true;
        return highlight(`${h}.${m}`);
      });
    } else if (locale === "british-to-american") {
      // TITLES
      for (const title in americanToBritishTitles) {
        const british = americanToBritishTitles[title];
        const regex = new RegExp(`\\b${escape(british)}\\b`, "gi");

        result = result.replace(regex, () => {
          changed = true;
          return highlight(capitalize(title));
        });
      }

      // SPELLING
      for (const word in americanToBritishSpelling) {
        const british = americanToBritishSpelling[word];
        const regex = new RegExp(`\\b${escape(british)}\\b`, "gi");

        result = result.replace(regex, () => {
          changed = true;
          return highlight(word);
        });
      }

      // BRITISH ONLY (longest first)
      const sortedBritish = Object.keys(britishOnly).sort(
        (a, b) => b.length - a.length,
      );

      for (const word of sortedBritish) {
        const regex = new RegExp(`\\b${escape(word)}\\b`, "gi");

        result = result.replace(regex, () => {
          changed = true;
          return highlight(britishOnly[word]);
        });
      }

      // TIME
      result = result.replace(/\b(\d{1,2})\.(\d{2})\b/g, (_, h, m) => {
        changed = true;
        return highlight(`${h}:${m}`);
      });
    }

    if (!changed) {
      return "Everything looks good to me!";
    }

    return result;
  }
}

module.exports = Translator;
